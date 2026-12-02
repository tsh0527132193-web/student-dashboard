function StudentCard({ student }) {
  const { name, grade, attendance, active } = student;

  return (
    <div className={active ? "card" : "card inactive"}>
      <h3>{name}</h3>
      <p>ציון: {grade}</p>
      <p>נוכחות: {attendance} שיעורים</p>

      {/* תנאי: פעילה / לא פעילה */}
      <span className={active ? "badge badge-active" : "badge badge-inactive"}>
        {active ? "פעילה" : "לא פעילה"}
      </span>

      {/* תנאים לפי ציון */}
      {grade >= 90 && <p className="msg excellent">מצטיינת</p>}
      {grade < 60 && <p className="msg improve">נדרש שיפור</p>}
    </div>
  );
}

export default StudentCard;