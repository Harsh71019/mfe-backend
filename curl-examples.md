

# MFE Manager API cURL Examples

This document provides cURL command examples for interacting with the MFE Manager API.

**Base URL:** `http://localhost:3000/api/mfes` (assuming the server is running on port 3000)

---

### 1. Create a new MFE

Creates a new micro-frontend configuration.

```bash
curl -X POST http://localhost:3000/api/mfes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Awesome MFE",
    "url": "http://localhost:4200",
    "route": "/my-awesome-mfe",
    "isActive": true
  }'
```

---

### 2. Get all MFEs

Retrieves a list of all micro-frontend configurations.

```bash
curl -X GET http://localhost:3000/api/mfes
```

---

### 3. Get all active MFEs

Retrieves a list of all micro-frontend configurations that are currently active.

```bash
curl -X GET http://localhost:3000/api/mfes?active=true
```

---

### 4. Search for MFEs

Searches for MFEs by a query string. The search is performed on the `name`, `url`, and `route` fields.

```bash
curl -X GET "http://localhost:3000/api/mfes/search?q=Awesome"
```

---

### 5. Get active routes

Retrieves a list of all active routes.

```bash
curl -X GET http://localhost:3000/api/mfes/routes
```

---

### 6. Get an MFE by ID

Retrieves a single micro-frontend configuration by its unique ID. Replace `:id` with the actual ID.

```bash
curl -X GET http://localhost:3000/api/mfes/:id
```

---

### 7. Update an MFE

Updates an existing micro-frontend configuration. Replace `:id` with the actual ID.

```bash
curl -X PUT http://localhost:3000/api/mfes/:id \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Updated Awesome MFE",
    "url": "http://localhost:4201",
    "route": "/my-updated-awesome-mfe",
    "isActive": false
  }'
```

---

### 8. Toggle MFE status

Activates or deactivates a micro-frontend configuration. Replace `:id` with the actual ID.

```bash
curl -X PATCH http://localhost:3000/api/mfes/:id/toggle
```

---

### 9. Delete an MFE

Deletes a micro-frontend configuration. Replace `:id` with the actual ID.

```bash
curl -X DELETE http://localhost:3000/api/mfes/:id
```

