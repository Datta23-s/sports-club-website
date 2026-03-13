# Sports Club Website - Deployment Checklist

## Pre-Deployment Checklist

### Development

- [ ] Application runs locally without errors
- [ ] All pages load correctly (Home, Events, Members, Contact)
- [ ] API endpoints respond with sample data
- [ ] MongoDB has sample data inserted
- [ ] Frontend connects to backend API successfully
- [ ] All forms work and submit data
- [ ] No console errors in browser (F12)
- [ ] No warnings in terminal output
- [ ] All components display correctly
- [ ] Responsive design works on mobile (F12 → Mobile view)

### Code Quality

- [ ] All environment variables are in .env (not hardcoded)
- [ ] No sensitive data in code or Git
- [ ] .gitignore properly configured
- [ ] Code is commented where necessary
- [ ] No unused imports or variables
- [ ] Error handling implemented
- [ ] All API calls have try-catch blocks

### Documentation

- [ ] README.md is complete
- [ ] QUICK_START.md has clear instructions
- [ ] API documentation is up-to-date
- [ ] Deployment guide is reviewed
- [ ] Sample data file is ready
- [ ] Environment template is created

## AWS Account Setup

- [ ] AWS account created and verified
- [ ] Billing information added
- [ ] Cost alerts configured (optional but recommended)
- [ ] EC2 service available in your region
- [ ] Free tier eligibility verified

## EC2 Instance Setup

- [ ] Instance launched (Ubuntu 22.04 LTS, t2.micro)
- [ ] 30GB storage allocated
- [ ] Key pair downloaded and saved securely
- [ ] Security group created with correct ports:
  - [ ] 80 (HTTP)
  - [ ] 443 (HTTPS)
  - [ ] 22 (SSH) - restricted to your IP
  - [ ] 5000 (Backend) - allow during setup
- [ ] Instance is in "running" state
- [ ] Public IP address noted

## SSH and Server Access

- [ ] SSH key has correct permissions (chmod 400)
- [ ] Can connect to EC2: `ssh -i key.pem ubuntu@IP`
- [ ] Server is accessible from your IP
- [ ] Ubuntu is fully updated

## Software Installation

- [ ] Node.js 18+ installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] MongoDB installed and running: `systemctl status mongodb`
- [ ] NGINX installed: `nginx -v`
- [ ] Git installed (if cloning repository)
- [ ] PM2 installed globally: `pm2 --version`

## Project Deployment

- [ ] Project files downloaded/cloned to EC2
- [ ] File permissions are correct
- [ ] Backend: npm install completed
- [ ] Backend .env file created with production values
- [ ] MongoDB initialized with sample data
- [ ] Backend: `npm start` works
- [ ] Backend: PM2 started successfully
- [ ] Frontend: npm install completed
- [ ] Frontend .env with correct API URL
- [ ] Frontend: npm run build completed successfully
- [ ] Build folder not empty and contains index.html

## NGINX Configuration

- [ ] NGINX config backup created
- [ ] New config file copied to `/etc/nginx/sites-available/default`
- [ ] NGINX config tested: `sudo nginx -t`
- [ ] NGINX restarted: `sudo systemctl restart nginx`
- [ ] NGINX enabled on boot: `sudo systemctl enable nginx`

## Testing and Verification

- [ ] Frontend loads at `http://PUBLIC_IP`
- [ ] Backend health check: `http://PUBLIC_IP:5000/api/health`
- [ ] Events API: `http://PUBLIC_IP:5000/api/events`
- [ ] Members API: `http://PUBLIC_IP:5000/api/members`
- [ ] Sample data displayed on website
- [ ] Events page shows events
- [ ] Members page shows members
- [ ] Contact form can be submitted
- [ ] Backend logs show requests: `pm2 logs`
- [ ] No 404 errors in browser or NGINX logs
- [ ] CORS working properly (no cross-origin errors)

## Domain and SSL (Optional)

- [ ] Domain registered (if using custom domain)
- [ ] DNS A record points to EC2 Public IP
- [ ] Let's Encrypt certificate generated: `sudo certbot --nginx`
- [ ] HTTPS working: `https://yourdomain.com`
- [ ] HTTP redirects to HTTPS
- [ ] SSL certificate auto-renewal configured
- [ ] Certificate will renew within 30 days of expiry

## Security

- [ ] SSH key stored securely (not in code)
- [ ] EC2 security group restricts SSH to your IP
- [ ] MongoDB is listening only on localhost
- [ ] No hardcoded credentials in code
- [ ] .env file permissions: `chmod 600 .env`
- [ ] Backend running as non-root user (ubuntu)
- [ ] Firewall checks: `sudo ufw status` (if enabled)
- [ ] Regular backups scheduled

## Monitoring and Maintenance

- [ ] PM2 configured to start on server reboot
- [ ] PM2 logs monitored: `pm2 logs`
- [ ] NGINX error log checked: `/var/log/nginx/error.log`
- [ ] MongoDB backup script created
- [ ] Cron job for backups configured (optional)
- [ ] Monitoring alerts setup (CloudWatch optional)
- [ ] System updates scheduled

## Performance Optimization

- [ ] NGINX gzip compression enabled
- [ ] Static files cached (1-year expiry)
- [ ] MongoDB indexes created for commonly queried fields
- [ ] PM2 using cluster mode (optional for multi-core)
- [ ] Database query performance monitored
- [ ] Frontend bundle size checked

## Final Verification

- [ ] Website accessible from public internet
- [ ] All pages load correctly
- [ ] APIs respond with correct data
- [ ] Forms submit successfully
- [ ] No errors in production logs
- [ ] Performance is acceptable
- [ ] Mobile view works correctly
- [ ] Backup tested (can restore from backup)

## Post-Deployment (First Week)

- [ ] Monitor logs daily for errors
- [ ] Test contact form responses
- [ ] Verify scheduled backups run
- [ ] Check disk space: `df -h`
- [ ] Review security group rules
- [ ] Test SSL certificate expiry reminder
- [ ] Get feedback from users
- [ ] Document any issues found

## Maintenance Schedule

### Daily
- [ ] Check PM2 logs for errors
- [ ] Monitor website responsiveness

### Weekly
- [ ] Review MongoDB data growth
- [ ] Check disk space usage
- [ ] Update security group if needed

### Monthly
- [ ] Update system packages: `sudo apt update && sudo apt upgrade`
- [ ] Review backups
- [ ] Check SSL certificate expiry (renews automatically)
- [ ] Monitor AWS costs

### Quarterly
- [ ] Full backup test
- [ ] Disaster recovery drill
- [ ] Security audit
- [ ] Performance review

## Rollback Plan

If deployment fails:

1. Check error logs: `pm2 logs` and `/var/log/nginx/error.log`
2. Restore MongoDB backup: `mongorestore`
3. Rebuild frontend: `npm run build`
4. Restart services: `pm2 restart all && sudo systemctl restart nginx`
5. Test again: `http://PUBLIC_IP`

## Common Issues and Solutions

| Issue | Solution |
|-------|----------|
| 502 Bad Gateway | Backend not running, check `pm2 logs` |
| 404 Not Found | NGINX config issue, check with `sudo nginx -t` |
| Cannot connect to MongoDB | Check `mongod` running, verify connection string |
| CORS errors | Check FRONTEND_URL in backend .env |
| Disk full | Clean old logs, free up space with `df -h` |
| Port 5000 in use | Change port in .env or kill process with `lsof -i :5000` |

## Success Indicators

✅ Website loads in browser
✅ All pages accessible
✅ Data displays correctly
✅ Forms submit successfully
✅ APIs respond with proper data
✅ No errors in logs
✅ Performance is good
✅ SSL certificate valid (if using HTTPS)
✅ Backups are working
✅ Team can access and maintain application

## Support and Escalation

- **Issue**: Website not loading
  - Action: SSH to server, check services with `pm2 logs` and `systemctl status`
  - Escalate: AWS support if infrastructure issue

- **Issue**: Data not saved
  - Action: Verify MongoDB is running and accepting connections
  - Escalate: Database administrator if corruption suspected

- **Issue**: Performance slow
  - Action: Check disk space, memory, and database query performance
  - Escalate: Consider upgrading instance type

---

**Keep this checklist updated as your deployment process evolves!**

Last Updated: 2024-04-10
Version: 1.0
