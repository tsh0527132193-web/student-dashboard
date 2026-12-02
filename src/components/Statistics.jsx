function Statistics({ students }) {
  const total = students.length;
  const activeCount = students.filter((s) => s.active).length;
  const average =
    total === 0 ? 0 : students.reduce((sum, s) => sum + s.grade, 0) / total;

  return (
    <div className="statistics">
      <div className="stat">
        <span className="stat-number">{total}</span>
        <span>סה"כ תלמידות</span>
      </div>
      <div className="stat">
        <span className="stat-number">{activeCount}</span>
        <span>תלמידות פעילות</span>
      </div>
      <div className="stat">
        <span className="stat-number">{average.toFixed(1)}</span>
        <span>ממוצע ציונים</span>
      </div>
    </div>
  );
}

export default Statistics;