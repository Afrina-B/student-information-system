import StudentCard from "./StudentCard"

export default function StudentGrid({data,deleteStudent,cgpaData}) {

  return (
    <div className="grid">

      {data.map((student)=>(
        <StudentCard
          key={student.id}
          student={student}
          deleteStudent={deleteStudent}
          cgpaData={cgpaData}
        />
      ))}

    </div>
  )
}