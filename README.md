# 🚀 TeamSync – Team Availability Tracker

<p align="center">
  <strong>Your Team. Your Time. In Sync.</strong>
</p>

<p align="center">
  A modern, responsive team availability dashboard built with Python Flask, SQLite, HTML, CSS, and JavaScript.
</p>

<p align="center">
  <a href="https://teamavailabilitytracker-6smn.onrender.com">
    <img src="https://img.shields.io/badge/🌐_LIVE_DEMO-Visit_Application-5B45D5?style=for-the-badge" alt="Live Demo">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-Flask-blue?style=flat-square&logo=python" alt="Python Flask">
  <img src="https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite" alt="SQLite">
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-orange?style=flat-square" alt="Frontend">
  <img src="https://img.shields.io/badge/Status-Deployed-success?style=flat-square" alt="Deployment">
  <img src="https://img.shields.io/badge/Responsive-Yes-brightgreen?style=flat-square" alt="Responsive">
</p>

---

## 🌐 Live Application

<p align="center">
  <a href="https://teamavailabilitytracker-6smn.onrender.com">
    <img src="https://img.shields.io/badge/OPEN_TEAMSYNC-Dashboard-6046D9?style=for-the-badge&logo=render&logoColor=white" alt="Open TeamSync">
  </a>
</p>

**Live URL:** https://teamavailabilitytracker-6smn.onrender.com

Experience the TeamSync dashboard and explore the team's availability status.

---

## 📌 Project Overview

**TeamSync** is a web-based Team Availability Tracker designed to help users monitor the availability of team members through a simple and interactive dashboard.

The application displays team members, their roles, and their current availability status. Users can update availability using interactive toggle switches, while the changes are saved in an SQLite database through a Python Flask backend.

The dashboard also provides dynamic availability statistics, making it easier to understand the team's current status at a glance.

---

## 🎯 Internship Task Requirements

**Internship:** VirtualWorks – Full Stack Development Internship

**Task 5:** Team Availability Tracker

The project was developed to satisfy the following requirements:

| No. | Requirement | Implementation |
|---|---|---|
| 1 | Display 5–8 sample team members | Displays 8 team members with names and roles |
| 2 | Create a members database | Uses SQLite for persistent storage |
| 3 | GET `/members` | Retrieves all team members |
| 4 | PATCH `/members/<id>` | Updates individual availability |
| 5 | Availability indicators | Green for available and grey for unavailable |
| 6 | Server-confirmed updates | Updates the interface after successful server confirmation |
| 7 | Error handling | Reverts failed updates and displays an error |
| 8 | Available members count | Displays dynamically calculated availability statistics |
| 9 | Responsive layout | Supports desktop, tablet, and mobile screens |
| 10 | Persistent data | Retains saved availability after page refresh |

---

## ✨ Key Features

### 📊 Interactive Dashboard
- Displays the total number of team members.
- Shows available and unavailable members.
- Presents dynamically calculated availability statistics.
- Provides a clean and organized dashboard.

### 👥 Team Member Management
- Displays 8 sample team members.
- Shows member names and professional roles.
- Uses profile initials for visual identification.
- Provides individual availability controls.

### 🟢 Availability Management
- Interactive availability toggle switches.
- Green styling for available members.
- Grey styling for unavailable members.
- Updates availability through Flask API requests.
- Reflects changes after server confirmation.

### 💾 Database Persistence
- SQLite database integration.
- Stores team member information and availability.
- Retains changes after refreshing the application.

### ⚡ Error Handling
- Handles unsuccessful availability updates.
- Reverts the toggle when an update fails.
- Displays an error notification instead of showing an incorrect state.

### 📱 Responsive Interface
- Modern dashboard design.
- Organized team member cards.
- Responsive layouts for different screen sizes.
- Clean and user-friendly interface.

---

## 🖥️ Application Screenshots

### 1. TeamSync Dashboard

The main dashboard displaying the application header, team statistics, and member cards.

<img width="1920" height="1080" alt="Screenshot 2026-12-19 132140" src="https://github.com/user-attachments/assets/4f96550b-44e6-4ed8-a9d3-e405626123dd" />


### 2. Team Availability – Initial State

Displays the team members with a combination of available and unavailable statuses.

<img width="1920" height="1080" alt="Screenshot 2026-12-19 132206" src="https://github.com/user-attachments/assets/d5eaf64b-cef7-44ae-9f78-fddc9a64e834" />


### 3. Availability Status Updates

Demonstrates how member availability and dashboard statistics change when toggle switches are updated.

<img width="1920" height="1080" alt="Screenshot 2026-12-19 132153" src="https://github.com/user-attachments/assets/d312b8d4-ea6b-43ca-923b-8fa49384a264" />


### 4. Updated Dashboard State

Shows the dashboard after multiple availability changes, with the corresponding member cards and statistics.

<img width="1920" height="1080" alt="Screenshot 2026-12-19 132322" src="https://github.com/user-attachments/assets/e2e4018b-c955-497f-b8e0-2dc608f1d9fa" />


---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and REST API |
| SQLite | Database and persistent storage |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Dynamic interactions and API communication |
| Render | Cloud deployment |
| Git & GitHub | Version control and source code hosting |

---

## ⚙️ Application Architecture

TeamSync follows a simple client-server architecture.

```text
          USER
           |
           v
   HTML + CSS + JavaScript
           |
           v
       Flask Backend
           |
      REST API
           |
     +-----+------+
     |            |
     v            v
 GET /members   PATCH /members/<id>
     |            |
     +-----+------+
           |
           v
      SQLite Database
           |
           v
   Updated Team Availability
           |
           v
      Dashboard UI
```

---

## 🔌 API Endpoints

The application uses the following REST API endpoints:

### 1. GET – Retrieve Team Members

```http
GET /members
```

Retrieves all team members and their current availability status from the database.

### 2. PATCH – Update Member Availability

```http
PATCH /members/<id>
```

Updates the availability status of a specific team member.

The frontend waits for the backend response before reflecting a successful update.

---

## 📂 Project Structure

```text
TeamSync/
│
├── app.py
├── members.json
├── requirements.txt
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── app.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── availability-overview.png
│   ├── availability-updated.png
│   └── dashboard-updated.png
│
├── check_members.py
├── failure_testing.md
├── mobile_checklist.md
└── README.md
```

*Note: Adjust the folder names in this structure if your actual repository uses a different arrangement.*

---

## 🚀 Installation & Setup

Follow these steps to run TeamSync locally.

### Prerequisites

- Python 3.x
- pip package manager
- Git
- A code editor such as VS Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Folder

```bash
cd TeamSync
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Run the Application

```bash
python app.py
```

### Step 6: Open in Browser

```text
http://127.0.0.1:5000
```

The TeamSync dashboard should now be available locally.

---

## 🧪 Testing & Verification

The following important application scenarios should be checked:

| Test Scenario | Expected Result |
|---|---|
| Load the dashboard | All 8 team members appear |
| Retrieve members | GET endpoint returns member data |
| Change availability | PATCH endpoint updates the database |
| Refresh the page | Previously saved statuses remain |
| Failed API request | Previous status is restored |
| Available count | Matches the member cards |
| Mobile screen | Dashboard adapts to smaller screens |

**Official Internship Checker:** `check_members.py`

Run the checker using:

```bash
python check_members.py
```

---

## ☁️ Deployment

The application is deployed using **Render**.

**Deployment Platform:** Render

**Live Application:**  
https://teamavailabilitytracker-6smn.onrender.com

---

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack web applications using Python Flask.
- Creating and integrating REST APIs.
- Performing CRUD-related database operations.
- Working with SQLite for persistent data storage.
- Connecting frontend JavaScript with backend APIs.
- Implementing asynchronous requests and error handling.
- Designing responsive and interactive dashboards.
- Deploying web applications using Render.
- Managing project source code using Git and GitHub.

---

## 🔮 Future Enhancements

- User authentication and role-based access.
- Add, edit, and remove team members.
- Real-time team availability updates.
- Team activity history.
- Advanced team analytics.
- Calendar-based availability scheduling.

---

## 👨‍💻 Developed As Part Of

**VirtualWorks – Full Stack Development Internship**

**Task 5 – Team Availability Tracker**

Built with dedication using Python, Flask, SQLite, HTML, CSS, and JavaScript.

---

<p align="center">
  <strong>TeamSync – Your Team. Your Time. In Sync.</strong>
</p>

<p align="center">
  <a href="https://teamavailabilitytracker-6smn.onrender.com">Live Application</a>
  &nbsp; | &nbsp;
  <a href="https://github.com/Hariezwar">GitHub Profile</a>
</p>
