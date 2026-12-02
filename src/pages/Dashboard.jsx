import { useState } from "react";
import Statistics from "../components/Statistics";
import StudentList from "../components/StudentList";
import AddStudentForm from "../components/AddStudentForm";
import initialStudents from "../data/students";

function Dashboard() {
  const [students, setStudents] = useState(initialStudents);
  const [showOnlyActive, setShowOnlyActive] = useState(false);
  const [search, setSearch] = useState("");
  const [showStats, setShowStats] = useState(true);

  const filteredStudents = students
    .filter((s) => (showOnlyActive ? s.active : true))
    .filter((s) => s.name.includes(search.trim()));

  function addStudent(newStudent) {
    setStudents([...students, { ...newStudent, id: Date.now() }]);
  }

  return (
    <div>
      <h2>דשבורד ראשי</h2>

      <button className="toggle-stats" onClick={() => setShowStats(!showStats)}>
        {showStats ? "הסתר סטטיסטיקה" : "הצג סטטיסטיקה"}
      </button>

      {showStats && <Statistics students={students} />}

      <div className="controls">
        <button
          className={showOnlyActive ? "selected" : ""}
          onClick={() => setShowOnlyActive(true)}
        >
          פעילות בלבד
        </button>
        <button
          className={!showOnlyActive ? "selected" : ""}
          onClick={() => setShowOnlyActive(false)}
        >
          כל התלמידות
        </button>
        <input
          type="text"
          placeholder="חיפוש לפי שם..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <AddStudentForm onAdd={addStudent} />

      <StudentList students={filteredStudents} />
    </div>
  );
}

export default Dashboard;