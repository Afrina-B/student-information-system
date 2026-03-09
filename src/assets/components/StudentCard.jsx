export default function StudentCard({student,deleteStudent,cgpaData}) {

  return (
    <div className="card">

      <h3>{student.Name}</h3>
      <p>Reg No: {student.Regno}</p>
      <p>Department: {student.Department}</p>
      <p>Year: {student.Year}</p>

      <p>
        CGPA: {cgpaData[student.id] || "Not Updated"}
      </p>

      <button
        className="delete"
        onClick={()=>deleteStudent(student.id)}
      >
        Delete
      </button>

    </div>
  )
}