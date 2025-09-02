# steam-game-issue-tracker
**Overview**
The Steam Issue Tracker is a responsive web application designed to help smaller game developers gather, track, and analyse intermittent issues reported by players. Users authenticate using their Steam accounts, submit issue reports with tags, and administrators can visualise trends over time to support faster troubleshooting and resolution.

**User Features**
  -Steam account login (via Steam API)
  -Two-factor authentication (Google TOTP)
  -Submit issue reports with:
  -Title, tags, description, steps to reproduce
  -Priority ranking (based on game ownership + playtime)
  -Restricted reporting for accounts younger than 1 month
  -View personal submissions and status updates

**Admin Features**
  -Verified administrators (via stored SteamIDs)
  -Full visibility into all user reports
  -Manage tracked games (via Steam AppID)
  -Search, sort, filter submissions by date, tags, keywords
  -Edit or delete issues
  -Bypass user restrictions
  -Generate visualisations by time and tag (Chart.js/D3.js)
  -Audit trail of all admin actions

**Tech Stack**
Frontend: Vue.js + Vite
Backend: Flask
Database: MongoDB
Integrations:
  Steam Web API (auth, games, playtime)
  Google Authenticator / TOTP (MFA)
Visualisations: Chart.js or D3.js


Hello - thomas