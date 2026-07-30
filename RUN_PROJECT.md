# 🚀 Run LinuxLab AI Locally

Follow these steps to get the complete project running on your machine.

## Step 1: Start the Backend (Terminal 1)

```bash
# Navigate to backend
cd backend

# Activate virtual environment
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Linux/Mac

# Initialize database (first time only)
cd ml
python init_db.py
cd ..

# Start the API server
uvicorn api.main:app --reload
```

Backend will run at: **http://localhost:8000**

Test it: Open http://localhost:8000/docs in your browser

## Step 2: Start the Frontend (Terminal 2)

Open a NEW terminal window:

```bash
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

Frontend will run at: **http://localhost:3000**

## Step 3: Use the Application

1. Open your browser to **http://localhost:3000**
2. Type a Linux question like "How do I check disk space?"
3. Click Search or press Enter
4. View the results with command explanations!

## Quick Test Queries

Try these to test the system:

- "How do I list files?"
- "Check disk space"
- "Show running processes"
- "Find files by name"
- "Change file permissions"
- "View file contents"

## Troubleshooting

### Backend Issues

**Error: Module not found**
```bash
cd backend
pip install -r requirements.txt
```

**Error: No commands in database**
```bash
cd backend/ml
python init_db.py
```

**Error: Port 8000 already in use**
```bash
# Use different port
uvicorn api.main:app --reload --port 8001
# Update frontend/.env.local to match
```

### Frontend Issues

**Error: Cannot connect to backend**
- Make sure backend is running on port 8000
- Check frontend/.env.local has correct API URL

**Error: npm command not found**
- Install Node.js from https://nodejs.org/

**Error: Port 3000 already in use**
```bash
# Next.js will automatically use port 3001
# Or specify port:
npm run dev -- -p 3001
```

## Stopping the Servers

- Press `Ctrl+C` in each terminal to stop the servers

## What's Running?

- **Backend API**: http://localhost:8000
  - API Docs: http://localhost:8000/docs
  - Health Check: http://localhost:8000/

- **Frontend**: http://localhost:3000
  - Main App: http://localhost:3000/

## Next Steps

Once everything is running:

1. Test different queries
2. Try the dark mode toggle
3. Copy commands to clipboard
4. View example outputs
5. Check the man page links

## Production Deployment

See SETUP_GUIDE.md for production deployment instructions.

---

Enjoy using LinuxLab AI! 🐧✨
