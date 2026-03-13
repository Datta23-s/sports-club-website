# Frontend Development Guide

## Available Scripts

### `npm start`
Runs the app in development mode.
- Open [http://localhost:3000](http://localhost:3000) to view it in the browser.
- The page reloads when you make code changes.

### `npm run build`
Builds the app for production into the `build` folder.
- Correctly bundles React in production mode and optimizes the build for performance.
- Build is minified and filenames include hashes.

### `npm test`
Launches the test runner in interactive watch mode.

## Project Structure

```
frontend/
├── public/
│   ├── index.html          # Main HTML file
│   └── styles.css          # Global styles
├── src/
│   ├── components/
│   │   ├── Header.js       # Navigation header
│   │   └── Footer.js       # Page footer
│   ├── pages/
│   │   ├── Home.js         # Home page
│   │   ├── Events.js       # Events page
│   │   ├── Members.js      # Members page
│   │   └── Contact.js      # Contact form
│   ├── App.js              # Main app component
│   ├── App.css             # App styles
│   └── index.js            # Entry point
└── package.json
```

## Environment Setup

Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Dependencies

- **react**: UI library
- **react-dom**: React DOM rendering
- **react-router-dom**: Client-side routing
- **axios**: HTTP client for API calls
- **react-scripts**: Build and dev scripts

## Component Hierarchy

```
App
├── Header
│   └── Navigation Links
├── Pages (via Router)
│   ├── Home
│   ├── Events
│   ├── Members
│   └── Contact
└── Footer
```

## API Integration

### Fetch Events
```javascript
const response = await axios.get(`${API_URL}/events`);
```

### Fetch Members
```javascript
const response = await axios.get(`${API_URL}/members`);
```

### Submit Contact Form
```javascript
const response = await axios.post(`${API_URL}/contact`, formData);
```

## Styling

Global styles are in `public/styles.css`:
- Color scheme: Purple gradient (#667eea - #764ba2)
- Responsive grid layout
- Mobile-first design

## Customization

### Change Colors
Edit `public/styles.css` gradients:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add New Page
1. Create component in `src/pages/NewPage.js`
2. Import in `App.js`
3. Add route: `<Route path="/new" element={<NewPage />} />`
4. Add navigation link in `Header.js`

### Modify API Endpoint
Change `API_URL` in environment variable or `App.js`

## Performance Tips

- Use React.lazy() for code splitting
- Memoize expensive components
- Optimize images
- Minimize bundle size

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS Error | Check backend FRONTIER_URL matches |
| 404 Not Found | Verify API_URL is correct |
| Blank page | Check browser console for errors |
| API data not loading | Ensure backend is running on port 5000 |

## Deployment

For AWS EC2:
```bash
npm install
npm run build
# Copy build/ folder to /var/www/sports-club/
```

## Testing Locally

1. Start backend: `npm start` in backend folder
2. Start frontend: `npm start` in frontend folder
3. Test API endpoints at [http://localhost:5000/api/health](http://localhost:5000/api/health)
4. Frontend retrieves data and displays it
