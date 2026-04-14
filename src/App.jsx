import { Routes, Route, NavLink } from "react-router-dom"
import { useState } from "react"

import Dashboard from "./pages/Dashboard"
import Attendance from "./pages/Attendance"
import Complaint from "./pages/Complaint"
import Login from "./pages/Login"

function App() {
  const isAuth = localStorage.getItem("auth") === "true"

  const [search, setSearch] = useState("")

  const handleLogout = () => {
    localStorage.removeItem("auth")
    window.location.reload()
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">

      {/* Sidebar */}
      {isAuth && (
        <div className="w-64 bg-gray-800/60 backdrop-blur-lg p-6 border-r border-gray-700">

          <h1 className="text-2xl font-bold mb-6">UniSphere</h1>

          <NavLink to="/" className="block mb-3 hover:text-blue-400">🏠 Dashboard</NavLink>
          <NavLink to="/attendance" className="block mb-3 hover:text-blue-400">📊 Attendance</NavLink>
          <NavLink to="/complaint" className="block mb-3 hover:text-blue-400">🛠 Complaint</NavLink>

          <button
            onClick={handleLogout}
            className="mt-6 text-red-400 hover:text-red-600"
          >
            🚪 Logout
          </button>

        </div>
      )}

      {/* Main */}
      <div className="flex-1">

        {/* Navbar */}
        {isAuth && (
          <div className="flex justify-between items-center bg-gray-800/50 px-6 py-3 border-b border-gray-700">

            {/* Search */}
            <input
              type="text"
              placeholder="Search complaints..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-700 px-3 py-1 rounded outline-none w-64"
            />

            {/* Profile */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                U
              </div>
              <span>Admin</span>
            </div>

          </div>
        )}

        {/* Pages */}
        <div className="p-6">
          <Routes>
            {!isAuth ? (
              <Route path="*" element={<Login />} />
            ) : (
              <>
                <Route path="/" element={<Dashboard />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/complaint" element={<Complaint search={search} />} />
              </>
            )}
          </Routes>
        </div>

      </div>
    </div>
  )
}

export default App