# React Technical Assessment – Atul Pandey – Frontend Developer

---
## 📘 Project Overview
This project is a theme-switching React application developed as part of a technical assessment. It demonstrates the use of modular components, CSS Modules, React Router, and the Context API to manage and persist UI themes across sessions. The application is responsive and browser compatible.
---

## 🛠 Technology Stack

- **React** 18
- **TypeScript**
- **CSS Modules** for component-level styling
- **React Router DOM** for routing
- **Context API** for theme state
- **React Hooks** (`useState`, `useEffect`, `useContext`)
- **Deployed with** Vercel
- **Build Tool**: Create React App (`react-scripts`)
- **Version Control**: Git & GitHub

---
## 🚀 Getting Started

### Prerequisites

- Node.js v16 or higher
- npm (used for dependency management and scripts)

### Installation & Setup

```bash
# Clone the repository
git clone https://github.com/pandeyatul0310/multi-theme-switcher
cd multi-theme-switcher

# Install dependencies
npm install

# Run development server
npm start

🔧 Scripts

# Install dependencies
npm install

# Start local dev server
npm start

# Create production build
npm run build


✅ Features
Responsive UI layout
Theme switching using React Context
Persistent theme using local storage
CSS Modules for scoped styling
Modular and scalable component structure

Browser compatible

🔍 Project Highlights
Functional component-based architecture
Organized and reusable code structure
ThemeContext with custom hook integration
LocalStorage used via a custom hook
Fully responsive layout without fixed breakpoints


## 📁 Project Structure

multi-theme-switcher/
├── public/
│ ├── index.html
│ └── favicon.ico
├── src/
│ ├── components/
│ │ ├── Header/
│ │ │ ├── Header.tsx
│ │ │ └── Header.module.css
│ │ ├── ProductCard/
│ │ │ ├── ProductCard.tsx
│ │ │ └── ProductCard.module.css
│ │ └── Navigation/
│ │ ├── Navigation.tsx
│ │ └── Navigation.module.css
│ ├── pages/
│ │ ├── HomePage/
│ │ │ ├── HomePage.tsx
│ │ │ └── HomePage.module.css
│ │ ├── AboutPage/
│ │ │ ├── AboutPage.tsx
│ │ │ └── AboutPage.module.css
│ │ └── ContactPage/
│ │ ├── ContactPage.tsx
│ │ └── ContactPage.module.css
│ ├── context/
│ │ └── ThemeContext.tsx
│ ├── hooks/
│ │ └── useLocalStorage.ts
│ ├── types/
│ │ └── index.ts
│ ├── styles/
│ │ ├── globals.css
│ │ └── themes.css
│ ├── utils/
│ │ └── api.ts
│ ├── App.tsx
│ ├── App.module.css
│ └── index.tsx
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore




📦 Version Info
Based on package.json:

React: 18.2.0
TypeScript: 4.9.5
React Router DOM: 6.20.1
React Scripts (CRA): 5.0.1
CSS Modules: Supported natively in CRA

Node.js: v16+ recommended


🙏 Thank You
Thank you for reviewing my technical assessment. I welcome any feedback and would be happy to discuss the implementation in more detail.
Atul Pandey — Submitted for Hipster – Frontend Developer Role

