# Poker Tracker - CS348 Project

**Author:** John Ong
**Course:** CS348 

## Project Description
Poker Tracker is a database-backed web application designed to help poker players log, manage, and analyze their poker sessions. The application allows users to record where they played, what game type and stakes they played, and their financial results (buy-in vs. cash-out). 

## Tech Stack
* **Frontend:** React.js, Vite
* **Backend:** Python, FastAPI, SQLAlchemy
* **Database:** MySQL

## Setup Instructions

### 1. Database Setup
1. Open MySQL Workbench or your preferred database tool.
2. Run the provided `schema.sql` file to build the `poker_tracker` database and tables.
3. Run the provided `initial_data.sql` file to populate the database with seed data for locations, game types, and sample sessions.

### 2. Backend Setup (FastAPI)
1. Navigate to the backend directory.
2. Create a virtual environment and install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Create a `.env` file in the root backend directory and add your MySQL connection string:
   ```env
   DATABASE_URL="mysql+pymysql://<username>:<password>@localhost/poker_tracker"
   ```
4. Start the backend server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will run on `http://localhost:8000`*

### 3. Frontend Setup (React)
1. Navigate to the frontend directory.
2. Install the Node modules:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The application will run on `http://localhost:5173`*

---

## AI Usage

**Which AI tools were used:** 
* Google Gemini

### Stage 2

**What tasks the AI assisted with:**
* **Frontend Debugging:** Assisted with fixing React state rendering issues, specifically preventing fatal crashes when rendering data before the initial `useEffect` fetches had completed.
* **Syntax Help:** Provided quick reference and structural guidance for React and Python syntax.
* **Troubleshooting:** Helped troubleshoot and resolve application startup issues.
* **Documentation:** Assisted in formatting and structuring this README file.

**How I verified and modified the AI-generated output:**
* **Verification:** I manually tested all implemented code by monitoring API requests and responses using the browser's Network tab to ensure the frontend and backend were communicating correctly. 
* **Modification:** I primarily utilized small AI-generated snippets and adapted them to fit my existing codebase. Rather than strictly copying and pasting, I treated the AI's output as examples, ensuring I fully understood the logic and functionality of every line before integrating it into my project.

### Stage 3

**What tasks the AI assisted with:**
- **Input Sanitization & Error Display:** Assisted with regex formatting for date validation (`sanitizeDate`) and displaying validation and API error messages in `App.jsx`.
- **Transaction Error Handling:** Assisted with adding explicit `try`/`except` rollback handling (`db.rollback()`) for write endpoints in `main.py`.
- **Troubleshooting:** Helped resolve local virtual environment startup issues and an `HTTPException` error-handling bug where `404` responses were being caught as `400` errors.
- **Documentation:** Assisted in revising and formatting the Stage 3 updates to this README file.

**How I verified and modified the AI-generated output:**
- **Verification:** I tested invalid and SQL-injection-style payloads in FastAPI's Swagger UI to confirm `422` validation rejections, and verified client-side form checks and error messages directly in the browser.
- **Modification:** I adapted the AI-generated snippets to fit my existing codebase—integrating the regex and error display into my form submission flow and ensuring `HTTPException` (`404`) errors are re-raised in `update_session` and `delete_session` before reaching the generic rollback handler.