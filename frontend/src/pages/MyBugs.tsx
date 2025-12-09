import { useEffect, useState } from "react";
import axios from "axios";
import BugCard from "../components/BugCard";
import { Bug } from "../types/Bug";
import { jwtDecode } from "jwt-decode";
import { Pie } from "react-chartjs-2"; // 👈 use Pie instead of Bar

type TokenPayload = {
  userId: string;
  iat: number;
  exp: number;
};

export default function MyBugs() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("All");
  const [view, setView] = useState("All");

  const token = localStorage.getItem("token");
  let userId = "";

  if (token) {
    const decoded = jwtDecode<TokenPayload>(token);
    userId = decoded.userId;
  }

  // Fetch bugs
  useEffect(() => {
    fetchMyBugs();
  }, [status, view]);

  const fetchMyBugs = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/bugs/my-bugs?status=${status}&view=${view}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBugs(res.data || []);
    } catch (error) {
      console.error("Failed to fetch my bugs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Separate bugs into reported vs assigned
  const reportedBugs = bugs.filter((b) => b.reportedBy?._id === userId);
  const assignedBugs = bugs.filter((b) => b.assignedTo?._id === userId);

  // Count by status helper
  const countByStatus = (bugs: Bug[]) => ({
    Open: bugs.filter((b) => b.status === "Open").length,
    "In Progress": bugs.filter((b) => b.status === "In Progress").length,
    Fixed: bugs.filter((b) => b.status === "Fixed").length,
    Closed: bugs.filter((b) => b.status === "Closed").length,
  });

  const reportedStatusCounts = countByStatus(reportedBugs);
  const assignedStatusCounts = countByStatus(assignedBugs);

  const makePieData = (title: string, counts: Record<string, number>) => ({
    labels: Object.keys(counts),
    datasets: [
      {
        label: title,
        data: Object.values(counts),
        backgroundColor: ["#F59E0B", "#6B7280", "#EF4444", "#10B981"], // yellow, gray, red, green
        borderWidth: 1,
      },
    ],
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Bugs</h1>

        {/* Two pie charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Reported Bugs */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Reported Bugs</h2>
            <div className="h-64">
              <Pie data={makePieData("Reported Bugs", reportedStatusCounts)} options={chartOptions} />
            </div>
          </div>

          {/* Assigned Bugs */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Assigned Bugs</h2>
            <div className="h-64">
              <Pie data={makePieData("Assigned Bugs", assignedStatusCounts)} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          {["All", "Assigned", "Reported"].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-full border transition ${view === v
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300"
                }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          {["All", "Open", "In Progress", "Fixed", "Closed"].map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-4 py-2 rounded-full border transition ${status === s
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300"
                }`}
            >
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : bugs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bugs.map((bug) => (
              <BugCard key={bug._id} bug={bug} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No bugs found.</p>
        )}
      </div>
    </div>
  );
}
