import { useState, useEffect } from "react"

function Complaint({ search }) {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [filter, setFilter] = useState("all")

  // Load saved complaints
  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem("complaints")
    return saved ? JSON.parse(saved) : []
  })

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints))
  }, [complaints])

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault()

    const newComplaint = {
      title,
      desc,
      status: "pending",
      id: Date.now()
    }

    const updated = [newComplaint, ...complaints]
    setComplaints(updated)

    // live update dashboard
    window.dispatchEvent(new Event("complaintsUpdated"))

    setTitle("")
    setDesc("")
  }

  // Delete
  const handleDelete = (id) => {
    const updated = complaints.filter((c) => c.id !== id)
    setComplaints(updated)

    window.dispatchEvent(new Event("complaintsUpdated"))
  }

  // Toggle Status
  const toggleStatus = (id) => {
    const updated = complaints.map((c) =>
      c.id === id
        ? {
            ...c,
            status: c.status === "pending" ? "resolved" : "pending"
          }
        : c
    )

    setComplaints(updated)

    window.dispatchEvent(new Event("complaintsUpdated"))
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">

      {/* Form */}
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold mb-3">Add Complaint</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 bg-gray-700 rounded"
            required
          />

          <textarea
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full p-2 bg-gray-700 rounded"
            required
          />

          <button className="bg-blue-500 px-4 py-2 rounded">
            Submit
          </button>
        </form>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3">
        <button onClick={() => setFilter("all")} className="bg-gray-700 px-3 py-1 rounded">
          All
        </button>

        <button onClick={() => setFilter("pending")} className="bg-yellow-500 px-3 py-1 rounded text-black">
          Pending
        </button>

        <button onClick={() => setFilter("resolved")} className="bg-green-500 px-3 py-1 rounded text-black">
          Resolved
        </button>
      </div>

      {/* Complaint List */}
      <div className="space-y-4">
        {complaints
          .filter((c) => filter === "all" || c.status === filter)
          .filter((c) =>
            c.title.toLowerCase().includes(search.toLowerCase()) ||
            c.desc.toLowerCase().includes(search.toLowerCase())
          )
          .map((c) => (
            <div
              key={c.id}
              className="bg-gray-800/50 p-4 rounded border border-gray-700"
            >
              <div className="flex justify-between">

                {/* Left */}
                <div>
                  <h3 className="font-bold">{c.title}</h3>
                  <p className="text-sm text-gray-400">{c.desc}</p>

                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      c.status === "pending"
                        ? "bg-yellow-500 text-black"
                        : "bg-green-500 text-black"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>

                {/* Right Buttons */}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => toggleStatus(c.id)}
                    className="text-blue-400"
                  >
                    Toggle
                  </button>

                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-red-400"
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
      </div>

    </div>
  )
}

export default Complaint