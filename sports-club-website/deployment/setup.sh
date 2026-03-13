#!/bin/bash

# Sports Club Website - Complete Deployment Script
# Run this script on EC2 instance to automate setup

set -e  # Exit on error

echo "================================"
echo "Sports Club Website - Setup Script"
echo "================================"
echo ""

# Update system
echo "Step 1: Updating system packages..."
sudo apt update
sudo apt upgrade -y

# Install Node.js
echo "Step 2: Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
echo "Step 3: Installing MongoDB..."
sudo apt install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Install NGINX
echo "Step 4: Installing NGINX..."
sudo apt install -y nginx

# Install Git
echo "Step 5: Installing Git..."
sudo apt install -y git

# Install PM2
echo "Step 6: Installing PM2..."
sudo npm install -g pm2

echo ""
echo "================================"
echo "Basic setup complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Clone your project repository"
echo "2. Navigate to the backend directory"
echo "3. Run: npm install"
echo "4. Create .env file with configured values"
echo "5. Run: npm start (test) or pm2 start server.js"
echo "6. Navigate to frontend directory"
echo "7. Run: npm install && npm run build"
echo "8. Configure NGINX (see nginx-config.txt)"
echo ""
echo "Your Public IP:"
curl -s http://169.254.169.254/latest/meta-data/public-ipv4
echo ""
