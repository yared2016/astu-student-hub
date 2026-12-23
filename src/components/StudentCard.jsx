function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="student-avatar">
        {student.avatar || student.name.charAt(0)}
      </div>

      <h3>{student.name}</h3>

      <span className="course-badge">{student.course}</span>

      <div className="student-details">
        <p>
          <span>✉</span> {student.email}
        </p>

        <p>
          <span>🆔</span> {student.id}
        </p>
      </div>

      <div className="card-footer">
        <span>ASTU Bootcamp</span>
        <span className="active-dot">● Active</span>
      </div>
    </article>
  );
}

export default StudentCard;
