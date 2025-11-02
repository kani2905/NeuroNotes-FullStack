import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // TODO: Replace with real signup logic
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white px-6">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6">
        <h2 className="text-3xl font-bold text-center text-green-400">Sign Up ✨</h2>
        <form onSubmit={handleSignup} className="space-y-4">
          <input type="text" placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-green-400" />
          <input type="email" placeholder="Email"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-green-400" />
          <input type="password" placeholder="Password"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-green-400" />
          <button type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold">
            Sign Up
          </button>
        </form>
        <p className="text-center text-gray-400">
          Already have an account? <Link to="/login" className="text-green-400">Login</Link>
        </p>
      </div>
    </div>
  );
}
