# LinuxLab AI - Setup Guide

Complete step-by-step guide to set up and run the LinuxLab AI project.

## Prerequisites

Before you begin, ensure you have the following installed:

- Python 3.8 or higher
- pip (Python package manager)
- Node.js 16+ and npm (for frontend)
- Git

## Backend Setup

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd linuxlab-ai
```

### Step 2: Set Up Python Virtual Environment

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Python Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- FastAPI (Web framework)
- Uvicorn (ASGI server)
- Sentence Transformers (ML model)
- ChromaDB (Vector database)
- Pydantic (Data validation)

### Step 4: Initialize the Vector Database

Before running the API, you need to load the Linux commands into the vector database:

```bash
cd ml
python init_db.py
```

This will:
- Load commands from `data/LINUX_TERMINAL_COMMANDS.jsonl`
- Generate embeddings for each command
- Store them in ChromaDB

Expected output:
```
Initializing vector database...
Loading commands from: ../data/LINUX_TERMINAL_COMMANDS.jsonl

Loaded 50 commands...
Loaded 100 commands...
...
✓ Successfully loaded 600 commands into vector database
```

### Step 5: Run the Backend API

Navigate back to the backend directory:

```bash
cd ..
```

Start the FastAPI server:

```bash
uvicorn api.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

To verify it's running, open your browser and go to:
- API docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/`

## Frontend Setup

### Step 1: Navigate to Frontend Directory

```bash
cd ../frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure API Endpoint

Create a `.env.local` file in the frontend directory:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 4: Run the Development Server

```bash
npm run dev
```

The frontend will be available at: `http://localhost:3000`

## Testing the System

### Test Backend API

You can test the API using curl or the interactive docs at `http://localhost:8000/docs`

**Using curl:**

```bash
curl -X POST "http://localhost:8000/ask" \
  -H "Content-Type: application/json" \
  -d "{\"query\": \"How do I check disk space?\"}"
```

**Expected response:**

```json
{
  "query": "How do I check disk space?",
  "results": [
    {
      "command": "df -h",
      "description": "Shows disk usage in human-readable format",
      "category": "System Info",
      "example_output": "...",
      "man_reference": "https://man7.org/linux/man-pages/man1/df.1.html"
    }
  ],
  "count": 3
}
```

### Test the Complete System

1. Open `http://localhost:3000` in your browser
2. Type a question like "How do I list files?"
3. The system should return relevant Linux commands

## Common Issues and Solutions

### Issue 1: Module Import Errors

**Error:** `ModuleNotFoundError: No module named 'sentence_transformers'`

**Solution:** Make sure you activated the virtual environment and installed dependencies:
```bash
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

### Issue 2: ChromaDB Not Found

**Error:** `No module named 'chromadb'`

**Solution:** Install ChromaDB:
```bash
pip install chromadb
```

### Issue 3: Empty Results

**Error:** API returns empty results

**Solution:** Make sure you initialized the database:
```bash
cd backend/ml
python init_db.py
```

### Issue 4: CORS Errors

**Error:** Frontend can't connect to backend

**Solution:** The backend already includes CORS middleware. Make sure both servers are running and the API URL in frontend `.env.local` is correct.

### Issue 5: Port Already in Use

**Error:** `Address already in use`

**Solution:** Change the port:
```bash
uvicorn api.main:app --reload --port 8001
```

## Project Structure

```
linuxlab-ai/
├── backend/
│   ├── api/
│   │   └── main.py              # FastAPI application
│   ├── ml/
│   │   ├── embedder.py          # Text embedding module
│   │   ├── reteriver.py         # Command retrieval
│   │   ├── vector_store.py      # Vector DB management
│   │   └── init_db.py           # Database initialization
│   ├── data/
│   │   └── LINUX_TERMINAL_COMMANDS.jsonl
│   ├── requirements.txt
│   └── test_engine.py
├── frontend/
│   └── (Next.js application)
├── README.md
├── PROJECT_PROPOSAL.md
└── SETUP_GUIDE.md
```

## Development Workflow

1. Make changes to backend code
2. The server will auto-reload (if using `--reload` flag)
3. Test changes using the API docs at `/docs`
4. Update frontend to use new features
5. Test the complete flow

## Production Deployment

For production deployment, consider:

1. Use a production ASGI server (Gunicorn with Uvicorn workers)
2. Set up proper CORS origins (not `*`)
3. Use environment variables for configuration
4. Deploy ChromaDB with persistence
5. Use a reverse proxy (Nginx)
6. Enable HTTPS

## Next Steps

- Add more commands to the dataset
- Implement user authentication
- Add command execution sandbox
- Create interactive tutorials
- Build mobile application

## Support

If you encounter any issues not covered here, please:
1. Check the error logs
2. Verify all dependencies are installed
3. Ensure both backend and frontend are running
4. Open an issue on GitHub

---

Happy coding! 🚀
