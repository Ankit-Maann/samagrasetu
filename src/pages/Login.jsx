import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]); // Temporary user DB
  const [isLogin, setIsLogin] = useState(true); // Toggle login/signup
  const [error, setError] = useState("");

  // Load temporary users from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(stored);
  }, []);

  const handleLogin = () => {
    setError("");
    if (!name.trim()) return setError("Please enter your name");

    if (isLogin) {
      const userExists = users.find((u) => u.name.toLowerCase() === name.toLowerCase());
      if (!userExists) return setError("User not found! Please sign up");
      localStorage.setItem("user", JSON.stringify(userExists));
      navigate("/role", { replace: true });
    } else {
      const userExists = users.find((u) => u.name.toLowerCase() === name.toLowerCase());
      if (userExists) return setError("User already exists! Please login");

      const newUser = { name, id: Date.now() }; // unique temporary user
      const updatedUsers = [...users, newUser];
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      localStorage.setItem("user", JSON.stringify(newUser));
      navigate("/role", { replace: true });
    }
  };

  // Simulate Google Login (Demo)
  const handleGoogleLogin = () => {
    const googleUser = { name: "Google User", id: "google_" + Date.now() };
    localStorage.setItem("user", JSON.stringify(googleUser));
    navigate("/role", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-96 bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/30"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center font-semibold">{error}</p>
        )}

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full p-3 rounded-xl mb-4 bg-white/50 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:scale-105 transition"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>

        {/* Toggle login/signup */}
        <p className="text-white/80 text-sm mt-4 text-center">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setName("");
            }}
            className="underline cursor-pointer hover:text-yellow-300 font-semibold"
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>

        <div className="flex items-center my-6">
          <hr className="flex-1 border-white/30" />
          <span className="mx-3 text-white/70 font-semibold">OR</span>
          <hr className="flex-1 border-white/30" />
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center w-full py-3 bg-white rounded-xl shadow hover:scale-105 transition"
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSkQE_iP7yh7n3RtinHsHy_gaVy_oh5NkbTVEomBtIVg&s=10"
            alt="Google"
            className="w-6 h-6 mr-2"
          />
          Continue with Google
        </button>
      </motion.div>
    </div>
  );
}
