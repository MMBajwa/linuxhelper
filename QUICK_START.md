# Quick Start Guide

Get LinuxLab AI running in 5 minutes!

## Backend (3 steps)

```bash
# 1. Setup
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Linux/Mac

# 2. Install & Initialize
pip install -r requirements.txt
cd ml
python init_db.py
cd ..

# 3. Run
uvicorn api.main:app --reload
```

Backend running at: http://localhost:8000

## Test It

Open http://localhost:8000/docs and try the `/ask` endpoint with:

```json
{
  "query": "How do I check disk space?"
}
```

## What's Next?

- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
- Read [PROJECT_PROPOSAL.md](PROJECT_PROPOSAL.md) for project documentation
- Set up the frontend (Next.js)
- Add more commands to the dataset

## Troubleshooting

- Empty results? Run `python ml/init_db.py` to load commands
- Import errors? Activate venv and run `pip install -r requirements.txt`
- Port in use? Change port: `uvicorn api.main:app --reload --port 8001`
