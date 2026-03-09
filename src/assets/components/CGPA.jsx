export default function CGPA({students,cgpaData,setCgpaData}) {

  const updateCGPA = (id,value) => {

    setCgpaData({
      ...cgpaData,
      [id]: value
    })

  }

  return (
    <div>

      <h2>CGPA Management</h2>

      <table className="table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Register No</th>
            <th>CGPA</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student)=>(
            <tr key={student.id}>

              <td>{student.Name}</td>
              <td>{student.Regno}</td>

              <td>

                <input
                  type="number"
                  step="0.01"
                  placeholder="Enter CGPA"
                  value={cgpaData[student.id] || ""}
                  onChange={(e)=>updateCGPA(student.id,e.target.value)}
                />

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}