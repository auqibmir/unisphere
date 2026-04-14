import { useState, useEffect } from "react"

function Attendance() {

  const today = new Date().toISOString().split("T")[0]

  const [students, setStudents] = useState([])
  const [newStudent, setNewStudent] = useState("")

  // Load safely
  useEffect(() => {
    const saved = localStorage.getItem("students")
    if (saved) {
      try {
        setStudents(JSON.parse(saved))
      } catch {
        setStudents([])
      }
    }
  }, [])

  // Save
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students))
  }, [students])

  const addStudent = () => {
    if (!newStudent.trim()) return

    const newEntry = {
      id: Date.now(),
      name: newStudent,
      attendance: {}
    }

    setStudents([newEntry, ...students])
    setNewStudent("")
  }

  const markAttendance = (id, status) => {
    const updated = students.map((s) =>
      s.id === id
        ? {
            ...s,
            attendance: {
              ...s.attendance,
              [today]: status
            }
          }
        : s
    )

    setStudents(updated)
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold">Attendance</h1>

      {/* Add Student */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter student name"
          value={newStudent}
          onChange={(e) => setNewStudent(e.target.value)}
          className="flex-1 p-2 bg-gray-700 rounded"
        />

        <button
          onClick={addStudent}
          className="bg-blue-500 px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* List */}
      {students.map((s) => {
        const status = s.attendance?.[today] || "not marked"

        return (
          <div
            key={s.id}
            className="bg-gray-800/50 p-4 rounded border border-gray-700 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{s.name}</h3>

              <span
                className={`text-xs px-2 py-1 rounded ${
                  status === "present"
                    ? "bg-green-500 text-black"
                    : status === "absent"
                    ? "bg-red-500 text-black"
                    : "bg-gray-600"
                }`}
              >
                {status}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => markAttendance(s.id, "present")}
                className="bg-green-500 px-2 py-1 rounded text-black"
              >
                Present
              </button>

              <button
                onClick={() => markAttendance(s.id, "absent")}
                className="bg-red-500 px-2 py-1 rounded text-black"
              >
                Absent
              </button>
            </div>
          </div>
        )
      })}

    </div>
  )
}

export default Attendance