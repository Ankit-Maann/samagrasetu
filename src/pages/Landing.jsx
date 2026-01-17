import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <h1 className="text-5xl font-bold mb-4">SamagraSetu</h1>
      <p className="mb-8 text-lg text-center max-w-xl">
        One digital platform for Education, Governance & Society
      </p>

      <button
        onClick={() => navigate("/login")}
        className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold"
      >
        Get Started
      </button>
    </div>
  );
}
