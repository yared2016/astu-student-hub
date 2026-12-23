import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

const initialStudents = [
  {
    id: "UGR/407171/18",
    name: "Yared Fikadu",
    email: "yaredusk@gmail.com",
    course: "Computer Science and Engineering",
    avatar: "Y",
  },
  {
    id: "UGR/16392/18",
    name: "Michael Temesgen",
    email: "michaeltemesgen@gmail.com",
    course: "Software Engineering",
    avatar: "M",
  },
  {
    id: "UGR/40643/18",
    name: "Yeabsira Semere",
    email: "yeabsira@gmail.com",
    course: "Power",
    avatar: "Y",
  },
];

function App() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="app">
      <Header />

      <main className="container">
        <div className="section-heading">
          <h2>Our Bootcamp Students</h2>
          <p>Showing {filteredStudents.length} students</p>
        </div>

        <SearchBar search={search} setSearch={setSearch} />

        <StudentList students={filteredStudents} />
      </main>
    </div>
  );
}

export default App;
