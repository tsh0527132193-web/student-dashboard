import { useState } from "react";

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [attendance, setAttendance] = useState("");
  const [active, setActive] = useState(true);

  function handleSubmit(e) {
    e.preventDefault(); // מונע רענון של הדף
    if (name.trim() === "" || grade === "") return;

    onAdd({
      name: name.trim(),
      grade: Number(grade),
      attendance: Number(attendance),
      active: active,
    });

    // איפוס הטופס
    setName("");
    setGrade("");
    setAttendance("");
    setActive(true);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="שם התלמידה"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        min="0"
        max="100"
        placeholder="ציון"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <input
        type="number"
        min="0"
        placeholder="נוכחות"
        value={attendance}
        onChange={(e) => setAttendance(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />
        פעילה
      </label>
      <button type="submit">הוסף תלמידה</button>
    </form>
  );
}

export default AddStudentForm;