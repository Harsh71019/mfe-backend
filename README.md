# MFE Manager Backend

Dynamic Micro Frontend (MFE) management system with MongoDB backend for runtime configuration without redeployment.

## Features

- **Dynamic MFE Management**: Add, update, remove MFEs without redeploying
- **Route Discovery**: API endpoint for frontend to fetch active routes
- **CRUD Operations**: Full management of MFE configurations
- **Version Control**: Track MFE versions
- **Active/Inactive Status**: Toggle MFE availability
- **Search & Filter**: Find MFEs by name, description, or tags

## API Endpoints

### MFE Management
- `POST /api/mfes` - Create new MFE
- `GET /api/mfes` - Get all MFEs (query: `?active=true` for active only)
- `GET /api/mfes/:id` - Get MFE by ID
- `PUT /api/mfes/:id` - Update MFE
- `DELETE /api/mfes/:id` - Delete MFE
- `PATCH /api/mfes/:id/toggle` - Toggle active status

### Route Discovery
- `GET /api/mfes/routes` - Get all active routes and MFE configs
- `GET /api/mfes/search?q=term` - Search MFEs

### Health Check
- `GET /health` - API health status

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI
   ```

3. **Seed sample data:**
   ```bash
   node seed.js
   ```

4. **Start server:**
   ```bash
   npm run dev
   ```

## Example Usage

### Create MFE
```json
POST /api/mfes
{
  "name": "userMFE",
  "url": "http://localhost:3003/remoteEntry.js",
  "exposes": {
    "UserProfile": "./src/components/UserProfile"
  },
  "routes": [
    { "path": "/profile", "component": "UserProfile" }
  ],
  "version": "1.0.0",
  "metadata": {
    "description": "User management microfrontend",
    "owner": "user-team"
  }
}
```

### Get Routes for Frontend
```json
GET /api/mfes/routes
{
  "success": true,
  "data": {
    "routes": [
      {
        "path": "/products",
        "component": "ProductList",
        "mfeName": "productsMFE",
        "mfeUrl": "http://localhost:3001/remoteEntry.js"
      }
    ],
    "mfes": [
      {
        "name": "productsMFE",
        "url": "http://localhost:3001/remoteEntry.js",
        "exposes": {
          "ProductList": "./src/components/ProductList"
        },
        "version": "1.2.0"
      }
    ]
  }
}
```

## Environment Variables

- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)