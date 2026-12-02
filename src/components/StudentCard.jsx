import { Link } from "react-router-dom";

function StudentCard({ student }) {
  const { id, name, grade, attendance, active } = student;

  return (
    <div className={active ? "card" : "card inactive"}>
      <h3>{name}</h3>
      <p>ציון: {grade}</p>
      <p>נוכחות: {attendance} שיעורים</p>

      <span className={active ? "badge badge-active" : "badge badge-inactive"}>
        {active ? "פעילה" : "לא פעילה"}
      </span>

      {grade >= 90 && <p className="msg excellent">מצטיינת</p>}
      {grade < 60 && <p className="msg improve">נדרש שיפור</p>}

      <Link to={`/students/${id}`} className="details-link">
        לצפייה בפרטים
      </Link>
    </div>
  );
}

export default StudentCard;