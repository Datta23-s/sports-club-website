# Environment Configuration Templates

## Frontend .env Template
Create file: `frontend/.env`

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Optional: Analytics, Auth, etc.
# REACT_APP_GOOGLE_ANALYTICS=your-tracking-id
# REACT_APP_AUTH_DOMAIN=your-auth-domain
```

**For Production:**
```env
REACT_APP_API_URL=https://yourdomain.com/api
```

---

## Backend .env Template
Create file: `backend/.env`

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/sports-club

# CORS and Frontend
FRONTEND_URL=http://localhost:3000

# Optional: Email Service
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASSWORD=your-app-password
```

**For Production:**
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-club
FRONTEND_URL=https://yourdomain.com
```

---

## MongoDB Atlas (.env for Cloud MongoDB)

```env
# For MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/sports-club?retryWrites=true&w=majority
```

---

## Production Deployment (.env)

### Backend (EC2)
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/sports-club
FRONTEND_URL=https://yourdomain.com
```

### Frontend (EC2)
```env
REACT_APP_API_URL=https://yourdomain.com/api
```

---

## Development vs Production

| Variable | Development | Production |
|----------|-------------|------------|
| PORT | 5000 | 5000 |
| NODE_ENV | development | production |
| MONGODB_URI | localhost | Cloud or dedicated server |
| FRONTEND_URL | http://localhost:3000 | https://yourdomain.com |
| REACT_APP_API_URL | http://localhost:5000/api | https://yourdomain.com/api |

---

## Setup Instructions

### Local Development

**1. Backend**
```bash
cd backend
cp .env.example .env  # if available
# Edit .env with your MongoDB connection
npm install
npm start
```

**2. Frontend**
```bash
cd frontend
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
npm install
npm start
```

### AWS EC2 Production

**1. Backend on EC2**
```bash
ssh -i key.pem ubuntu@PUBLIC_IP
cd ~/sports-club-website/backend

# Create .env
cat > .env << EOL
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/sports-club
FRONTEND_URL=https://yourdomain.com
EOL

npm install
pm2 start server.js
```

**2. Frontend on EC2**
```bash
cd ~/sports-club-website/frontend

# Create .env
echo "REACT_APP_API_URL=https://yourdomain.com/api" > .env

npm install
npm run build
```

---

## Common Configurations

### Local MongoDB
```env
MONGODB_URI=mongodb://localhost:27017/sports-club
```

### MongoDB Atlas (Cloud)
```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/sports-club?retryWrites=true&w=majority
```

### MongoDB with Authentication
```env
MONGODB_URI=mongodb://username:password@localhost:27017/sports-club
```

### Custom Backend Port
```env
PORT=3001
```

---

## Notes

⚠️ **NEVER** commit `.env` files with sensitive data to Git!

Use `.gitignore`:
```
.env
.env.local
.env.*.local
node_modules/
```

Create `.env.example` for template:
```env
# Example of required environment variables
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/sports-club
FRONTEND_URL=http://localhost:3000
```

---

## Troubleshooting

### "ECONNREFUSED" - MongoDB Connection Failed
- Check MongoDB is running: `mongod`
- Verify `MONGODB_URI` is correct
- On EC2: ensure MongoDB service is started

### CORS Errors
- Check `FRONTEND_URL` matches your frontend domain
- Restart backend after changing .env

### API 404 Errors
- Verify `REACT_APP_API_URL` is correct
- Check backend is running on correct PORT
- Restart frontend after changing .env

### Port Already in Use
- Change PORT in .env to different port
- Or kill process: `lsof -i :5000` then `kill -9 <PID>`
