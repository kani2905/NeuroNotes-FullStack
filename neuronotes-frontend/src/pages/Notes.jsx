import { useState, useEffect } from "react";
import { FileText, Download, Eye, Trash } from "lucide-react";

export default function Notes({ isNewUser = false }) {
  // Mock: later you'll fetch from API
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!isNewUser) {
      // Simulate existing notes (replace with API call)
      setNotes([
        { id: 1, title: "Intro to Machine Learning", date: "2025-01-10", status: "Completed" },
        { id: 2, title: "React Basics", date: "2025-01-15", status: "Completed" },
        { id: 3, title: "Data Structures", date: "2025-01-12", status: "Processing" },
      ]);
    }
  }, [isNewUser]);

  const [search, setSearch] = useState("");
  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold mb-6">Your Notes</h1>

      {!isNewUser && notes.length > 0 && (
        <input
          type="text"
          placeholder="Search lectures..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 mb-6 border rounded-lg"
        />
      )}

      {/* New user or empty state */}
      {(isNewUser || notes.length === 0) ? (
        <div className="flex flex-col items-center justify-center mt-32 text-center">
          <FileText size={60} className="text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No notes found</h2>
          <p className="text-gray-500 mb-6">
            {isNewUser
              ? "You haven’t uploaded any lectures yet. Start by uploading your first one!"
              : "No notes match your search."}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map(note => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="font-semibold text-lg">{note.title}</h2>
              <p className="text-sm text-gray-500">{note.date}</p>
              <span
                className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${
                  note.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {note.status}
              </span>
              <div className="flex gap-3 mt-4">
                <button className="flex items-center gap-1 text-blue-600">
                  <Eye size={18} /> View
                </button>
                <button className="flex items-center gap-1 text-green-600">
                  <Download size={18} /> Download
                </button>
                <button className="flex items-center gap-1 text-red-600">
                  <Trash size={18} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
