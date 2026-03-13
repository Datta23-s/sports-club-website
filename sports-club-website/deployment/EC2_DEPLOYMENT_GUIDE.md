# Sports Club Website - AWS EC2 Deployment Guide

## Prerequisites
- AWS Account
- SSH client (PuTTY on Windows, Terminal on Mac/Linux)
- Domain name (optional)

## Step 1: Launch EC2 Instance

### 1.1 Go to AWS Console
- Navigate to EC2 Dashboard
- Click "Launch Instances"

### 1.2 Configure Instance
- **Name**: sports-club-website
- **AMI**: Ubuntu Server 22.04 LTS (Free tier eligible)
- **Instance Type**: t2.micro (Free tier eligible)
- **Key Pair**: Create new or use existing
  - Save the .pem file securely
- **Network**: Default VPC
- **Storage**: 30 GB (Free tier includes 30GB)

### 1.3 Security Group Settings
Create or select a security group with these rules:

| Type | Protocol | Port Range | Source |
|------|----------|-----------|--------|
| HTTP | TCP | 80 | 0.0.0.0/0 |
| HTTPS | TCP | 443 | 0.0.0.0/0 |
| SSH | TCP | 22 | Your IP (restrict for security) |
| Custom TCP | TCP | 5000 | 0.0.0.0/0 (for backend, restrict later) |

### 1.4 Launch
- Review and click "Launch Instances"
- Wait for instance to be in "running" state
- Note your **Public IP Address**

## Step 2: Connect to EC2 Instance

### On Windows (using PuTTY or PowerShell):
```powershell
# If using WSL or PowerShell with SSH
ssh -i "your-key.pem" ubuntu@<PUBLIC_IP>

# Change permissions on key file first:
chmod 400 your-key.pem
```

### On Mac/Linux:
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@<PUBLIC_IP>
```

## Step 3: Install Required Software

```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
sudo apt install -y mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Install NGINX
sudo apt install -y nginx

# Install Git
sudo apt install -y git
```

## Step 4: Clone and Setup Project

```bash
# Create app directory
mkdir -p ~/sports-club-website
cd ~/sports-club-website

# Clone your repository (if using Git)
# git clone <your-repo-url> .

# Or upload files via SCP:
# scp -i your-key.pem -r ./sports-club-website/* ubuntu@<PUBLIC_IP>:~/sports-club-website/
```

## Step 5: Setup Backend

```bash
cd ~/sports-club-website/backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOL
MONGODB_URI=mongodb://localhost:27017/sports-club
PORT=5000
NODE_ENV=production
FRONTEND_URL=http://<PUBLIC_IP>
EOL

# Test backend
npm start
# Press Ctrl+C to stop

# Install PM2 for process management
sudo npm install -g pm2

# Start backend with PM2
pm2 start server.js --name "sports-club-api"
pm2 save
pm2 startup
```

## Step 6: Setup Frontend

```bash
cd ~/sports-club-website/frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://<PUBLIC_IP>:5000/api" > .env

# Build frontend
npm run build
```

## Step 7: Configure NGINX

```bash
# Backup original nginx config
sudo cp /etc/nginx/sites-available/default /etc/nginx/sites-available/default.backup

# Create new nginx config (see nginx-config.txt)
sudo nano /etc/nginx/sites-available/default
```

Paste the NGINX configuration from `nginx-config.txt`

```bash
# Test NGINX config
sudo nginx -t

# Restart NGINX
sudo systemctl restart nginx
sudo systemctl enable nginx
```

## Step 8: Access Your Website

Open browser and navigate to:
- `http://<PUBLIC_IP>` - Frontend
- `http://<PUBLIC_IP>:5000/api/health` - Backend health check
- `http://<PUBLIC_IP>:5000/api/events` - Events API

## Step 9: Add Sample Data (Optional)

```bash
# Connect to MongoDB
mongo

# Use sports-club database
use sports-club

# Insert sample events
db.events.insertMany([
  {
    "title": "Football Training",
    "description": "Basic football skills training",
    "date": new Date("2024-04-15"),
    "time": "10:00 AM",
    "location": "Stadium A",
    "type": "Training",
    "capacity": 30
  },
  {
    "title": "Cricket Match",
    "description": "Friendly cricket match",
    "date": new Date("2024-04-20"),
    "time": "2:00 PM",
    "location": "Cricket Ground",
    "type": "Match",
    "capacity": 50
  }
])

# Insert sample members
db.members.insertMany([
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-0001",
    "sports": ["Football", "Cricket"],
    "city": "New York",
    "membershipStatus": "Active"
  }
])

# Exit MongoDB
exit
```

## Step 10: Domain Setup (Optional)

1. Point your domain DNS to EC2 Public IP
2. Update NGINX config to include domain
3. Setup SSL with Let's Encrypt:

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal is automatic with Certbot
```

## Troubleshooting

### Backend not running
```bash
pm2 logs sports-club-api
```

### NGINX not working
```bash
sudo nginx -t
sudo systemctl restart nginx
sudo tail -f /var/log/nginx/error.log
```

### MongoDB not running
```bash
sudo systemctl status mongodb
sudo systemctl restart mongodb
```

### Port already in use
```bash
# Find process using port 5000
sudo lsof -i :5000
# Kill process
sudo kill -9 <PID>
```

## Monitoring and Maintenance

```bash
# Check PM2 processes
pm2 list
pm2 logs
pm2 monit

# Check disk space
df -h

# Check memory usage
free -h

# MongoDB backup
mongodump --out ~/backups/

# Update system regularly
sudo apt update && sudo apt upgrade -y
```

## Security Recommendations

1. ✅ Restrict SSH access to specific IPs
2. ✅ Use SSL/TLS certificate (Let's Encrypt free)
3. ✅ Setup firewall rules (ufw)
4. ✅ Regular backups of MongoDB
5. ✅ Monitor logs regularly
6. ✅ Keep software updated
7. ✅ Use environment variables for sensitive data
8. ✅ Enable CloudWatch monitoring in AWS

## Useful Commands

```bash
# Restart everything
pm2 restart all
sudo systemctl restart nginx

# View logs
pm2 logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# SSH into instance
ssh -i your-key.pem ubuntu@<PUBLIC_IP>

# Copy files to EC2
scp -i your-key.pem -r ./local-folder ubuntu@<PUBLIC_IP>:~/remote-folder/
```

## Cost Estimation (AWS Free Tier)

- EC2 t2.micro: Free (1 year)
- Storage: Free (30GB)
- Data transfer out: Free (1GB/month)
- Total: **FREE for first 12 months**

After free tier, typical costs:
- t2.micro: ~$8-10/month
- Storage: ~$1/month
- Total: ~$10-15/month
