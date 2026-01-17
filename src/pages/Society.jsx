import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCheckCircle, FaHandsHelping } from "react-icons/fa";

export default function Society() {
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Citizen" };

  const [volunteers, setVolunteers] = useState([]);
  const [issues, setIssues] = useState([]);
  const [points, setPoints] = useState(50); // Social contribution points
  const [polls, setPolls] = useState([]);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    // Dummy volunteers / NGOs
    setVolunteers([
      { name: "Helping Hands NGO", role: "Environmental", id: 1 },
      { name: "Youth Connect", role: "Education & Skills", id: 2 },
      { name: "Clean City Initiative", role: "Sanitation", id: 3 },
    ]);

    // Dummy local issues
    setIssues([
      { title: "Garbage Overflow", location: "MG Road", status: "Pending", id: 1 },
      { title: "Street Light Out", location: "Sector 12", status: "Resolved", id: 2 },
    ]);

    // Dummy community polls
    setPolls([
      { question: "Should we plant trees in local park?", votes: { yes: 12, no: 3 }, id: 1 },
      { question: "Increase community clean-up days?", votes: { yes: 20, no: 5 }, id: 2 },
    ]);
  }, []);

  const votePoll = (id, option) => {
    setPolls(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, votes: { ...p.votes, [option]: p.votes[option] + 1 } }
          : p
      )
    );
    setPoints(prev => prev + 5); // Increase points for participation
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200 p-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 mb-10 shadow-lg text-center border border-white/30"
      >
        <h1 className="text-4xl font-bold text-yellow-900 mb-2">Welcome {user.name} 🌍</h1>
        <p className="text-yellow-800/90 text-lg">
          Connect with NGOs, report local issues & earn contribution points!
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-block bg-yellow-500 text-white font-semibold px-6 py-2 rounded-full shadow-lg cursor-pointer mt-4"
        >
          🏆 Points: {points}
        </motion.div>
      </motion.div>

      {/* Volunteer–NGO Matching */}
      <Section title="Volunteer – NGO Matching">
        {volunteers.map(v => (
          <VolunteerCard key={v.id} volunteer={v} onClick={() => alert(`Connect with ${v.name}`)} />
        ))}
      </Section>

      {/* Local Issue Reporting */}
      <Section title="Local Issues Reporting">
        {issues.map(i => (
          <IssueCard key={i.id} issue={i} onClick={() => setModal({ type: "issue", content: i })} />
        ))}

        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => alert("Open form to report new issue")}
          className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow flex items-center justify-center cursor-pointer font-semibold text-yellow-900 mt-2"
        >
          + Report New Issue 📍
        </motion.div>
      </Section>

      {/* Community Polls */}
      <Section title="Community Polls & Discussions">
        {polls.map(p => (
          <PollCard key={p.id} poll={p} vote={votePoll} />
        ))}
      </Section>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-6 w-full max-w-2xl shadow-lg relative border border-white/20"
            >
              <button className="absolute top-4 right-4 text-red-500 text-xl" onClick={() => setModal(null)}>
                <FaTimes />
              </button>
              {modal.type === "issue" && modal.content && (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modal.content.title}</h2>
                  <p>Location: {modal.content.location}</p>
                  <p>Status: {modal.content.status}</p>
                  <button
                    onClick={() => alert("Track issue status")}
                    className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded"
                  >
                    Track Status ⏱️
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Components ---------------- */

function Section({ title, children }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-yellow-900 mb-4">{title}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{children}</div>
    </div>
  );
}

function VolunteerCard({ volunteer, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} onClick={onClick}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer flex flex-col items-start"
    >
      <h3 className="font-bold text-yellow-900 mb-1">{volunteer.name}</h3>
      <p className="text-yellow-800/80 text-sm">{volunteer.role}</p>
      <motion.div whileHover={{ scale: 1.1 }} className="mt-2 px-2 py-1 bg-yellow-500 text-white rounded-full text-xs flex items-center gap-1">
        <FaHandsHelping /> Connect
      </motion.div>
    </motion.div>
  );
}

function IssueCard({ issue, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer flex justify-between items-center"
    >
      <div>
        <h3 className="font-semibold text-yellow-900">{issue.title}</h3>
        <p className="text-sm text-yellow-800/80">{issue.location}</p>
      </div>
      <span className={`px-2 py-1 rounded-full text-white font-semibold ${issue.status === "Resolved" ? "bg-green-500" : "bg-red-500"}`}>
        {issue.status}
      </span>
    </motion.div>
  );
}

function PollCard({ poll, vote }) {
  const totalVotes = poll.votes.yes + poll.votes.no;
  const yesPercent = Math.round((poll.votes.yes / totalVotes) * 100) || 0;
  const noPercent = 100 - yesPercent;

  return (
    <motion.div whileHover={{ scale: 1.03 }}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer"
    >
      <h3 className="font-semibold text-yellow-900 mb-2">{poll.question}</h3>
      <div className="flex gap-4">
        <button
          onClick={() => vote(poll.id, "yes")}
          className="bg-green-500 text-white px-3 py-1 rounded-full font-semibold"
        >
          Yes ({poll.votes.yes})
        </button>
        <button
          onClick={() => vote(poll.id, "no")}
          className="bg-red-500 text-white px-3 py-1 rounded-full font-semibold"
        >
          No ({poll.votes.no})
        </button>
      </div>
      <p className="text-yellow-800/80 text-sm mt-2">
        Yes: {yesPercent}%, No: {noPercent}%
      </p>
    </motion.div>
  );
}
