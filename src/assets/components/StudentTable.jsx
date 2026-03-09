export default function StudentTable({data}) {
  return (
    <table className="table">

      <thead>
        <tr>
          <th>Name</th>
          <th>Register No</th>
          <th>Department</th>
          <th>Year</th>
        </tr>
      </thead>

      <tbody>
        {data.map((student)=>(
          <tr key={student.id}>
            <td>{student.Name}</td>
            <td>{student.Regno}</td>
            <td>{student.Department}</td>
            <td>{student.Year}</td>
          </tr>
        ))}
      </tbody>

    </table>
  )
}