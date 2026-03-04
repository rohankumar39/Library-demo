# Deployment Guide: Athenaeum Library System

This project consists of a FastAPI backend and a React (Vite) frontend.

## Prerequisites
- Node.js (v18+)
- Python (3.9+)
- MongoDB (Local or Atlas)

## Backend Deployment (FastAPI)

1. **Environment Variables**:
   Create a `.env` file in the `backend` directory:
   ```env
   MONGODB_URL=mongodb+srv://<user>:<password>@cluster.mongodb.net/library_db
   SECRET_KEY=your_super_secret_key
   ACCESS_TOKEN_EXPIRE_MINUTES=60
   ```

2. **Installation**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Running with Uvicorn**:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```

4. **Production Server**: Use `gunicorn` with `uvicorn` workers.
   ```bash
   pip install gunicorn
   gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app
   ```

## Frontend Deployment (React + Vite)

1. **Configuration**:
   Ensure `axios.defaults.baseURL` or your API calls point to the production backend URL (e.g., `https://api.yourlibrary.com`).

2. **Build**:
   ```bash
   cd frontend
   npm install
   npm run build
   ```

3. **Hosting**:
   - The `dist` folder can be hosted on **Vercel**, **Netlify**, or **GitHub Pages**.
   - If using a VPS, serve the `dist` folder using **Nginx**.

## Nginx Configuration Example
```nginx
server {
    listen 80;
    server_name yourlibrary.com;

    location / {
        root /var/www/frontend/dist;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Database
- For production, it is highly recommended to use **MongoDB Atlas** for a managed, scalable database solution.
