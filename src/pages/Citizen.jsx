import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaTimesCircle, FaTimes } from "react-icons/fa";

export default function Citizen() {
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Citizen" };

  const [complaints, setComplaints] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [transparency, setTransparency] = useState([]);
  const [publicData, setPublicData] = useState([]);
  const [modalContent, setModalContent] = useState(null);

  useEffect(() => {
    // Dummy complaints
    setComplaints([
      { title: "Street Light Not Working", location: "Sector 21", status: "Pending", id: 1 },
      { title: "Garbage Overflow", location: "MG Road", status: "Resolved", id: 2 },
    ]);

    // Dummy schemes
    setSchemes([
      { title: "Digital Literacy Program", desc: "Learn basic computer skills", id: 1 },
      { title: "Health Insurance Scheme", desc: "Affordable health coverage for all", id: 2 },
    ]);

    // Dummy transparency data
    setTransparency([
      { title: "Monthly Budget Allocation", desc: "See how funds are spent", id: 1 },
      { title: "Water Supply Updates", desc: "Daily water distribution stats", id: 2 },
    ]);

    // Dummy public data
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(d => setPublicData(d.products.slice(0, 5)));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-teal-300 p-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 mb-10 shadow-lg text-center border border-white/30"
      >
        <h1 className="text-4xl font-bold text-green-900 mb-2">Hello {user.name} 🏛️</h1>
        <p className="text-green-800/90 text-lg">
          Your digital governance dashboard. Register complaints, explore schemes & track transparency.
        </p>
      </motion.div>

      {/* Top Features */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <FeatureCard title="📝 Complaints" desc="Register & track issues" onClick={() => setModalContent({ type: "complaints" })} />
        <FeatureCard title="📢 Govt Schemes" desc="Learn about schemes" onClick={() => setModalContent({ type: "schemes" })} />
        <FeatureCard title="📊 Transparency" desc="View public data & updates" onClick={() => setModalContent({ type: "transparency" })} />
        <FeatureCard title="🌐 Public Info" desc="Explore public reports" onClick={() => setModalContent({ type: "publicData" })} />
      </div>

      {/* Quick Preview Sections */}
      <Section title="Recent Complaints">
        {complaints.map(c => <ComplaintCard key={c.id} complaint={c} onClick={() => setModalContent({ type: "complaints", content: c })} />)}
      </Section>

      <Section title="Popular Govt Schemes">
        {schemes.map(s => <SchemeCard key={s.id} scheme={s} onClick={() => setModalContent({ type: "schemes", content: s })} />)}
      </Section>

      <Section title="Transparency Dashboard">
        {transparency.map(t => <TransparencyCard key={t.id} item={t} onClick={() => setModalContent({ type: "transparency", content: t })} />)}
      </Section>

      <Section title="Public Reports">
        {publicData.map(p => <Card key={p.id} title={p.title} desc={p.description} onClick={() => setModalContent({ type: "publicData", content: p })} />)}
      </Section>

      {/* Modal */}
      <AnimatePresence>
        {modalContent && (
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
              className="bg-white/90 backdrop-blur-md rounded-2xl p-6 w-full max-w-3xl shadow-lg relative border border-white/20"
            >
              <button className="absolute top-4 right-4 text-red-500 text-xl" onClick={() => setModalContent(null)}>
                <FaTimes />
              </button>

              {modalContent.type === "complaints" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.title}</h2>
                  <p className="mb-1">Location: {modalContent.content.location}</p>
                  <p>Status: {modalContent.content.status}</p>
                </>
              ) : modalContent.type === "schemes" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.title}</h2>
                  <p>{modalContent.content.desc}</p>
                </>
              ) : modalContent.type === "transparency" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.title}</h2>
                  <p>{modalContent.content.desc}</p>
                </>
              ) : modalContent.type === "publicData" && modalContent.content ? (
                <>
                  <h2 className="text-2xl font-bold mb-2">{modalContent.content.title}</h2>
                  <p>{modalContent.content.description}</p>
                  <p className="mt-1 font-semibold">Price: ${modalContent.content.price}</p>
                </>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------- Components ------------------- */

function FeatureCard({ title, desc, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 shadow hover:shadow-lg text-center font-semibold text-green-900 cursor-pointer border border-white/30"
    >
      <h3 className="text-lg font-bold mb-1">{title}</h3>
      <p className="text-sm text-green-800/80">{desc}</p>
    </motion.div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-green-900 mb-4">{title}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{children}</div>
    </div>
  );
}

function Card({ title, desc, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer"
    >
      <h3 className="font-semibold text-green-900 mb-1">{title}</h3>
      <p className="text-sm text-green-800/80">{desc}</p>
    </motion.div>
  );
}

function ComplaintCard({ complaint, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer flex justify-between items-center"
    >
      <div>
        <h3 className="font-semibold text-green-900">{complaint.title}</h3>
        <p className="text-sm text-green-800/80">{complaint.location}</p>
      </div>
      <span className={`px-2 py-1 rounded-full text-white font-semibold ${complaint.status === "Resolved" ? "bg-green-500" : "bg-yellow-500"}`}>
        {complaint.status}
      </span>
    </motion.div>
  );
}

function SchemeCard({ scheme, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer"
    >
      <h3 className="font-semibold text-green-900 mb-1">{scheme.title}</h3>
      <p className="text-sm text-green-800/80">{scheme.desc}</p>
    </motion.div>
  );
}

function TransparencyCard({ item, onClick }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} onClick={onClick}
      className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow cursor-pointer"
    >
      <h3 className="font-semibold text-green-900 mb-1">{item.title}</h3>
      <p className="text-sm text-green-800/80">{item.desc}</p>
    </motion.div>
  );
}
