# Portfolio

## Run (Windows, VS Code terminal)
    python -m venv .venv
    .venv\Scripts\python -m pip install -r requirements.txt
    .venv\Scripts\python -m uvicorn backend.main:app --reload

Open http://127.0.0.1:8000

## Push to GitHub
Create an empty repo named `portfolio`, then:

    git init
    git add .
    git commit -m "My portfolio"
    git branch -M main
    git remote add origin https://github.com/scarymonster-dev/portfolio.git
    git push -u origin main

## Deploy on Render
New > Web Service > connect the repo.
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
- Environment variable: `DISCORD_WEBHOOK` = your webhook URL (keep it out of GitHub)
