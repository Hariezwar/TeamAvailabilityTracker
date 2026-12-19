# TeamSync – Team Availability Tracker

A modern, responsive full-stack Team Availability Tracker built with **Python (Flask)**, **SQLite**, **HTML5**, **CSS3**, and **JavaScript (Fetch API)**.

## Internship & Task Information

- **Program:** VirtualWorks Full Stack Development Internship
- **Task:** Task 5 – Team Availability Tracker

## Live Demo

- **Live URL:** _Placeholder – update after deploying to Render_

## Features

- **Real-time Team Overview:** View all 8 team members with initials-based avatars, roles, and current availability status.
- **Summary Dashboard:** Displays Total Team Members, Available Members, and Unavailable Members at a glance.
- **Confirmed Toggle Updates:** Disables the toggle while saving, shows a `Saving...` indicator, waits for HTTP 200 from the server, and only then updates the card and counts.
- **Failure Resilience:** Automatically reverts the toggle, preserves the original card colour and counts, and displays a friendly error message if a request fails.
- **Persistent Storage:** Saves all availability changes in SQLite (`team.db`) so refreshes and restarts retain the latest state.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens with 44x44px+ touch targets and no horizontal scrolling.

## Technologies Used

- **Backend:** Python 3, Flask, Gunicorn
- **Database:** SQLite
- **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS Variables), Vanilla JavaScript (Fetch API)

## Project Structure

```text
virtualworks-full-stack-development-task-5/
├── api_contract.md
├── check_members.py
├── failure_testing.md
├── mobile_checklist.md
├── README.md
├── README_template.md
├── README.txt
└── starter/
    ├── app.py
    ├── members.json
    ├── requirements.txt
    ├── team.db (generated on first run)
    └── static/
        ├── app.js
        ├── index.html
        └── style.css
```

## Installation Instructions (Windows)

1. Open PowerShell in the `starter` folder:
   ```powershell
   cd "virtualworks-full-stack-development-task-5\starter"
   ```
2. Create a virtual environment:
   ```powershell
   py -m venv .venv
   ```
3. Install dependencies:
   ```powershell
   .\.venv\Scripts\python -m pip install -r requirements.txt
   ```

## Running the Flask Application

Start the server from the `starter` folder:

```powershell
.\.venv\Scripts\python app.py
```

Then open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser.

## API Documentation

### `GET /members`

Returns all team members ordered by name.

- **Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "name": "Harini Agarwal",
      "role": "Project lead",
      "available": true
    }
  ]
  ```

### `PATCH /members/<id>`

Updates a member's availability.

- **Request Body:**
  ```json
  { "available": false }
  ```
- **Responses:**
  - `200 OK`: Returns the updated member object.
  - `400 Bad Request`: `{"error": "Send {\"available\": true} or false."}` when JSON is invalid or `available` is missing/not a boolean.
  - `404 Not Found`: `{"error": "No member with id <id>."}` when the member ID does not exist.

## Database Information

- Uses SQLite (`team.db` by default, or `DB_PATH` environment variable in production).
- On first run, `init_db()` creates the `members` table and seeds the 8 sample members from `members.json` only if the table is empty.
- Existing availability states are preserved across page refreshes and server restarts.

## Testing Instructions

With the Flask server running, open a second terminal in `virtualworks-full-stack-development-task-5` and run:

```powershell
py check_members.py
```

## Failure-Testing Instructions

1. **Server Error (`FAIL_PATCH=1`):**
   ```powershell
   $env:FAIL_PATCH = "1"
   .\.venv\Scripts\python app.py
   ```
   Click any toggle: the server returns HTTP 500, the toggle reverts, the count stays unchanged, and an error banner appears. Reset with `Remove-Item Env:FAIL_PATCH`.
2. **Offline Mode:** Open Browser DevTools (`F12`) → **Network** → **Offline**, then click a toggle. The request fails, the toggle reverts, and an error message is shown.
3. **Slow Network:** Open DevTools → **Network** → **Slow 3G**, then click a toggle. The toggle is disabled and the card dims with `Saving...` until the response arrives.

## Screenshots

- **Desktop Screenshot:** _Placeholder – add desktop screenshot here_
- **Mobile Screenshot:** _Placeholder – add mobile screenshot here_

## Deployment Information (Render)

- **Root Directory:** `virtualworks-full-stack-development-task-5/starter`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `gunicorn app:app --bind 0.0.0.0:$PORT`
- **Environment Variables:**
  - `DB_PATH=/var/data/team.db` (points SQLite to a Render Persistent Disk)
- **Persistent Disk:** Attach a Render Persistent Disk mounted at `/var/data` so `team.db` is retained across deployments and restarts.

## Conclusion

TeamSync fulfills all Task 5 requirements with a clean Flask + SQLite backend, strict API contract compliance, confirmed-update toggle behaviour, and a responsive, portfolio-ready UI.
