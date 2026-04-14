import { useEffect, useState } from "react"
import { PieChart, Pie, Cell, Tooltip } from "recharts"
import { motion } from "framer-motion"

export default function Dashboard() {

  const [students, setStudents] = useState([])
  const [complaints, setComplaints] = useState([])

  const today = new Date().toISOString().split("T")[0]

  // Load data
  const loadData = () => {
    const savedStudents = localStorage.getItem("students")
    const savedComplaints = localStorage.getItem("complaints")

    if (savedStudents) setStudents(JSON.parse(savedStudents))
    if (savedComplaints) setComplaints(JSON.parse(savedComplaints))
  }

  useEffect(() => {
    loadData()

    window.addEventListener("complaintsUpdated", loadData)

    return () => {
      window.removeEventListener("complaintsUpdated", loadData)
    }
  }, [])

  // Attendance calculations
  const totalStudents = students.length

  const presentToday = students.filter(
    (s) => s.attendance?.[today] === "present"
  ).length

  const absent = totalStudents - presentToday

  const attendancePercent =
    totalStudents === 0
      ? 0
      : Math.round((presentToday / totalStudents) * 100)

  // Complaint stats
  const pending = complaints.filter((c) => c.status === "pending").length
  const resolved = complaints.filter((c) => c.status === "resolved").length

  // Chart data
  const data = [
    { name: "Present", value: presentToday },
    { name: "Absent", value: absent }
  ]

  const COLORS = ["#22c55e", "#ef4444"]

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Students */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-800/60 p-6 rounded-xl border border-gray-700"
        >
          <h2 className="text-gray-300">Total Students</h2>
          <p className="text-3xl text-blue-400 font-bold">{totalStudents}</p>
        </motion.div>

        {/* Attendance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-800/60 p-6 rounded-xl border border-gray-700"
        >
          <h2 className="text-gray-300">Attendance Today</h2>
          <p className="text-3xl text-green-400 font-bold">
            {attendancePercent}%
          </p>
          <p className="text-sm text-gray-400 mt-1">
            {presentToday} present
          </p>
        </motion.div>

        {/* Complaints */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-800/60 p-6 rounded-xl border border-gray-700"
        >
          <h2 className="text-gray-300">Complaints</h2>
          <p className="text-lg text-yellow-400">
            Pending: {pending}
          </p>
          <p className="text-lg text-green-400">
            Resolved: {resolved}
          </p>
        </motion.div>

      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mt-10 bg-gray-800/60 p-6 rounded-xl border border-gray-700"
      >
        <h2 className="text-xl font-bold mb-4">Attendance Overview</h2>

        <PieChart width={300} height={300}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>

      </motion.div>

    </div>
  )
}