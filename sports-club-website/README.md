# Sports Club Website - Complete Project

A full-stack web application for managing a sports club with member registration, event management, and contact forms.

## Features

### Frontend (React)
- 🏠 **Home Page**: Club overview and benefits
- 📅 **Events Management**: View and register for upcoming events
- 👥 **Member Directory**: View club members and their sports
- 📧 **Contact Form**: Send messages to club administration
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

### Backend (Node.js/Express)
- ✅ **RESTful API**: Complete CRUD operations
- 🗄️ **MongoDB Integration**: Persistent data storage
- 🔒 **CORS Support**: Cross-origin requests handling
- 📊 **Data Validation**: Input validation and error handling
- 🚀 **PM2 Ready**: Easy process management

### Database (MongoDB)
- **Collections**:
  - Events: Tournaments, training sessions, matches
  - Members: Club member profiles and information
  - Contacts: Messages from website visitors

## Project Structure

```
sports-club-website/
├── frontend/                    # React application
│   ├── public/
│   │   ├── index.html
│   │   └── styles.css
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Events.js
│   │   │   ├── Members.js
│   │   │   └── Contact.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── backend/                     # Node.js/Express API
│   ├── models/
│   │   ├── Event.js
│   │   ├── Member.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── events.js
│   │   ├── members.js
│   │   └── contact.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── deployment/                  # Deployment files
    ├── EC2_DEPLOYMENT_GUIDE.md
    ├── nginx-config.txt
    ├── setup.sh
    └── sample-data.mongodb
```

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ and npm
- MongoDB running locally or on Atlas
- Git

### Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOL
MONGODB_URI=mongodb://localhost:27017/sports-club
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
EOL

# Start backend
npm start
# Server runs on http://localhost:5000
```

### Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start frontend
npm start
# App opens on http://localhost:3000
```

### Verify Installation

- Frontend: http://localhost:3000
- Backend Health: http://localhost:5000/api/health
- Events API: http://localhost:5000/api/events
- Members API: http://localhost:5000/api/members

## API Endpoints

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get single member
- `POST /api/members` - Create member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)
- `PUT /api/contact/:id` - Update message status

## AWS EC2 Deployment

See [EC2_DEPLOYMENT_GUIDE.md](./deployment/EC2_DEPLOYMENT_GUIDE.md) for detailed steps:

1. Launch EC2 instance
2. Install dependencies (Node.js, MongoDB, NGINX)
3. Clone/upload project
4. Setup backend with PM2
5. Build and deploy frontend
6. Configure NGINX as reverse proxy
7. Access via Public IP or domain

**Quick Deploy (10 minutes)**:
```bash
# On EC2 instance
bash deployment/setup.sh
cd backend && npm install && pm2 start server.js
cd ../frontend && npm install && npm run build
sudo cp deployment/nginx-config.txt /etc/nginx/sites-available/default
sudo systemctl restart nginx
```

## Technology Stack

### Frontend
- React 18
- React Router DOM
- Axios (HTTP client)
- CSS3 (with flexbox and grid)

### Backend
- Node.js 18
- Express 4
- MongoDB 5+
- Mongoose (ODM)
- CORS

### Deployment
- AWS EC2
- NGINX
- PM2 (Process Manager)
- MongoDB Community Edition

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/sports-club
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Sample Data

Insert sample data for testing:

```bash
# On EC2 instance with MongoDB
mongoimport --db sports-club --collection events --file deployment/sample-data.mongodb
```

Or use MongoDB shell:
```bash
mongo < deployment/sample-data.mongodb
```

## Common Commands

### Backend
```bash
npm install          # Install dependencies
npm start            # Start server
npm run dev          # Start with nodemon (development)
pm2 start server.js  # Start with PM2
pm2 logs             # View logs
```

### Frontend
```bash
npm install          # Install dependencies
npm start            # Development server
npm run build        # Production build
npm test             # Run tests
```

### MongoDB
```bash
mongod              # Start MongoDB server
mongo               # Connect to MongoDB
show dbs            # List databases
use sports-club     # Switch database
db.members.find()   # View members
```

### NGINX
```bash
sudo systemctl start nginx      # Start
sudo systemctl stop nginx       # Stop
sudo systemctl restart nginx    # Restart
sudo nginx -t                   # Test config
sudo tail -f /var/log/nginx/error.log  # View errors
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Backend connection refused | Check MongoDB is running: `sudo systemctl status mongodb` |
| CORS errors | Check `FRONTEND_URL` in backend .env |
| 404 errors in React | Ensure NGINX config has `try_files $uri $uri/ /index.html;` |
| Cannot connect to EC2 | Check security group allows port 80, 443, 5000 |
| MongoDB says "no space left" | Check disk space: `df -h` |

## Security Notes

⚠️ **Before Production:**
- [ ] Change default MongoDB password
- [ ] Enable SSL/TLS (Let's Encrypt)
- [ ] Restrict SSH access to specific IPs
- [ ] Setup firewall rules
- [ ] Enable database backups
- [ ] Use environment variables for secrets
- [ ] Enable CloudWatch monitoring
- [ ] Setup rate limiting in NGINX

## Performance Optimization

- Frontend uses React lazy loading
- NGINX gzip compression enabled
- Static assets cached for 1 year
- MongoDB indexes on frequently queried fields
- PM2 clusters for multi-core usage

## Monitoring

```bash
# Check processes
pm2 list
pm2 monit

# Check logs
pm2 logs sports-club-api
journalctl -u mongodb

# Monitor resources
top
htop

# Check disk
df -h
du -sh *
```

## Backup and Restore

```bash
# Backup MongoDB
mongodump --db sports-club --out ~/backups/

# Restore MongoDB
mongorestore ~/backups/sports-club/
```

## Support and Maintenance

- Check logs regularly: `pm2 logs`
- Monitor disk space: `df -h`
- Update packages monthly: `sudo apt update && sudo apt upgrade`
- Backup data weekly: `mongodump --db sports-club`
- Test disaster recovery quarterly

## License

This project is open source and licensed under the MIT License.

## Contact

For support or questions:
- Email: info@sportsclub.com
- Phone: +1 (555) 123-4567
- Website: yourdomain.com

## Credits

Built with ❤️ for sports enthusiasts
