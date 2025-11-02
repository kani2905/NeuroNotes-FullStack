import { Link } from "react-router-dom";
import { Upload, BookOpen } from "lucide-react";

export default function Dashboard({ isNewUser = true, userName = "User" }) {
  return (
    <div className="h-screen w-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-bold text-blue-600">NeuroNotes</h1>
          <nav className="hidden md:flex gap-5 text-gray-700 font-medium">
            <Link to="/dashboard" className="hover:text-blue-500">
              Dashboard
            </Link>
            <Link to="/upload" className="hover:text-blue-500">
              Upload
            </Link>
            <Link to="/notes" className="hover:text-blue-500">
              Notes
            </Link>
            <Link to="/translate" className="hover:text-blue-500">
              Translate
            </Link>
            <Link to="/chat" className="hover:text-blue-500">
              Chat
            </Link>
            <Link to="/quiz" className="hover:text-blue-500">
              Quiz
            </Link>
            <Link to="/flashcards" className="hover:text-blue-500">
              Flashcards
            </Link>
            <Link to="/analytics" className="hover:text-blue-500">
              Analytics
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/upload"
            className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg shadow-lg transition"
          >
            <Upload size={18} /> Upload Lecture
          </Link>
          <img
           src="https://i.pravatar.cc/40"
            alt="User avatar"
            className="w-10 h-10 rounded-full border"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-8 py-12">
        {isNewUser ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-4xl font-bold text-gray-800">
              Welcome to <span className="text-blue-600">NeuroNotes</span>
            </h2>
            <p className="text-gray-600 mt-4 text-lg">
              Start by uploading your first lecture and let AI create notes, quizzes, and flashcards for you.
            </p>

            <Link
              to="/upload"
              className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg shadow-lg transition"
            >
              <Upload className="inline-block mr-2" size={20} />
              Upload Your First Lecture
            </Link>

            <div className="mt-12">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Welcome Illustration"
                className="w-80 opacity-90"
              />
            </div>
          </div>
        ) : (
          <>
            {/* Normal returning user dashboard content (stats, lectures, etc.) */}
            <h2 className="text-3xl font-bold mb-2">
              Welcome back, {userName}!
            </h2>
            <p className="text-gray-600 mb-8">
              Ready to continue your learning journey?
            </p>
            {/* ... existing cards + recent lectures section ... */}
          </>
        )}
      </main>
    </div>
  );
}
