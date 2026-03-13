# Complete AWS EC2 Deployment Guide - Step by Step

## PHASE 1: PRE-DEPLOYMENT PREPARATION

### Step 1.1: Verify Local Setup ✅
Your current status:
```
✅ Frontend: http://localhost:3000 (React App)
✅ Backend: http://localhost:5000 (Express API)
✅ Mock Data: 3 events, 3 members, contact form
✅ Key File: C:\Users\Datta Sable\Downloads\ipl-server-key.pem
✅ EC2 IP: 106.216.254.237
```

### Step 1.2: Verify Files Ready for Transfer
Your project structure:
```
sports-club-website/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│   └── package.json
└── deployment/
    ├── EC2_DEPLOYMENT_GUIDE.md
    ├── nginx-config.txt
    └── setup.sh
```

---

## PHASE 2: EC2 INSTANCE SETUP

### Step 2.1: Test SSH Connection
Run in PowerShell:
```powershell
# Navigate to key location
cd C:\Users\Datta Sable\Downloads

# Test SSH connection
ssh -i ipl-server-key.pem ubuntu@106.216.254.237

# If prompted "continue connecting?", type: yes
# You should see: ubuntu@ip-xxx:~$
```

**Expected Output:**
```
The authenticity of host '106.216.254.237' can't be established.
ECDSA key fingerprint is SHA256:...
Are you sure you want to continue connecting (yes/no/[fingerprint])? yes
```

### Step 2.2: Update System (Run on EC2)
Once connected via SSH, run:
```bash
sudo apt update
sudo apt upgrade -y
```

---

## PHASE 3: INSTALL REQUIRED SOFTWARE

### Step 3.1: Install Node.js and npm
```bash
# Add NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -

# Install Node.js
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version   # Should show 8.x.x or higher
```

### Step 3.2: Install Git & Clone Project
```bash
# Install git
sudo apt install -y git

# Clone your repository (if using GitHub)
cd ~
git clone <your-github-repo-url> sports-club-website

# Or, create directory for manual file transfer
mkdir -p ~/sports-club-website
cd ~/sports-club-website
```

---

## PHASE 4: TRANSFER PROJECT FILES

### Step 4.1: Transfer via SCP (From Windows PowerShell)
Run these commands from your local machine:

```powershell
cd C:\Users\Datta Sable\Downloads

# Transfer backend
scp -i ipl-server-key.pem -r "C:\Users\Datta Sable\OneDrive\Music\Spot\sports-club-website\backend" ubuntu@106.216.254.237:~/sports-club-website/

# Transfer frontend
scp -i ipl-server-key.pem -r "C:\Users\Datta Sable\OneDrive\Music\Spot\sports-club-website\frontend" ubuntu@106.216.254.237:~/sports-club-website/

# Transfer deployment configs
scp -i ipl-server-key.pem -r "C:\Users\Datta Sable\OneDrive\Music\Spot\sports-club-website\deployment" ubuntu@106.216.254.237:~/sports-club-website/
```

### Step 4.2: Verify Transfer (On EC2)
```bash
ls -la ~/sports-club-website/
# Should show: backend  frontend  deployment
```

---

## PHASE 5: DEPLOY BACKEND

### Step 5.1: Install Backend Dependencies
```bash
cd ~/sports-club-website/backend

# Install npm packages
npm install

# Check if installation succeeded
echo "Backend ready: $(ls package.json && echo 'YES' || echo 'NO')"
```

### Step 5.2: Configure Environment Variables
```bash
# View current .env
cat .env

# Should contain:
# MONGODB_URI=mongodb+srv://dattasable1213_db_user:yashtalpe%40%23@sports277.ufoa2hr.mongodb.net/?retryWrites=true&w=majority
# PORT=5000
# FRONTEND_URL=http://localhost:3000
```

**If needed, update FRONTEND_URL:**
```bash
# Edit .env file
nano .env

# Change FRONTEND_URL to:
# FRONTEND_URL=http://106.216.254.237

# Save: Ctrl+O, Enter, Ctrl+X
```

### Step 5.3: Start Backend (First Time Test)
```bash
# Run backend once to test
npm start

# You should see:
# Server is running on port 5000
# ⚠️ Running in MOCK MODE - using sample data
# (Let it run for 10 seconds, then Ctrl+C to stop)
```

---

## PHASE 6: DEPLOY FRONTEND

### Step 6.1: Install Frontend Dependencies
```bash
cd ~/sports-club-website/frontend

# Install dependencies
npm install --legacy-peer-deps

# This will take 2-3 minutes
```

### Step 6.2: Update API URL for Production
```bash
# Edit App.js to point to EC2 IP
nano ~/sports-club-website/frontend/src/App.js

# Find this line:
# const API_URL = 'http://localhost:5000/api';

# Change to:
# const API_URL = 'http://106.216.254.237:5000/api';

# Save: Ctrl+O, Enter, Ctrl+X
```

**Or use sed command:**
```bash
sed -i "s|http://localhost:5000|http://106.216.254.237:5000|g" \
  ~/sports-club-website/frontend/src/App.js
```

### Step 6.3: Build Frontend
```bash
cd ~/sports-club-website/frontend

# Create production build
npm run build

# This creates a 'build' folder with optimized files
# Takes 2-3 minutes
```

---

## PHASE 7: INSTALL & CONFIGURE NGINX

### Step 7.1: Install NGINX
```bash
sudo apt install -y nginx

# Start NGINX
sudo systemctl start nginx
sudo systemctl enable nginx

# Verify it's running
sudo systemctl status nginx
```

### Step 7.2: Configure NGINX as Reverse Proxy
```bash
# Backup original config
sudo cp /etc/nginx/sites-available/default /etc/nginx/sites-available/default.backup

# Create new NGINX config
sudo tee /etc/nginx/sites-available/default > /dev/null << 'EOF'
upstream backend {
    server localhost:5000;
}

server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name _;

    # Serve frontend static files
    location / {
        root /home/ubuntu/sports-club-website/frontend/build;
        try_files $uri $uri/ /index.html;
        expires 1d;
        add_header Cache-Control "public, immutable";
    }

    # API calls to backend
    location /api/ {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
}
EOF
```

### Step 7.3: Test and Reload NGINX
```bash
# Test configuration
sudo nginx -t

# Should output:
# nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
# nginx: configuration file /etc/nginx/nginx.conf test is successful

# Reload NGINX
sudo systemctl reload nginx
```

---

## PHASE 8: SETUP PROCESS MANAGEMENT (PM2)

### Step 8.1: Install PM2
```bash
sudo npm install -g pm2
```

### Step 8.2: Start Backend with PM2
```bash
cd ~/sports-club-website/backend

# Start backend
pm2 start npm --name "sports-backend" -- start

# Set to auto-start on reboot
pm2 startup
pm2 save

# Verify it's running
pm2 status
pm2 logs sports-backend
```

---

## PHASE 9: FINAL TESTING

### Step 9.1: Test Backend API
```bash
# Test health check
curl http://localhost:5000/api/health

# Should return:
# {"status":"ok","message":"Sports Club API is running"}
```

### Step 9.2: Test Frontend via NGINX
```bash
# Test from EC2 machine
curl http://localhost

# Should return HTML code of your React app
```

---

## PHASE 10: ACCESS YOUR APPLICATION

### Step 10.1: Open in Browser
Visit: **http://106.216.254.237**

You should see:
- ✅ Sports Club website homepage loading
- ✅ Navigation menu (Home, Events, Members, Contact)
- ✅ Events showing (Football Training, Cricket Match, Basketball Tournament)
- ✅ Members list displaying
- ✅ Contact form working

### Step 10.2: Test All Features
- [ ] Click on "Events" - should load 3 events
- [ ] Click on "Members" - should load 3 members
- [ ] Click on "Contact" - should show contact form
- [ ] Fill contact form and click "Send" - should show success message
- [ ] Check console (F12) - no errors

---

## PHASE 11: OPTIONAL - SETUP DOMAIN & SSL

### Step 11.1: Point Domain to EC2 IP
In your domain provider (GoDaddy, Namecheap, etc.):
1. Find DNS settings
2. Create A record: `@ → 106.216.254.237`
3. Save changes (may take 10-30 minutes to propagate)

### Step 11.2: Install Let's Encrypt SSL Certificate
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate (replace yourdomain.com with your actual domain)
sudo certbot --nginx -d yourdomain.com

# Follow prompts, choose auto-redirect to HTTPS

# Renew certificate automatically
sudo systemctl enable certbot.timer
```

---

## TROUBLESHOOTING

### Issue: Can't connect via SSH
**Solution:**
```powershell
# Check Windows Firewall
# Make sure port 22 is not blocked

# Test basic connectivity
Test-NetConnection -ComputerName 106.216.254.237 -Port 22

# If blocked, temporarily disable firewall or add rule
```

### Issue: Frontend not loading
**Solution:**
```bash
# Check NGINX logs
sudo tail -50 /var/log/nginx/error.log

# Check if build folder exists
ls ~/sports-club-website/frontend/build/

# Rebuild if needed
cd ~/sports-club-website/frontend
npm run build
```

### Issue: Backend not responding
**Solution:**
```bash
# Check PM2 status
pm2 status

# Check logs
pm2 logs sports-backend

# Try manual start
cd ~/sports-club-website/backend
npm start
```

### Issue: API calls failing
**Solution:**
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Check NGINX configuration
sudo nginx -t

# Check proxy headers
curl -v http://localhost/api/health
```

---

## SUMMARY

After completing all phases, you'll have:

✅ **Frontend** - React app running on NGINX  
✅ **Backend** - Express.js API with mock data  
✅ **Reverse Proxy** - NGINX routing traffic  
✅ **Process Management** - PM2 auto-restart on crashes  
✅ **Public Access** - http://106.216.254.237  
✅ **SSL Ready** - Can add certificate later  

---

## COMMAND QUICK REFERENCE

```bash
# SSH into EC2
ssh -i ~/Downloads/ipl-server-key.pem ubuntu@106.216.254.237

# Check services
pm2 status
sudo systemctl status nginx

# View logs
pm2 logs
sudo tail -50 /var/log/nginx/error.log

# Restart services
pm2 restart sports-backend
sudo systemctl restart nginx

# Stop services
pm2 stop sports-backend
sudo systemctl stop nginx
```

---

**Next Step:** Run the PowerShell commands in PHASE 4 to transfer your files!
