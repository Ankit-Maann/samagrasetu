import { useEffect, useState } from "react";
import { fetchDataByRole } from "../services/api";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const role = localStorage.getItem("role");
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchDataByRole(role).then(setData);
  }, [role]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-3xl font-bold mb-2">Welcome {user.name} 👋</h2>
      <p className="text-gray-600 mb-8">Role: {role}</p>

      <div className="grid md:grid-cols-3 gap-6">
        {data.slice(0, 6).map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold mb-2">
              {item.title || item.firstName}
            </h4>
            <p className="text-sm text-gray-500">
              {item.body || item.email || item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
