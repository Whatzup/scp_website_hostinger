# KD AC | Super Cool Projects Website

Corporate web application and HVAC estimation platform for **KD AC | Super Cool Projects**, built with React 19, TypeScript, Vite 6, Tailwind CSS v4, Express, Drizzle ORM, and **Hostinger MySQL (`mysql2`)**, configured exclusively for **Hostinger Node.js Web App** deployment.

---

## Hostinger Deployment Guide (GitHub or ZIP)

### 1. Create Hostinger MySQL Database in hPanel
1. Log in to **Hostinger hPanel** → **Databases** → **Management**.
2. Create a new MySQL database and database user (note the **Database Name**, **Username**, **Password**, and **Host**, typically `localhost` on Hostinger).
3. You do not need to import SQL manually—the Express backend creates the `leads` MySQL table automatically on startup (or you can import `database/schema.sql` in phpMyAdmin).

### 2. Deploy the Node.js Web App in Hostinger hPanel
1. Open **Hostinger hPanel** → **Websites** → **Node.js Web App** (for `kdscp.com`) and connect your GitHub repository or upload a project ZIP.
2. Configure the app settings:
   - **Node.js Version**: `20.x` or `22.x`
   - **Build Command**: `npm run build`
   - **Start Command / Entry File**: `npm start` (`server.js`)
3. Add **Environment Variables** in hPanel (see `.env.example`):
   - `NODE_ENV=production`
   - `DB_HOST=localhost`
   - `DB_PORT=3306`
   - `DB_NAME=<your_hostinger_mysql_database>`
   - `DB_USER=<your_hostinger_mysql_username>`
   - `DB_PASSWORD=<your_hostinger_mysql_password>`
   - `JWT_SECRET=<random_32_plus_character_secret>`
   - `ADMIN_EMAILS=<comma_separated_admin_emails>`
4. Click **Deploy**, enable **Force HTTPS / SSL** in **hPanel → Security → SSL**, and verify:
   - `https://kdscp.com` loads the application cleanly
   - `https://kdscp.com/api/health` returns HTTP `200` with `"databaseConnected": true`

---

## Local Development

```bash
npm install
npm run dev
```

To build and test production mode locally:

```bash
npm run build
NODE_ENV=production npm start
```
