# 🚀 Backend Setup - Choose Your Database

## ⚡ QUICKEST OPTION: Use Supabase (5 minutes)

**Supabase = Free PostgreSQL in the cloud (no installation needed!)**

### Step 1: Create Supabase Account
1. Go to: https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub or Email
4. Create new project (name: "my-tech", region: closest to you)
5. Wait 2 minutes for project to start

### Step 2: Get Database Credentials
1. Go to Project Settings → Database
2. Copy the connection string (looks like: `postgresql://user:password@host:5432/postgres`)
3. Or use this format:
   - Host: `db.xxxxx.supabase.co`
   - Port: `5432`
   - Database: `postgres`
   - User: `postgres`
   - Password: (you set it during signup)

### Step 3: Create Tables
1. In Supabase, go to SQL Editor
2. Create new query
3. Copy ALL the SQL from `setup.sql` (from this folder)
4. Paste it in
5. Click "Run"

### Step 4: Update .env File
Replace your `.env` file with:
```
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

Replace `xxxxx` with your Supabase project ID!

### Step 5: Start Backend
```bash
cd c:\Users\mshos\OneDrive\Documents\projects\my-tech-backend
npm start
```

---

## Alternative Option 1: Local PostgreSQL

If you have Windows Package Manager (winget):

```powershell
# Run as Administrator
winget install PostgreSQL.PostgreSQL

# After installation:
createdb my_tech_db
psql -U postgres -d my_tech_db -f setup.sql
```

---

## Alternative Option 2: Docker (if installed)

```bash
cd my-tech-backend
docker-compose up

# In another terminal:
docker exec -it my_tech_db psql -U postgres -d my_tech_db -f setup.sql
```

---

## 🎯 RECOMMENDATION

**Use Supabase!** It's the fastest for your situation:
- ✅ No installation needed
- ✅ Free tier is generous
- ✅ Professional hosting
- ✅ Beautiful UI for database management
- ✅ Works immediately

**Time: 5-10 minutes → Backend ready to go!**

---

## Next Steps (After DB Setup)

1. Update `.env` with your database credentials
2. Run: `npm start`
3. Backend will start on http://localhost:5000
4. Frontend (already running) will connect to backend
5. Test signup/login/feedback!

## Password reset

For an existing database, run `migrations/add_password_reset_tokens.sql` once.
New databases get this table from `setup.sql`.

Configure `FRONTEND_URL` to the public frontend origin, and set `SMTP_HOST`,
`SMTP_PORT` (default 587), `SMTP_SECURE` (`true` for implicit TLS),
`SMTP_FROM`, and, if required by the server, `SMTP_USER` and `SMTP_PASS`.
The backend sends reset links by email; links expire after 30 minutes and can
only be used once. Password reset is unavailable until SMTP is configured.

