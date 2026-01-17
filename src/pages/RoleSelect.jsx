import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-6">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-10 text-center">
        What's describe you best?
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        <RoleCard
          title="Student 🎓"
          desc="I want to learn, track my progress and grow"
          onClick={() => navigate("/student", { replace: true })}
          color="from-indigo-400 to-purple-500"
        />
        <RoleCard
          title="Citizen 🏛️"
          desc="I want to report issues and know govt schemes"
          onClick={() => navigate("/citizen", { replace: true })}
          color="from-green-400 to-teal-500"
        />
        <RoleCard
          title="Society 🌍"
          desc="I want to contribute to community, report local issues and connect with NGOs"
          onClick={() => navigate("/society", { replace: true })}
          color="from-yellow-400 to-orange-500"
        />
      </div>
    </div>
  );
}

// Role Card with glassmorphism + animation
function RoleCard({ title, desc, onClick, color }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`cursor-pointer rounded-3xl p-8 bg-white/20 backdrop-blur-md border border-white/30 shadow-lg flex flex-col items-start justify-center hover:shadow-2xl transition`}
      style={{
        background: `linear-gradient(to bottom right, rgba(255,255,255,0.15), rgba(255,255,255,0.05))`,
      }}
    >
      <div
        className={`w-full h-2 rounded-full mb-4 bg-gradient-to-r ${color}`}
      ></div>
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      <p className="text-white/80 text-sm">{desc}</p>
    </motion.div>
  );
}
