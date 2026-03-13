# Project Structure Overview

## Complete Directory Layout

```
sports-club-website/
│
├── README.md                          # Main project documentation
├── QUICK_START.md                     # 5-minute quick start guide
├── ENV_TEMPLATE.md                    # Environment variable templates
├── .gitignore                         # Git ignore rules
│
├── frontend/                          # React Web Application
│   ├── package.json                   # Dependencies and scripts
│   ├── FRONTEND_README.md             # Frontend development guide
│   ├── public/
│   │   ├── index.html                 # Main HTML file
│   │   └── styles.css                 # Global styles
│   └── src/
│       ├── index.js                   # Entry point
│       ├── App.js                     # Main app component
│       ├── App.css                    # App styles
│       ├── components/
│       │   ├── Header.js              # Navigation header
│       │   └── Footer.js              # Page footer
│       └── pages/
│           ├── Home.js                # Home page
│           ├── Events.js              # Events listing and management
│           ├── Members.js             # Members directory
│           └── Contact.js             # Contact form
│
├── backend/                           # Node.js/Express API Server
│   ├── package.json                   # Dependencies and scripts
│   ├── server.js                      # Main server file
│   ├── .env                           # Environment configuration (not in git)
│   ├── BACKEND_README.md              # Backend API documentation
│   ├── models/
│   │   ├── Event.js                   # Event MongoDB schema
│   │   ├── Member.js                  # Member MongoDB schema
│   │   └── Contact.js                 # Contact MongoDB schema
│   └── routes/
│       ├── events.js                  # Events API endpoints
│       ├── members.js                 # Members API endpoints
│       └── contact.js                 # Contact form endpoints
│
└── deployment/                        # AWS EC2 Deployment Files
    ├── EC2_DEPLOYMENT_GUIDE.md        # Complete step-by-step EC2 setup
    ├── nginx-config.txt               # NGINX configuration file
    ├── setup.sh                       # Automated setup script
    └── sample-data.mongodb            # Sample MongoDB data
```

## Technology Stack

### Frontend (React)
- **Framework**: React 18
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Styling**: CSS3 (Flexbox/Grid)
- **Build Tool**: Create React App

### Backend (Node.js)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB 5+
- **ODM**: Mongoose
- **CORS**: express-cors
- **Environment**: dotenv
- **Process Manager**: PM2 (production)

### Deployment
- **Hosting**: AWS EC2 (Ubuntu 22.04)
- **Web Server**: NGINX
- **Database**: MongoDB Community Edition
- **SSL/TLS**: Let's Encrypt (optional)

## Key Features

### Frontend Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ React Router for multi-page navigation
- ✅ Axios for API integration
- ✅ Event listing and registration
- ✅ Member directory
- ✅ Contact form with validation
- ✅ Beautiful gradient UI design
- ✅ Real-time data fetching

### Backend Features
- ✅ RESTful API with CRUD operations
- ✅ MongoDB integration with Mongoose
- ✅ CORS support for cross-origin requests
- ✅ Input validation and error handling
- ✅ Environment variable configuration
- ✅ Health check endpoint
- ✅ PM2 process management ready
- ✅ Comprehensive logging

### Database Features
- ✅ Events collection (training, matches, tournaments)
- ✅ Members collection (profiles, membership status)
- ✅ Contacts collection (inquiry management)
- ✅ Timestamps on all records

## API Endpoints

### Events
```
GET    /api/events           - Get all events
GET    /api/events/:id       - Get single event
POST   /api/events           - Create event
PUT    /api/events/:id       - Update event
DELETE /api/events/:id       - Delete event
```

### Members
```
GET    /api/members          - Get all members
GET    /api/members/:id      - Get single member
POST   /api/members          - Create member
PUT    /api/members/:id      - Update member
DELETE /api/members/:id      - Delete member
```

### Contact
```
POST   /api/contact          - Submit contact form
GET    /api/contact          - Get all messages (admin)
PUT    /api/contact/:id      - Update message status
```

## File Descriptions

### Configuration Files
- **package.json** (frontend): React dependencies and scripts
- **package.json** (backend): Express dependencies and scripts
- **.env**: Sensitive configuration (MongoDB, ports, URLs)
- **.env.example**: Template for environment variables
- **.gitignore**: Files to exclude from Git

### Entry Points
- **frontend/src/index.js**: React app entry point
- **backend/server.js**: Express server entry point

### React Components
- **Header.js**: Navigation bar with logo and links
- **Footer.js**: Page footer with contact info
- **Home.js**: Welcome page with club information
- **Events.js**: Display and manage events
- **Members.js**: Display club members
- **Contact.js**: Contact form page

### Express Routes
- **events.js**: CRUD operations for events
- **members.js**: CRUD operations for members
- **contact.js**: Handle contact form submissions

### MongoDB Schemas
- **Event**: Title, description, date, time, location, type, capacity
- **Member**: Name, email, phone, sports, join date, status
- **Contact**: Name, email, message, status

### Documentation
- **README.md**: Complete project overview
- **QUICK_START.md**: 5-minute setup guide
- **FRONTEND_README.md**: React development guide
- **BACKEND_README.md**: API documentation
- **EC2_DEPLOYMENT_GUIDE.md**: AWS deployment steps
- **ENV_TEMPLATE.md**: Environment variable reference

### Deployment Files
- **setup.sh**: Automated AWS EC2 setup script
- **nginx-config.txt**: Production NGINX configuration
- **sample-data.mongodb**: Sample MongoDB data for testing

## Quick Commands Reference

### Development
```bash
# Frontend
npm start          # Development server (localhost:3000)
npm run build      # Production build

# Backend
npm start          # Development server (localhost:5000)
npm run dev        # With nodemon (auto-reload)

# Database
mongod             # Start MongoDB
mongo              # Connect to MongoDB shell
```

### Production (EC2)
```bash
# Start backend
pm2 start server.js --name "sports-club-api"

# Monitor
pm2 logs
pm2 list

# Restart
sudo systemctl restart nginx
```

## Deployment Path

1. **Local Development** → Test all features
2. **GitHub** → Push code to repository
3. **AWS EC2** → Launch instance
4. **Setup Server** → Install dependencies
5. **Deploy Code** → Clone repository
6. **Configure** → Setup environment variables
7. **Start Services** → Backend, MongoDB, NGINX
8. **Test** → Verify all endpoints
9. **Domain Setup** → Point DNS (optional)
10. **SSL** → Setup Let's Encrypt (optional)

## Environment Configuration

### Development (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/sports-club
FRONTEND_URL=http://localhost:3000
```

### Production (.env on EC2)
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/sports-club
FRONTEND_URL=https://yourdomain.com
```

## Project Statistics

- **Frontend Files**: 10 (React components + CSS)
- **Backend Files**: 8 (Routes + Models + Server)
- **Deployment Files**: 4 (Guides + Scripts + Config)
- **Documentation**: 6 (README + Guides + Templates)
- **Total Files**: 28+

## Getting Started

### For Development:
→ See [QUICK_START.md](QUICK_START.md)

### For EC2 Deployment:
→ See [deployment/EC2_DEPLOYMENT_GUIDE.md](deployment/EC2_DEPLOYMENT_GUIDE.md)

### For API Documentation:
→ See [backend/BACKEND_README.md](backend/BACKEND_README.md)

### For Frontend Development:
→ See [frontend/FRONTEND_README.md](frontend/FRONTEND_README.md)

---

**Ready to build your sports club website!** 🏆⚽🏀
