import { useState } from "react"

export default function Attendance({students}) {

  const [attendance,setAttendance] = useState({})
  const [selectedDate,setSelectedDate] = useState("")

  const markAttendance = (id,status) => {

    if(!selectedDate){
      alert("Please select a date")
      return
    }

    const dayAttendance = attendance[selectedDate] || {}

    setAttendance({
      ...attendance,
      [selectedDate]: {
        ...dayAttendance,
        [id]: status
      }
    })
  }

  const todayAttendance = attendance[selectedDate] || {}

  const presentCount = Object.values(todayAttendance).filter(
    (status)=>status === "Present"
  ).length

  const absentCount = Object.values(todayAttendance).filter(
    (status)=>status === "Absent"
  ).length

  return (
    <div>

      <h2>Daily Attendance</h2>

      <div style={{marginBottom:"20px"}}>
        <label>Select Date: </label>

        <input
          type="date"
          value={selectedDate}
          onChange={(e)=>setSelectedDate(e.target.value)}
        />
      </div>

      {selectedDate && (
        <div style={{marginBottom:"20px",fontWeight:"bold"}}>
          Present: {presentCount} | Absent: {absentCount}
        </div>
      )}

      <table className="table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Register No</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student)=>(
            <tr key={student.id}>

              <td>{student.Name}</td>
              <td>{student.Regno}</td>

              <td>

                <button
                  onClick={()=>markAttendance(student.id,"Present")}
                >
                  Present
                </button>

                <button
                  onClick={()=>markAttendance(student.id,"Absent")}
                >
                  Absent
                </button>

                <span style={{marginLeft:"10px"}}>
                  {todayAttendance[student.id]}
                </span>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}