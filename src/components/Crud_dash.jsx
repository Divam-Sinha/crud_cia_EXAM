import { useEffect, useState } from "react"
import axios from "axios"

function Dashboard() {
  const [students, setstudents] = useState([])

  const [name, setname] = useState("")
  const [register_no, setregister_no] = useState("")
  const [project_title, setproject_title] = useState("")
  const [technology_used, settechnology_used] = useState("")
  const [guide_name, setguide_name] = useState("")
  const [project_status, setproject_status] = useState("")
  const [submission_date, setsubmission_date] = useState("")

  const [editId, seteditId] = useState(null)

  const API_URL = "http://localhost:5000/api/students"

  
  const getStudents = async () => {
    try {
      const response = await axios.get(API_URL)
      setstudents(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getStudents()
  }, [])

  
  const addstudent = async (e) => {
    e.preventDefault()

    const newStudent = {
      name: name,
      registration_no: register_no,
      project_title: project_title,
      technology_used: technology_used,
      guide_name: guide_name,
      project_status: project_status,
      submission_date: submission_date
    }

    try {
      if (editId) {
        
        const response = await axios.put(
          `${API_URL}/${editId}`,
          newStudent
        )

        setstudents(
          students.map((student) =>
            student._id === editId ? response.data : student
          )
        )

        seteditId(null)
      } else {
      
        const response = await axios.post(
          API_URL,
          newStudent
        )

        setstudents([...students, response.data])
      }

      clearForm()
    } catch (error) {
      console.log(error)
    }
  }

  
  const clearForm = () => {
    setregister_no("")
    setname("")
    setproject_title("")
    settechnology_used("")
    setguide_name("")
    setproject_status("")
    setsubmission_date("")
  }

  
  const editStudent = (student) => {
    seteditId(student._id)

    setname(student.name)
    setregister_no(student.registration_no)
    setproject_title(student.project_title)
    settechnology_used(student.technology_used)
    setguide_name(student.guide_name)
    setproject_status(student.project_status)

    const date = new Date(student.submission_date)
      .toISOString()
      .split("T")[0]

    setsubmission_date(date)
  }

  
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)

      setstudents(
        students.filter((student) => student._id !== id)
      )
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-yellow-200 p-8">

      <h1 className="text-4xl font-bold">
        STUDENT PROJECT TRACKER
      </h1>

      <div className="h-1/3 border border-black outline-1 p-8">

        <form onSubmit={addstudent} className="grid">

          <label htmlFor="">name:</label>

          <input
            type="text"
            name=""
            id=""
            className="border border-black bg-white"
            onChange={(e) => setname(e.target.value)}
            value={name}
            required
          />

          <label htmlFor="">registration_no:</label>

          <input
            type="number"
            name=""
            id=""
            className="border border-black bg-white"
            onChange={(e) => setregister_no(e.target.value)}
            value={register_no}
            required
          />

          <label htmlFor="">project_title</label>

          <input
            type="text"
            name=""
            id=""
            className="border border-black bg-white"
            onChange={(e) => setproject_title(e.target.value)}
            value={project_title}
            required
          />

          <label htmlFor="">technology_used</label>

          <input
            type="text"
            name=""
            id=""
            className="border border-black bg-white"
            onChange={(e) => settechnology_used(e.target.value)}
            value={technology_used}
            required
          />

          <label htmlFor="">guide_name</label>

          <input
            type="text"
            name=""
            id=""
            className="border border-black bg-white"
            onChange={(e) => setguide_name(e.target.value)}
            value={guide_name}
            required
          />

          <label htmlFor="">project_status</label>

          <div className="">

            <label htmlFor="">proposed</label>

            <input
              type="checkbox"
              name=""
              id=""
              className="border border-black bg-white"
              onChange={() => setproject_status("proposed")}
              checked={project_status === "proposed"}
            />

            <br />

            <label htmlFor="">ongoing</label>

            <input
              type="checkbox"
              name=""
              id=""
              className="border border-black bg-white"
              onChange={() => setproject_status("ongoing")}
              checked={project_status === "ongoing"}
            />

            <br />

            <label htmlFor="">completed</label>

            <input
              type="checkbox"
              name=""
              id=""
              className="border border-black bg-white"
              onChange={() => setproject_status("completed")}
              checked={project_status === "completed"}
            />

          </div>

          <label htmlFor="">submission_date</label>

          <input
            type="date"
            name=""
            id=""
            className="border border-black bg-white"
            onChange={(e) => setsubmission_date(e.target.value)}
            value={submission_date}
            required
          />

          <br />

          <button
            type="submit"
            className="w-12 rounded-lg bg-amber-950 text-white hover:bg-blue-900 cursor-pointer"
          >
            {editId ? "update" : "add"}
          </button>

        </form>

      </div>


      

      <div className="mt-8">

        {students.map((student) => (

          <div
            key={student._id}
            className="border border-black bg-white p-4 mb-4"
          >

            <p>
              <strong>Name:</strong> {student.name}
            </p>

            <p>
              <strong>Registration No:</strong>{" "}
              {student.registration_no}
            </p>

            <p>
              <strong>Project:</strong>{" "}
              {student.project_title}
            </p>

            <p>
              <strong>Technology:</strong>{" "}
              {student.technology_used}
            </p>

            <p>
              <strong>Guide:</strong>{" "}
              {student.guide_name}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {student.project_status}
            </p>

            <p>
              <strong>Submission Date:</strong>{" "}
              {new Date(student.submission_date).toLocaleDateString()}
            </p>

            <div className="mt-4">

              <button
                onClick={() => editStudent(student)}
                className="mr-2 rounded-lg bg-green-900 text-white px-4 py-2 cursor-pointer"
              >
                Edit
              </button>

              <button
                onClick={() => deleteStudent(student._id)}
                className="rounded-lg bg-green-50 text-black px-4 py-2 cursor-pointer"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Dashboard