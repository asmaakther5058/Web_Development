
<div align="center">

# 🎓 AIUB Student Dashboard

### A Modern & Interactive Student Academic Portal

A responsive React dashboard built as part of the **Practical React Lab Series** — progressing from reusable UI components to interactive state management and validated student registration.

<br/>

![React](https://img.shields.io/badge/React-18%2B-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Fast%20Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Custom%20Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<br/>

**✨ Learn • Manage • Explore ✨**

</div>

---

## 📌 About The Project

The **AIUB Student Dashboard** is a student management and academic dashboard developed using React.

This project was built progressively through three practical labs, focusing on reusable components, React state and effects, global state management, form validation, and browser-based data persistence.

The dashboard provides an interactive interface to explore student information, manage favorites, register new students, and customize the application theme.

---

## 🚀 Features

### 🎨 Interactive Dashboard
- Clean, modern, and responsive user interface
- Student profile cards with avatar, name, ID, major, GPA, and credits
- Course tags and academic statistics
- Light and Dark Mode toggle

### 🔍 Student Directory
- Search students by relevant information
- Sort student records
- Display student academic information
- Add students to Favorites
- Remove students with confirmation

### 📝 Student Registration
- Add new students through a registration form
- Input validation with inline error messages
- Student ID uniqueness validation
- GPA validation within the 0.0–4.0 range
- Required field validation
- Success notification after registration
- Automatically dismisses the notification after 3 seconds

### 💾 Data Persistence
- Global student state using React Context API
- Save student records in LocalStorage
- Restore saved student records after page refresh
- Maintain added and removed students across sessions

---

## 🧪 Practical Lab Journey

| Lab | Focus | Concepts |
|---|---|---|
| Lab 1 | Foundation UI | Components, Props, PropTypes, CSS |
| Lab 2 | State & Effects | useState, useEffect, Search, Sorting |
| Lab 3 | Context & Forms | useContext, Context Providers, Validation, LocalStorage |

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| Vite | Development server and build tool |
| JavaScript (ES6+) | Application logic |
| CSS3 | Custom styling and responsive layout |
| PropTypes | Component prop validation |
| React Context API | Global state management |
| LocalStorage | Persistent student data |
| React Hooks | State and lifecycle management |

---

## 📂 Project Structure

```text
aiub-student-dashboard/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   │   ├── AddStudentForm.jsx
│   │   ├── DashboardHeader.jsx
│   │   ├── StudentCard.jsx
│   │   ├── CourseTag.jsx
│   │   ├── StatBadge.jsx
│   │   ├── SearchBar.jsx
│   │   └── SortControls.jsx
│   │
│   ├── context/
│   │   ├── StudentContext.jsx
│   │   └── ThemeContext.jsx
│   │
│   ├── data/
│   │   └── students.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/asmaakther5058/Web_Development.git
```

### 2️⃣ Navigate to the Project Folder

```bash
cd Web_Development/aiub-student-dashboard
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## 🧠 React Concepts Practiced

- Functional Components and JSX
- Reusable Components and Props
- PropTypes Validation
- Component Composition
- `useState` and `useEffect`
- `createContext` and `useContext`
- Context Provider Pattern
- Controlled Form Inputs
- Form Validation
- Conditional Rendering
- Array Methods: `map()`, `filter()`, and `sort()`
- LocalStorage Integration
- Component State Refactoring

---

## 📸 Screenshots

> Add your project screenshots in a `screenshots/` folder and update the image paths below.

<div align="center">

### 🌞 Light Mode

<!-- Add screenshot: screenshots/light-mode.png -->

### 🌙 Dark Mode

<!-- Add screenshot: screenshots/dark-mode.png -->

### 📝 Add Student Form

<!-- Add screenshot: screenshots/add-student-form.png -->

### ⭐ Student Favorites

<!-- Add screenshot: screenshots/favorites.png -->

</div>

---

## 🎯 Learning Outcomes

Through this project, I practiced building a complete React application using reusable components and modern React patterns.

The project helped me understand how to:

- Organize a React application into reusable components
- Manage shared application state with Context API
- Build interactive forms with validation
- Implement theme switching
- Persist application data using LocalStorage
- Create a responsive and user-friendly dashboard

---

## 🔮 Future Improvements

- Connect the dashboard to a backend REST API
- Add authentication and student profiles
- Introduce pagination for large student directories
- Add academic performance charts
- Improve accessibility and keyboard navigation

---
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---
## 👩‍💻 Author

**Asma Akther**

CSE Student | React Developer | Full-Stack Development Enthusiast

- GitHub: [@asmaakther5058](https://github.com/asmaakther5058)
- Repository: [Web_Development](https://github.com/asmaakther5058/Web_Development)

---

<div align="center">

### 💙 Built with React & Passion for Learning

⭐ If you find this project interesting, feel free to explore the repository!

</div>

