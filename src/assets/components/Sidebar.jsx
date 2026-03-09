export default function Sidebar({setLoggedIn,setPage}) {
  return (
    <div className="sidebar">

      <h2>CSBS Portal</h2>

      <ul>
        <li onClick={()=>setPage("students")}>Students</li>
        <li onClick={()=>setPage("attendance")}>Attendance</li>
        <li onClick={()=>setPage("cgpa")}>CGPA</li>
      </ul>

      <button
        className="logout"
        onClick={()=>setLoggedIn(false)}
      >
        Logout
      </button>

    </div>
  )
}