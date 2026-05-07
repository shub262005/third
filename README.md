# UI UX Projects - Part 2

A collection of front-end web development projects built using **HTML/CSS/JavaScript** and **React.js (Vite)**.

---

## 📁 Project List

### Pure HTML/CSS/JS Projects (No installation needed)

| # | Project | Description |
|---|---------|-------------|
| 11 | **To Do App** | A task manager with add, delete, mark-complete, and localStorage persistence. |
| 12 | **Marks Calculator** | Enter marks for 5 subjects to calculate total, percentage, and grade. |
| 13 | **Student Table** | CRUD operations (Add, Edit, Delete) for student records in a dynamic table. |
| 14 | **Weather API App** | Fetches real-time weather data using the Open-Meteo API. |
| 15 | **Movie API App** | Search for movies using the OMDb API and display results in a grid. |

**How to run:** Simply open the `index.html` file in any browser. No installation required.

---

### React.js (Vite) Projects

| # | Project | Folder Path | Extra Dependencies |
|---|---------|-------------|-------------------|
| 16 | **Student Profile Cards** | `16 React Student Profile/student-profiles` | — |
| 17 | **Theme Switch + Counter** | `17 Theme Switch/vite-project` | — |
| 18 | **Student Data Form** | `18 Create a React form.../` (root) | — |
| 19 | **React To-Do App** | `19 Develop a React to-do.../to-app` | — |
| 20 | **Product Catalogue** | `20 Create a product catalogue.../product-cat` | — |
| 21 | **Expense Tracker** | `21_ExpenseTracker` | Standalone `App.jsx` — needs a Vite React project to run |
| 22 | **React Router Pages** | `22_Routes` | Standalone files — needs `react-router-dom` |
| 23 | **Fetch User Data (API)** | `23 Develop a React application.../user-cards` | — |
| 24 | **Blog Listing App** | `24` (root) | — |
| 25 | **Student Feedback Form** | `25` | Standalone `App.jsx` — needs a Vite React project to run |
| 26 | **Attendance Dashboard** | `26 Create a React dashboard.../` (root) | `recharts` |

---

## 🚀 How to Run React Projects

### Prerequisites

- **Node.js** (v18 or higher) — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shub262005/third.git
   cd third
   ```

2. **Navigate to the React project folder** (the one containing `package.json`):
   ```bash
   # Example for project 16:
   cd "16 React Student Profile/student-profiles"
   
   # Example for project 24:
   cd "24"
   
   # Example for project 26:
   cd "26 Create a React dashboard for attendance summary with cards and charts. React.js + CSS + Chart Library"
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the URL** shown in the terminal (usually `http://localhost:5173`).

---

## 📦 Dependencies Summary

### All React Projects (Common)

| Package | Purpose |
|---------|---------|
| `react` | Core React library |
| `react-dom` | React DOM rendering |
| `vite` | Build tool and dev server |
| `@vitejs/plugin-react` | Vite plugin for React |

### Project-Specific Dependencies

| Project | Extra Package | Purpose |
|---------|--------------|---------|
| **22 - Routes** | `react-router-dom` | Client-side routing |
| **26 - Attendance Dashboard** | `recharts` | Charts (Bar & Pie) |

### Dev Dependencies (auto-installed)

| Package | Purpose |
|---------|---------|
| `eslint` | Code linting |
| `eslint-plugin-react-hooks` | React hooks linting rules |
| `eslint-plugin-react-refresh` | React Fast Refresh linting |
| `@types/react` | TypeScript types for React |
| `@types/react-dom` | TypeScript types for React DOM |
| `globals` | Global variables for ESLint |

---

## ⚠️ Notes

- **Projects 21, 22, 25** contain standalone `.jsx` files (not full Vite projects). To run them, create a new Vite React project and replace the `App.jsx` file with the provided code.
  ```bash
  npx -y create-vite@latest my-app -- --template react
  cd my-app
  npm install
  # Copy the App.jsx into src/App.jsx
  npm run dev
  ```
- **Project 22 (Routes)** additionally requires installing `react-router-dom`:
  ```bash
  npm install react-router-dom
  ```
- **Project 15 (Movie API)** uses an OMDb API key (`db5ec829`) which is already embedded in the code.
- **Project 14 (Weather API)** uses the free Open-Meteo API — no API key needed.
