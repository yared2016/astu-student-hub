# React Bootcamp Directory App

A responsive student directory built with React and Vite. The application displays bootcamp student information and allows users to search students by name or course.

## Features

- Reusable React components: Header, SearchBar, StudentCard, and StudentList.
- Student information displayed using props.
- React `useState` for managing student data and search input.
- Live search by student name or course.
- Dynamic student rendering using JavaScript `map()`.
- Responsive layout for desktop and mobile devices.
- Empty-state message when no students match the search.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── StudentCard.jsx
│   └── StudentList.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Project Purpose

This project demonstrates React fundamentals, including JSX, reusable components, props, state management, event handling, and dynamic rendering.
