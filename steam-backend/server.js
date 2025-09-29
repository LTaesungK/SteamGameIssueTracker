const express = require("express");
const session = require("express-session");
const passport = require("passport");
const SteamStrategy = require("passport-steam").Strategy;
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const PORT = process.env.PORT || 3000;
const VUE_ORIGIN = process.env.VUE_ORIGIN || "http://localhost:5173";
const STEAM_API_KEY = process.env.STEAM_API_KEY || "AFCCB539E5E45B350D9695C4656A3F87"; // put your key

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

passport.use(new SteamStrategy(
  {
    returnURL: `http://localhost:${PORT}/auth/steam/return`,
    realm:     `http://localhost:${PORT}/`,
    apiKey:    STEAM_API_KEY,
  },
  (identifier, profile, done) => {
    //profile.id is SteamID64
    return done(null, { steamId: profile.id, profile });
  }
));

const app = express();

//CORS: allow your Vite app and send cookies
app.use(cors({ origin: VUE_ORIGIN, credentials: true }));
app.use(express.json());

app.use(session({
  secret: "change-me",
  resave: false,
  saveUninitialized: false,

  cookie: {
    sameSite: "lax",   //good for localhost (5173 → 3000)
    httpOnly: true,
  }
}));

app.use(passport.initialize());
app.use(passport.session());

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
app.use('/uploads', express.static(uploadsDir));

const settingsFile = path.join(__dirname, 'settings.json');
function readSettings() {
  try {
    const raw = fs.readFileSync(settingsFile, 'utf8');
    const parsed = JSON.parse(raw);
    const bar = parsed.barColor || parsed.navBarColor || parsed.sidebarColor || '#333333';
  return { ...parsed, barColor: bar, barOpacity: typeof parsed.barOpacity === 'number' ? parsed.barOpacity : 1 };
  } catch (e) {
    return { siteName: 'EZReport', aboutText: 'Stuff about us', barColor: '#333333', backgroundImage: '', steamGameUrl: '' };
  }
}
function writeSettings(s) {
  const bar = s.barColor || s.navBarColor || s.sidebarColor || '#333333';
  const out = { siteName: s.siteName, aboutText: s.aboutText, barColor: bar, navBarColor: bar, sidebarColor: bar, backgroundImage: s.backgroundImage || '', steamGameUrl: s.steamGameUrl || '', barOpacity: (typeof s.barOpacity === 'number' ? Math.min(1, Math.max(0, s.barOpacity)) : 1) };
  fs.writeFileSync(settingsFile, JSON.stringify(out, null, 2), 'utf8');
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, 'background' + ext);
    }
  }),
  fileFilter: (_req, file, cb) => {
    const ok = /\.(png|jpe?g|gif|webp)$/i.test(file.originalname);
    cb(ok ? null : new Error('Invalid file type'), ok);
  },
  limits: { fileSize: 5 * 1024 * 1024 }
});

// --- Admin guard middleware ---
async function requireAdmin(req, res, next) {
  try {
    //if (req.session?.isAdmin === true) return next();

    const steamId = req.user?.steamId;
    if (!steamId) return res.status(401).json({ ok: false, error: "Unauthorized" });

    const adminDoc = await db.collection("admins").findOne({
      $or: [{ id: steamId }, { steamId }]
    });

    if (adminDoc) {
      req.session.isAdmin = true;
      await new Promise(r => req.session.save(r));
      return next();
    }
    return res.status(403).json({ ok: false, error: "Forbidden: admin only" });
  } catch (e) {
    console.error("requireAdmin error:", e);
    return res.status(500).json({ ok: false, error: "Server error" });
  }
}

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://willparkes99_db_user:elJZBEYkl6fhvMrs@cluster0.anvidp2.mongodb.net/";
const MONGO_DBNAME = process.env.MONGO_DBNAME || "issue-tracker";
let db;

(async function initMongo() {
  if (!MONGO_URI) {
    console.error("Missing MONGO_URI");
    process.exit(1);
  }
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  db = client.db(MONGO_DBNAME);
  console.log(`connected to "${db.databaseName}"`);
})().catch(err => {
  console.error("connect error:", err);
  process.exit(1);
});

//Health
app.get("/", (_req, res) => res.send("OK"));

//Start Steam auth
app.get("/auth/steam", passport.authenticate("steam", { failureRedirect: "/" }));

//Steam callback → save session → redirect to Vue
app.get("/auth/steam/return",
  passport.authenticate("steam", { failureRedirect: "/" }),
  async (req, res) => {
    try {
      const adminDoc = await db.collection("admins").findOne({
        $or: [{ id: req.user.steamId }, { steamId: req.user.steamId }]
      });
      const isAdmin = !!adminDoc;
      req.session.isAdmin = isAdmin;
      req.user.isAdmin = isAdmin;

      await new Promise(r => req.session.save(r));
      console.log("User logged in:", { steamId: req.user });

      res.redirect(`${VUE_ORIGIN}/login-success`);
    } catch (e) {
      console.error("Admin check error:", e);
      res.redirect(`${VUE_ORIGIN}/login-success`);
    }
  }
);

//Return current logged-in user (from session)
app.get("/me", (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return res.json({
      ok: true,
      user: {
        ...req.user,
        isAdmin: req.session?.isAdmin === true
      }
    });
  }
  res.status(401).json({ ok: false, error: "Not logged in" });
});

//Logout and clear session
app.post("/api/reports/:id/admin-status", requireAdmin, async (req, res) => {
  const { id } = req.params
  const status = String(req.body?.status || '').toLowerCase()
  if (!['none', 'viewed', 'fixed'].includes(status)) {
    return res.status(400).json({ ok: false, error: "Invalid status" })
  }
  
  try {
    const or = [{ _id: id }]
    if (ObjectId.isValid(id)) or.push({ _id: new ObjectId(id) })
    const report = await db.collection("reports").findOne({ $or: or })
    if (!report) return res.status(404).json({ ok: false, error: "Not found" })
  
    const update =
      status === 'none'   ? { "admin.viewed": false, "admin.fixed": false } :
      status === 'viewed' ? { "admin.viewed": true,  "admin.fixed": false } :
                            { "admin.viewed": true,  "admin.fixed": true }
  
    await db.collection("reports").updateOne({ _id: report._id }, { $set: update })
    return res.json({ ok: true, admin: { viewed: update["admin.viewed"], fixed: update["admin.fixed"] } })
  } catch (e) {
    console.error("POST /api/reports/:id/admin-status error:", e)
    return res.status(500).json({ ok: false, error: "Server error" })
  }
});

app.post("/logout", (req, res) => {
  req.logout?.(() => {
    req.session?.destroy?.(() => res.json({ ok: true }));
  });
});

//Submit bug reports
app.post("/api/report", async (req, res) => {
  if (!req.is("application/json")) {
    return res.status(400).json({ error: "Expected application/json" });
  }

  const data = req.body || {};
  const required = ["title", "bugType", "description"];
  const missing = required.filter((k) => !data[k]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing fields: ${missing.join(", ")}` });
  }

  const doc = {
    title: String(data.title || "").trim(),
    bugType: data.bugType,
    description: String(data.description || "").trim(),
    steam: {
      id: data.id || "",
      displayName: data.displayName || "",
    },
    date: data.date || new Date().toISOString(),
    admin: {
      viewed: false,
      fixed: false,
    },
    likeCount: 0
  };

  console.log("Incoming report:", doc);

  try {
    const result = await db.collection("reports").insertOne(doc);
    return res
      .status(201)
      .json({ status: "Bug reported successfully", id: result.insertedId.toString() });
  } catch (e) {
    console.error("DB insert error:", e);
    return res.status(500).json({ error: "Failed to save report" });
  }
});

app.get("/api/reports", async (req, res) => {
  try {
    const { q, type, page = 1, limit = 999999999 } = req.query;

    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } }
      ];
    }
    if (type) filter.bugType = String(type).toUpperCase();

  
    const sortParam = String(req.query.sort || 'LATEST').toUpperCase().trim();
    const sortSpec =
      sortParam === 'OLDEST'      ? { date: 1,  _id: 1 } :
      sortParam === 'MOST LIKED'  ? { likeCount: -1, date: -1, _id: -1 } :
      sortParam === 'LEAST LIKED' ? { likeCount: 1,  date: -1,  _id: 1 } :
                                    { date: -1, _id: -1 }; 

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 999999999, 1), 999999999);

    const cursor = db.collection("reports")
      .find(filter)
      .sort(sortSpec)
      .skip((pageNum - 1) * pageSize)
      .limit(pageSize);

    const docs = await cursor.toArray();
    let items = docs.map(d => ({ ...d, _id: d._id.toString() }));

    if (req.user?.steamId) {
      const ids = items.map(i => i._id);
      const likedDocs = await db.collection("report_likes").find({ steamId: req.user.steamId, reportId: { $in: ids } }).toArray();
      const likedSet = new Set(likedDocs.map(d => d.reportId));
      items = items.map(it => ({ ...it, liked: likedSet.has(it._id), likeCount: it.likeCount || 0 }));
    } else {
      items = items.map(it => ({ ...it, liked: false, likeCount: it.likeCount || 0 }));
    }

    const total = await db.collection("reports").countDocuments(filter);
    res.json({ ok: true, page: pageNum, limit: pageSize, total, items });
  } catch (e) {
    console.error("GET /api/reports error:", e);
    res.status(500).json({ ok: false, error: "Failed to load reports" });
  }
});

app.delete("/api/reports/:id", requireAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    const or = [{ _id: id }];
    if (ObjectId.isValid(id)) or.push({ _id: new ObjectId(id) });

    const result = await db.collection("reports").deleteOne({ $or: or });

    if (result.deletedCount === 0) {
      return res.status(404).json({ ok: false, error: "Not found" });
    }
    console.log(`Report: ${id} | Deleted by admin: ${req.user.steamId}`);
    return res.json({ ok: true });
  } catch (e) {
    console.error("DELETE /api/reports/:id error:", e);
    return res.status(500).json({ ok: false, error: "Server error" });
  }
});


app.post("/api/reports/:id/like", async (req, res) => {
  try {
    const steamId = req.user?.steamId;
    if (!steamId) return res.status(401).json({ ok: false, error: "Unauthorized" });

    const { id } = req.params;
    const or = [{ _id: id }];
    if (ObjectId.isValid(id)) or.push({ _id: new ObjectId(id) });

    const report = await db.collection("reports").findOne({ $or: or });
    if (!report) return res.status(404).json({ ok: false, error: "Report not found" });

    const reportId = report._id.toString();
    const existing = await db.collection("report_likes").findOne({ steamId, reportId });
    if (existing) {
      await db.collection("report_likes").deleteOne({ _id: existing._id });
      await db.collection("reports").updateOne({ _id: report._id }, { $inc: { likeCount: -1 } });
      const updated = await db.collection("reports").findOne({ _id: report._id });
      return res.json({ ok: true, liked: false, count: updated.likeCount || 0 });
    }

    await db.collection("report_likes").insertOne({ steamId, reportId, createdAt: new Date() });
    await db.collection("reports").updateOne({ _id: report._id }, { $inc: { likeCount: 1 } });
    const updated = await db.collection("reports").findOne({ _id: report._id });
    return res.json({ ok: true, liked: true, count: updated.likeCount || 0 });
  } catch (e) {
    console.error("POST /api/reports/:id/like error:", e);
    res.status(500).json({ ok: false, error: "Failed to toggle like" });
  }
});

app.post("/api/reports/:id/admin-status", requireAdmin, async (req, res) => {
  const { id } = req.params
  const status = String(req.body?.status || '').toLowerCase()
  if (!['none', 'viewed', 'fixed'].includes(status)) {
    return res.status(400).json({ ok: false, error: "Invalid status" })
  }

  try {
    const or = [{ _id: id }]
    if (ObjectId.isValid(id)) or.push({ _id: new ObjectId(id) })
    const report = await db.collection("reports").findOne({ $or: or })
    if (!report) return res.status(404).json({ ok: false, error: "Not found" })

    const update =
      status === 'none'   ? { "admin.viewed": false, "admin.fixed": false } :
      status === 'viewed' ? { "admin.viewed": true,  "admin.fixed": false } :
                            { "admin.viewed": true,  "admin.fixed": true }

    await db.collection("reports").updateOne({ _id: report._id }, { $set: update })
    return res.json({ ok: true, admin: { viewed: update["admin.viewed"], fixed: update["admin.fixed"] } })
  } catch (e) {
    console.error("POST /api/reports/:id/admin-status error:", e)
    return res.status(500).json({ ok: false, error: "Server error" })
  }
});

// Settings endpoints
app.get('/api/settings', (req, res) => {
  const s = readSettings();
  res.json({ ok: true, settings: s });
});

app.post('/api/settings', requireAdmin, (req, res) => {
  const incoming = req.body || {};
  const current = readSettings();
  const colorCandidate = incoming.barColor || incoming.navBarColor || incoming.sidebarColor || current.barColor || current.navBarColor || current.sidebarColor;
  const validHex = c => /^#?[0-9a-f]{3,8}$/i.test(c || '');
  const normColor = validHex(colorCandidate) ? (colorCandidate.startsWith('#') ? colorCandidate : '#' + colorCandidate) : current.barColor;
  let bg;
  if (Object.prototype.hasOwnProperty.call(incoming, 'backgroundImage')) {
    const val = String(incoming.backgroundImage || '').trim();
    bg = val;
  } else {
    bg = current.backgroundImage || '';
  }

  const updated = {
    siteName: String(incoming.siteName || current.siteName || 'EZReport').slice(0, 60),
    aboutText: String(incoming.aboutText || current.aboutText || '').slice(0, 5000),
    barColor: normColor,
    backgroundImage: bg,
    steamGameUrl: String(incoming.steamGameUrl || current.steamGameUrl || '').slice(0, 300),
    barOpacity: (() => { const v = parseFloat(incoming.barOpacity); return isFinite(v) ? Math.min(1, Math.max(0, v)) : (current.barOpacity ?? 1) })()
  };
  writeSettings(updated);
  res.json({ ok: true, settings: readSettings() });
});

app.post('/api/settings/background', requireAdmin, (req, res) => {
  upload.single('background')(req, res, function(err) {
    if (err) {
      return res.status(400).json({ ok: false, error: err.message || 'Upload failed' });
    }
    if (!req.file) return res.status(400).json({ ok: false, error: 'No file uploaded' });
    const current = readSettings();
    const relPath = '/uploads/' + req.file.filename;
    current.backgroundImage = relPath;
    writeSettings(current);
    res.json({ ok: true, settings: current });
  });
});
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
