// steam-backend/server.js
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const SteamStrategy = require("passport-steam").Strategy;
const cors = require("cors");

const PORT = process.env.PORT || 3000;
const VUE_ORIGIN = process.env.VUE_ORIGIN || "http://localhost:5173";
const STEAM_API_KEY = process.env.STEAM_API_KEY || "CFE2874D3623B9F28479B0D2B75D32FD"; // put your key

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

passport.use(new SteamStrategy(
  {
    returnURL: `http://localhost:${PORT}/auth/steam/return`,
    realm:     `http://localhost:${PORT}/`,
    apiKey:    STEAM_API_KEY,
  },
  (identifier, profile, done) => {
    // profile.id is SteamID64; profile contains personaname, avatar, etc.
    return done(null, { steamId: profile.id, profile });
  }
));

const app = express();

// CORS: allow your Vite app and send cookies
app.use(cors({ origin: VUE_ORIGIN, credentials: true }));

// Session cookie (Lax is fine for localhost cross-port)
app.use(session({
  secret: "change-me",
  resave: false,
  saveUninitialized: false,
  cookie: {
    sameSite: "lax",   // good for localhost (5173 → 3000)
    httpOnly: true,
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// Health
app.get("/", (_req, res) => res.send("OK"));

// Start Steam auth
app.get("/auth/steam", passport.authenticate("steam", { failureRedirect: "/" }));

// Steam callback → save session → redirect to Vue
app.get("/auth/steam/return",
  passport.authenticate("steam", { failureRedirect: "/" }),
  (req, res) => {
    // req.user = { steamId, profile }
     console.log("User logged in:", req.user);
    res.redirect(`${VUE_ORIGIN}/login-success`);
  }
);

// Return current logged-in user (from session)
app.get("/me", (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return res.json({ ok: true, user: req.user });
  }
  res.status(401).json({ ok: false, error: "Not logged in" });
});

// Logout and clear session
app.post("/logout", (req, res) => {
  req.logout?.(() => {
    req.session?.destroy?.(() => res.json({ ok: true }));
  });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
