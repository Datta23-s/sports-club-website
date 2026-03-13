# Quick Start Guide - Sports Club Website

## ⚡ 5-Minute Local Setup

### 1. Prerequisites
- Node.js 18+ installed
- MongoDB installed and running
- Git (optional)

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create and configure .env
echo "MONGODB_URI=mongodb://localhost:27017/sports-club" > .env
echo "PORT=5000" >> .env
echo "NODE_ENV=development" >> .env
echo "FRONTEND_URL=http://localhost:3000" >> .env

# Start backend
npm start
```

✅ Backend running on http://localhost:5000

### 3. Frontend Setup (second terminal)
```bash
cd frontend

# Install dependencies
npm install

# Create and configure .env
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start frontend
npm start
```

✅ Frontend opens on http://localhost:3000

### 4. Verify Everything Works
- [ ] Homepage loads at http://localhost:3000
- [ ] Click "Explore Events" (no events yet)
- [ ] Backend health: http://localhost:5000/api/health

## 🗄️ Insert Sample Data

Open MongoDB shell and run:

```bash
mongo
use sports-club

# Insert sample events
db.events.insertMany([
  {
    "title": "Football Training",
    "description": "Basic football skills",
    "date": ISODate("2024-04-15T10:00:00Z"),
    "time": "10:00 AM",
    "location": "Stadium A",
    "type": "Training",
    "capacity": 30
  }
])

# Insert sample members
db.members.insertMany([
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-0001",
    "sports": ["Football"],
    "membershipStatus": "Active"
  }
])
```

Refresh browser - you'll see data loaded!

## 📱 Project Features

### Pages
1. **Home** - Club information and benefits
2. **Events** - View and register for upcoming events
3. **Members** - Club member directory
4. **Contact** - Send messages to club

### Admin Features
- Create, update, delete events
- Manage members
- View contact messages

## 🚀 EC2 Deployment (30 minutes)

See `deployment/EC2_DEPLOYMENT_GUIDE.md` for:
- Launch EC2 instance
- Install Node.js, MongoDB, NGINX
- Deploy application
- Setup domain (optional)

## 📚 Full Documentation

- [Main README](README.md) - Complete project overview
- [Frontend Guide](frontend/FRONTEND_README.md) - React development
- [Backend API Docs](backend/BACKEND_README.md) - API endpoints
- [EC2 Deployment](deployment/EC2_DEPLOYMENT_GUIDE.md) - AWS setup

## ⚙️ Common Commands

```bash
# Start backend
cd backend && npm start

# Start frontend
cd frontend && npm start

# Build for production
cd frontend && npm run build

# View MongoDB data
mongo
use sports-club
db.events.find()

# Stop servers
# Press Ctrl+C in each terminal
```

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot POST /api/events" | Backend not running, check `npm start` |
| "Connection refused" | MongoDB not running, start with `mongod` |
| CORS errors | Update `FRONTEND_URL` in backend .env |
| Blank page | Check browser console (F12) for errors |

## 📝 Next Steps

1. ✅ Get local version running
2. ✅ Test Events, Members, Contact pages
3. ✅ Add sample data via MongoDB
4. ✅ Deploy to AWS EC2 (see deployment guide)
5. ✅ Configure domain name
6. ✅ Setup SSL (Let's Encrypt)

## 🔗 Useful Links

- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [AWS EC2 Docs](https://docs.aws.amazon.com/ec2/)

## 💡 Tips

- Keep backend and frontend terminals open while developing
- Use browser DevTools (F12) to debug
- Check console logs for API errors
- Use MongoDB Compass for easier data management
- PM2 is great for production process management

---

**Ready to go!** Start with step 1 above and you'll have the site running in 5 minutes.
