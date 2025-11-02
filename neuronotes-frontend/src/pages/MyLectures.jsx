import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MyLectures() {
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const res = await axios.get("/api/lectures"); // your backend route
        setLectures(res.data || []);
      } catch (err) {
        console.error("Error loading lectures:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLectures();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading your lectures...
      </div>
    );

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black p-8">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">
        My Uploaded Lectures
      </h1>

      {lectures.length === 0 ? (
        <div className="bg-gray-800 text-white p-10 rounded-xl text-center shadow-lg">
          <h2 className="text-xl font-semibold mb-2">No files found</h2>
          <p className="text-gray-400">
            Looks like you haven't uploaded any lectures yet.
          </p>
          <Link
            to="/upload"
            className="inline-block mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium"
          >
            Upload Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lectures.map((lec) => (
            <div
              key={lec._id}
              className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h2 className="text-lg font-bold text-blue-400 mb-2">
                {lec.originalFilename}
              </h2>
              <p className="text-sm text-gray-400 mb-3">
                Uploaded: {new Date(lec.createdAt).toLocaleDateString()}
              </p>
              <p className="text-gray-300 line-clamp-3 mb-4">
                {lec.summary || "No summary yet"}
              </p>
              <div className="flex gap-3">
                <Link
                  to={`/lecture/${lec._id}`}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm"
                >
                  View
                </Link>
                <Link
                  to={`/lecture/${lec._id}/quiz`}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white text-sm"
                >
                  Quiz
                </Link>
                <a
                  href={`/api/lectures/${lec._id}/export-pdf`}
                  className="px-4 py-2 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg text-sm"
                >
                  PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
