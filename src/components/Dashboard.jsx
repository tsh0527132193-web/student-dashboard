import { useState } from "react";
import Header from "./Header";
import Statistics from "./Statistics";
import StudentList from "./StudentList";
import AddStudentForm from "./AddStudentForm";

const initialStudents = [
  { id: 1, name: "רחל כהן", grade: 95, attendance: 28, active: true },
  { id: 2, name: "שרה לוי", grade: 82, attendance: 25, active: true },
  { id: 3, name: "מרים פרידמן", grade: 55, attendance: 15, active: false },
  { id: 4, name: "לאה גולדברג", grade: 91, attendance: 30, active: true },
  { id: 5, name: "חנה וייס", grade: 68, attendance: 20, active: false },
  { id: 6, name: "אסתר רוזן", grade: 47, attendance: 12, active: true },
];

function Dashboard() {
  const [students, setStudents] = useState(initialStudents);
  const [showOnlyActive, setShowOnlyActive] = useState(false);
  const [search, setSearch] = useState("");
  const [showStats, setShowStats] = useState(true);

  // סינון לפי מצב ולפי חיפוש
  const filteredStudents = students
    .filter((s) => (showOnlyActive ? s.active : true))
    .filter((s) => s.name.includes(search.trim()));

  function addStudent(newStudent) {
    setStudents([...students, { ...newStudent, id: Date.now() }]);
  }

  return (
    <div className="dashboard">
      <Header />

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