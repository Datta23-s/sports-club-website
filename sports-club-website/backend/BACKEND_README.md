# Backend API Documentation

## Server Setup

### Environment Variables (.env)
```env
MONGODB_URI=mongodb://localhost:27017/sports-club
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Starting the Server

**Development:**
```bash
npm install
npm start
```

**With PM2 (Production):**
```bash
npm install -g pm2
pm2 start server.js --name "sports-club-api"
pm2 save
```

## API Endpoints

### Health Check
- **URL**: `/api/health`
- **Method**: GET
- **Response**: Server status and timestamp

### Events Endpoints

#### Get All Events
```http
GET /api/events
```
**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Football Training",
    "description": "Basic skills",
    "date": "2024-04-15T10:00:00.000Z",
    "time": "10:00 AM",
    "location": "Stadium A",
    "type": "Training",
    "capacity": 30,
    "registrations": 15
  }
]
```

#### Get Single Event
```http
GET /api/events/:id
```

#### Create Event
```http
POST /api/events
Content-Type: application/json

{
  "title": "Football Training",
  "description": "Basic football skills",
  "date": "2024-04-15T10:00:00Z",
  "time": "10:00 AM",
  "location": "Stadium A",
  "type": "Training",
  "capacity": 30
}
```

#### Update Event
```http
PUT /api/events/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "capacity": 40
}
```

#### Delete Event
```http
DELETE /api/events/:id
```

### Members Endpoints

#### Get All Members
```http
GET /api/members
```

#### Get Single Member
```http
GET /api/members/:id
```

#### Create Member
```http
POST /api/members
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-0001",
  "sports": ["Football", "Cricket"],
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "emergencyContact": "Jane Doe",
  "emergencyPhone": "555-0002"
}
```

#### Update Member
```http
PUT /api/members/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "membershipStatus": "Active"
}
```

#### Delete Member
```http
DELETE /api/members/:id
```

### Contact Endpoints

#### Submit Contact Form
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-0001",
  "subject": "Inquiry",
  "message": "I want to join the club"
}
```
**Response:**
```json
{
  "message": "Message sent successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "I want to join the club",
    "status": "New",
    "createdAt": "2024-04-10T10:00:00.000Z"
  }
}
```

#### Get All Messages (Admin)
```http
GET /api/contact
```

#### Update Message Status
```http
PUT /api/contact/:id
Content-Type: application/json

{
  "status": "Read"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Error description"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Something went wrong"
}
```

## Data Models

### Event Schema
```javascript
{
  title: String (required),
  description: String (required),
  date: Date (required),
  time: String (required),
  location: String (required),
  type: String (enum: Training, Match, Tournament, Social, Other),
  capacity: Number,
  registrations: Number,
  createdAt: Date (default: current date)
}
```

### Member Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  sports: [String] (required),
  joinDate: Date,
  membershipStatus: String (enum: Active, Inactive, Cancelled),
  address: String,
  city: String,
  state: String,
  zipCode: String,
  emergencyContact: String,
  emergencyPhone: String,
  createdAt: Date
}
```

### Contact Schema
```javascript
{
  name: String (required),
  email: String (required),
  phone: String,
  subject: String (required),
  message: String (required),
  status: String (enum: New, Read, Responded),
  createdAt: Date
}
```

## CORS Configuration

CORS is enabled for requests from:
```env
FRONTEND_URL=http://localhost:3000
```

Change this in production to your actual frontend URL.

## MongoDB Collections

### Events Collection
- Index: `date`
- Sort: By date (ascending)

### Members Collection
- Index: `email` (unique)
- Sort: By joinDate

### Contacts Collection
- Index: `createdAt`
- Sort: By createdAt (descending)

## Testing Endpoints

### Using cURL
```bash
# Get all events
curl http://localhost:5000/api/events

# Create event
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","description":"Test","date":"2024-04-15","time":"10:00","location":"Test","type":"Training"}'

# Get health
curl http://localhost:5000/api/health
```

### Using Postman
1. Import collection from API endpoints
2. Set base URL: `http://localhost:5000`
3. Test each endpoint

## Monitoring

### View Logs
```bash
pm2 logs sports-club-api
tail -f logs/app.log
```

### Process Management
```bash
pm2 list              # Show processes
pm2 restart sports-club-api
pm2 stop sports-club-api
pm2 delete sports-club-api
```

## Production Checklist

- [ ] Update `.env` for production
- [ ] Set `NODE_ENV=production`
- [ ] Update `FRONTEND_URL`
- [ ] Setup MongoDB authentication
- [ ] Enable HTTPS on frontend
- [ ] Setup error logging
- [ ] Configure database backups
- [ ] Monitor performance
- [ ] Setup rate limiting
- [ ] Use PM2 with cluster mode

## Troubleshooting

### MongoDB Connection Error
```bash
# Check MongoDB status
sudo systemctl status mongodb

# Restart MongoDB
sudo systemctl restart mongodb
```

### Port Already in Use
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>
```

### CORS Error
Check `FRONTEND_URL` in `.env` matches your frontend URL

## Performance Tips

- Add database indexes for frequently queried fields
- Implement caching for endpoint responses
- Use pagination for large result sets
- Monitor database query performance
- Setup monitoring and alerts
