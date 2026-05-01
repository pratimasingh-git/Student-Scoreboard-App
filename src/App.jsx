import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Aanya Sharma", score: 78 },
  { id: 2, name: "Rohan Mehta", score: 35 },
  { id: 3, name: "Priya Nair", score: 91 },
  { id: 4, name: "Dev Kapoor", score: 40 },
  { id: 5, name: "Sneha Iyer", score: 22 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const updateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: Number(newScore) } : s))
    );
  };

  const addStudent = (name, score) => {
    setStudents((prev) => [
      ...prev,
      { id: Date.now(), name, score: Number(score) },
    ]);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <StudentTable
          students={students}
          onUpdateScore={updateScore}
          onDeleteStudent={deleteStudent}
        />
        <AddStudentForm onAddStudent={addStudent} />
      </main>
    </div>
  );
}

export default App;