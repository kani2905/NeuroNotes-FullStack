import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Replace with real authentication check
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white px-6">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6">
        <h2 className="text-3xl font-bold text-center text-blue-400">Login 🔐</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Email"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-blue-400" />
          <input type="password" placeholder="Password"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-blue-400" />
          <button type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">
            Login
          </button>
        </form>
        <p className="text-center text-gray-400">
          Don’t have an account? <Link to="/signup" className="text-blue-400">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
