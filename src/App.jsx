import { useState } from "react"
import Sidebar from "./assets/components/Sidebar"
import StudentGrid from "./assets/components/StudentGrid"
import StudentTable from "./assets/components/StudentTable"
import Attendance from "./assets/components/Attendance"
import CGPA from "./assets/components/CGPA"
import Login from "./assets/components/Login"
import data from "./data/StudentDetail.json"
import "./App.css"

export default function App() {

  const [loggedIn,setLoggedIn] = useState(false)

  const [students,setStudents] = useState(data)
  const [view,setView] = useState("grid")
  const [search,setSearch] = useState("")
  const [page,setPage] = useState("students")

  const [cgpaData,setCgpaData] = useState({})

  const [name,setName] = useState("")
  const [regno,setRegno] = useState("")
  const [year,setYear] = useState("")

  if(!loggedIn){
    return <Login setLoggedIn={setLoggedIn}/>
  }

  const addStudent = () => {

    if(name === "" || regno === "" || year === ""){
      return
    }

    const newStudent = {
      id: students.length + 1,
      Name: name,
      Regno: regno,
      Department: "CSBS",
      Year: year
    }

    setStudents([...students,newStudent])

    setName("")
    setRegno("")
    setYear("")
  }

  const deleteStudent = (id) => {
    setStudents(students.filter((student)=>student.id !== id))
  }

  const filteredStudents = students.filter((student)=>
    student.Name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="layout">

      <Sidebar setLoggedIn={setLoggedIn} setPage={setPage}/>

      <div className="main">

        <h1>CSBS Student Information System</h1>

        {page === "students" && (
          <>

            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
              className="search"
            />

            <div className="buttons">
              <button onClick={()=>setView("grid")}>Grid View</button>
              <button onClick={()=>setView("table")}>Table View</button>
            </div>

            <div className="form">

              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Register Number"
                value={regno}
                onChange={(e)=>setRegno(e.target.value)}
              />

              <input
                type="text"
                placeholder="Year"
                value={year}
                onChange={(e)=>setYear(e.target.value)}
              />

              <button onClick={addStudent}>Add Student</button>

            </div>

            {view==="grid"
              ? <StudentGrid
                  data={filteredStudents}
                  deleteStudent={deleteStudent}
                  cgpaData={cgpaData}
                />
              : <StudentTable data={filteredStudents}/>
            }

          </>
        )}

        {page === "attendance" && (
          <Attendance students={students}/>
        )}

        {page === "cgpa" && (
          <CGPA
            students={students}
            cgpaData={cgpaData}
            setCgpaData={setCgpaData}
          />
        )}

      </div>

    </div>
  )
}