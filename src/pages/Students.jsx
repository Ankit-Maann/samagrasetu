import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaTimesCircle, FaTimes, FaMedal } from "react-icons/fa";

export default function Students() {
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Student" };

  // Local dummy data
  const [points, setPoints] = useState(150);
  const [level, setLevel] = useState(3);
  const [badges, setBadges] = useState(["Math Whiz", "Science Explorer", "Coding Beginner"]);

  const [progress, setProgress] = useState([]);
  const [skills, setSkills] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [results, setResults] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [learningContent, setLearningContent] = useState([]);

  const [modalContent, setModalContent] = useState(null);

  useEffect(() => {
    // Progress
    setProgress([
      { subject: "Mathematics", value: 80, details: "Algebra & Geometry focus." },
      { subject: "Science", value: 65, details: "Physics needs improvement." },
      { subject: "English", value: 90, details: "Excellent comprehension." },
      { subject: "History", value: 70, details: "Timeline knowledge improvement." },
    ]);

    // Skills
    setSkills([
      { skill: "Problem Solving", recommended: "Advanced", details: "Practice logical puzzles & coding." },
      { skill: "Public Speaking", recommended: "Intermediate", details: "Join debates & presentations." },
      { skill: "Coding", recommended: "Beginner", details: "Start JS basics & small projects." },
    ]);

    // Feedback
    setFeedbacks([
      { teacher: "Mrs. Sharma", feedback: "Excellent in Mathematics", details: "Active in class, homework done." },
      { teacher: "Mr. Verma", feedback: "Needs improvement in Science", details: "Focus on lab experiments." },
    ]);

    // Notifications
    setNotifications([
      { title: "Parent-Teacher Meeting", desc: "Scheduled on 20 Jan", details: "Room 101 at 10 AM", read: false },
      { title: "New Assignment", desc: "Science Homework", details: "Complete exercises 1-10", read: false },
    ]);

    // Attendance
    setAttendance([
      { month: "January", percentage: 95 },
      { month: "February", percentage: 88 },
      { month: "March", percentage: 92 },
    ]);

    // Results
    setResults([
      { exam: "Midterm", score: 85, grade: "A" },
      { exam: "Quarterly", score: 78, grade: "B+" },
    ]);

    // Assignments
    setAssignments([
      { title: "Math Worksheet", due: "22 Jan", status: "Completed", details: "Algebra and Geometry exercises." },
      { title: "Science Lab Report", due: "25 Jan", status: "Pending", details: "Experiment on Newton's Laws." },
    ]);

    // Learning Content
    setLearningContent([
      { title: "Algebra Basics", desc: "Introduction to Algebraic Expressions", details: "Variables, Equations, Simplification" },
      { title: "Newton's Laws", desc: "Understanding motion & forces", details: "Inertia, Acceleration, Action-Reaction" },
      { title: "Essay Writing", desc: "Improve writing skills", details: "Structure, Grammar, Clarity" },
    ]);
  }, []);

  const markRead = (index) => {
    notifications[index].read = true;
    setModalContent(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-6">
      {/* Hero Section */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/30 backdrop-blur-md rounded-3xl p-8 mb-8 shadow-lg text-center">
        <h1 className="text-4xl font-bold text-indigo-900 mb-2">Welcome {user.name} 🎓</h1>
        <p className="text-indigo-800/90 text-lg mb-4">Track progress, skills, attendance & connect with teachers</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <motion.div whileHover={{ scale: 1.05 }} className="inline-block bg-indigo-500 text-white font-semibold px-6 py-2 rounded-full shadow-lg cursor-pointer">🌟 Points: {points}</motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="inline-block bg-green-500 text-white font-semibold px-6 py-2 rounded-full shadow-lg cursor-pointer">🏅 Level: {level}</motion.div>
          {badges.map((b, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="inline-block bg-yellow-400 text-white font-semibold px-4 py-2 rounded-full shadow-md flex items-center gap-2">
              <FaMedal /> {b}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Top Feature Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <ClickableFeature title="📊 Progress Dashboard" desc="See detailed progress" onClick={() => setModalContent({ type: "progress" })} />
        <ClickableFeature title="🎯 Skill & Career" desc="Recommended skills & careers" onClick={() => setModalContent({ type: "skills" })} />
        <ClickableFeature title="🧑‍🏫 Teacher Feedback" desc="View teacher comments" onClick={() => setModalContent({ type: "feedback" })} />
        <ClickableFeature title="📱 Notifications" desc="Parent & school messages" onClick={() => setModalContent({ type: "notifications" })} />
        <ClickableFeature title="📅 Attendance" desc="Monthly attendance" onClick={() => setModalContent({ type: "attendance" })} />
        <ClickableFeature title="📈 Results" desc="Exam results" onClick={() => setModalContent({ type: "results" })} />
        <ClickableFeature title="📝 Assignments" desc="Check tasks & deadlines" onClick={() => setModalContent({ type: "assignments" })} />
        <ClickableFeature title="📚 Learning Content" desc="Study resources" onClick={() => setModalContent({ type: "learning" })} />
      </div>

      {/* Sections Preview */}
      <Section title="Your Progress">
        {progress.map((p, i) => <ProgressCard key={i} subject={p.subject} value={p.value} onClick={() => setModalContent({ type: "progress", content: p })} />)}
      </Section>

      <Section title="Skill Recommendations">
        {skills.map((s, i) => <SkillCard key={i} skill={s.skill} recommended={s.recommended} onClick={() => setModalContent({ type: "skills", content: s })} />)}
      </Section>

      <Section title="Teacher Feedback">
        {feedbacks.map((f, i) => <FeedbackCard key={i} teacher={f.teacher} feedback={f.feedback} onClick={() => setModalContent({ type: "feedback", content: f })} />)}
      </Section>

      <Section title="Parent Notifications">
        {notifications.map((n, i) => <NotificationCard key={i} title={n.title} desc={n.desc} read={n.read} onClick={() => setModalContent({ type: "notifications", content: n, index: i })} />)}
      </Section>

      <Section title="Learning Content">
        {learningContent.map((l, i) => <Card key={i} title={l.title} desc={l.desc} onClick={() => setModalContent({ type: "learning", content: l })} />)}
      </Section>

      {/* Modal */}
      <AnimatePresence>
        {modalContent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="bg-white/90 backdrop-blur-md rounded-2xl p-6 w-full max-w-3xl shadow-lg relative">
              <button className="absolute top-4 right-4 text-red-500 text-xl" onClick={() => setModalContent(null)}><FaTimes /></button>

              {modalContent.type === "progress" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.subject}</h2>
                  <p>{modalContent.content.details}</p>
                </>
              ) : modalContent.type === "skills" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.skill}</h2>
                  <p>{modalContent.content.details}</p>
                </>
              ) : modalContent.type === "feedback" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.teacher}</h2>
                  <p>{modalContent.content.details}</p>
                </>
              ) : modalContent.type === "notifications" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.title}</h2>
                  <p>{modalContent.content.details}</p>
                  <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded" onClick={() => { markRead(modalContent.index); setModalContent(null); }}>Mark as Read</button>
                </>
              ) : modalContent.type === "attendance" ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">Attendance Overview</h2>
                  {attendance.map((a, i) => (
                    <div key={i} className="mb-2">
                      <h3 className="font-semibold text-indigo-900">{a.month}</h3>
                      <div className="w-full bg-white/20 rounded-full h-4">
                        <div className="bg-green-500 h-4 rounded-full transition-all duration-500" style={{ width: `${a.percentage}%` }}></div>
                      </div>
                      <p className="text-sm text-indigo-800/80 mt-1">{a.percentage}% attended</p>
                    </div>
                  ))}
                </>
              ) : modalContent.type === "results" ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">Exam Results</h2>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr>
                        <th className="border-b px-2 py-1">Exam</th>
                        <th className="border-b px-2 py-1">Score</th>
                        <th className="border-b px-2 py-1">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r, i) => (
                        <tr key={i} className="hover:bg-white/20 cursor-pointer">
                          <td className="px-2 py-1">{r.exam}</td>
                          <td className="px-2 py-1">{r.score}</td>
                          <td className="px-2 py-1">{r.grade}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              ) : modalContent.type === "assignments" ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">Assignments</h2>
                  {assignments.map((a, i) => (
                    <div key={i} className="mb-2 p-3 border rounded-xl bg-white/30 backdrop-blur-md cursor-pointer hover:shadow-lg" onClick={() => alert(a.details)}>
                      <h3 className="font-semibold">{a.title} ({a.status})</h3>
                      <p className="text-sm">{a.due}</p>
                    </div>
                  ))}
                </>
              ) : modalContent.type === "learning" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.title}</h2>
                  <p>{modalContent.content.details}</p>
                </>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------- Reusable Components ------------------- */

function ClickableFeature({ title, desc, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onClick} className="bg-white/30 backdrop-blur-md rounded-2xl p-4 shadow hover:shadow-lg text-center font-semibold text-indigo-900 cursor-pointer">
      <h3 className="text-lg font-bold mb-1">{title}</h3>
      <p className="text-sm text-indigo-800/80">{desc}</p>
    </motion.div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-indigo-900 mb-4">{title}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{children}</div>
    </div>
  );
}

function Card({ title, desc, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick} className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow cursor-pointer">
      <h3 className="font-semibold text-indigo-900 mb-1">{title}</h3>
      <p className="text-sm text-indigo-800/80">{desc}</p>
    </motion.div>
  );
}

function ProgressCard({ subject, value, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick} className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow cursor-pointer">
      <h3 className="font-semibold text-indigo-900 mb-2">{subject}</h3>
      <div className="w-full bg-white/20 rounded-full h-4">
        <div className="bg-indigo-500 h-4 rounded-full transition-all duration-500" style={{ width: `${value}%` }}></div>
      </div>
      <p className="text-sm text-indigo-800/80 mt-1">{value}% completed</p>
    </motion.div>
  );
}

function SkillCard({ skill, recommended, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick} className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow cursor-pointer">
      <h3 className="font-semibold text-indigo-900 mb-1">{skill}</h3>
      <p className="text-sm text-indigo-800/80">Recommended Level: <span className="font-bold">{recommended}</span></p>
    </motion.div>
  );
}

function FeedbackCard({ teacher, feedback, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick} className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow cursor-pointer">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-indigo-900">{teacher}</h3>
        <FaCheckCircle className="text-green-500" />
      </div>
      <p className="text-sm text-indigo-800/80">{feedback}</p>
    </motion.div>
  );
}

function NotificationCard({ title, desc, read, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick} className={`bg-white/30 backdrop-blur-md border rounded-xl p-4 shadow cursor-pointer flex justify-between items-center ${read ? "border-green-400" : "border-yellow-400"}`}>
      <div>
        <h3 className="font-semibold text-indigo-900">{title}</h3>
        <p className="text-sm text-indigo-800/80">{desc}</p>
      </div>
      {read ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-yellow-500" />}
    </motion.div>
  );
}
