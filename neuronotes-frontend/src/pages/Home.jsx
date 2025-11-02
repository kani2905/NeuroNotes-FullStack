import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex items-center justify-between min-h-screen w-screen bg-gradient-to-r from-gray-900 via-blue-900 to-black text-white px-12">
      
      {/* Left Section - Text */}
      <div className="max-w-xl space-y-6">
        <h2 className="text-5xl font-bold leading-snug">
          Welcome to <span className="text-blue-400">NeuroNotes 🎓</span>
        </h2>

        <p className="text-xl text-gray-300">
          Your AI-powered study assistant. Login or Register to access your dashboard!
        </p>

        <div className="flex gap-6">
          <Link
            to="/login"
            className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg shadow-lg transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg shadow-lg transition"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Right Section - Illustration */}
      <div className="hidden md:block">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="AI Notes"
          className="w-[400px] drop-shadow-lg animate-bounce"
        />
      </div>
    </div>
  );
}
