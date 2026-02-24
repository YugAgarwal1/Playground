import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line, AreaChart, Area, Legend, Label
} from "recharts";

const VisualizationModal = ({
  show,
  onClose,
  modalContent,
  topScorers = [],
  standings = []
}) => {

  if (!show) return null;

  /* ================= DATA ================= */

  const scorerData = topScorers.slice(0, 6).map((p, i) => ({
    name: p.player?.name?.substring(0, 10),
    goals: p.statistics?.[0]?.goals?.total || 0,
    assists: p.statistics?.[0]?.assists || 0,
    matches: p.statistics?.[0]?.games?.appearences || 0,
    gpg: (
      (p.statistics?.[0]?.goals?.total || 0) /
      (p.statistics?.[0]?.games?.appearences || 1)
    ).toFixed(2)
  }));

  const standingsData = standings.slice(0, 8).map((t) => ({
    name: t.team.name.substring(0, 10),
    points: t.points,
    wins: t.all.win,
    draws: t.all.draw,
    losses: t.all.lose,
    gd: t.goalsDiff
  }));

  const pieData = [
    { name: "Wins", value: standings.reduce((a, t) => a + t.all.win, 0) },
    { name: "Draws", value: standings.reduce((a, t) => a + t.all.draw, 0) },
    { name: "Losses", value: standings.reduce((a, t) => a + t.all.lose, 0) }
  ];

  const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

  /* ================= TOP SCORERS ================= */

  const renderScorers = () => (
    <div className="space-y-6">

      {/* Goals Bar */}
      <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
        <h4 className="text-white font-semibold mb-3 text-center">Goals</h4>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={scorerData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} />
            <YAxis tick={{ fill: "#9ca3af" }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="goals" fill="#22c55e" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Goals vs Assists Line */}
      <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
        <h4 className="text-white font-semibold mb-3 text-center">Goals vs Assists</h4>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={scorerData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} />
            <YAxis tick={{ fill: "#9ca3af" }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="goals" stroke="#22c55e" strokeWidth={3} />
            <Line type="monotone" dataKey="assists" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Goals Per Game Area */}
      <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
        <h4 className="text-white font-semibold mb-3 text-center">Goals Per Game</h4>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={scorerData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} />
            <YAxis tick={{ fill: "#9ca3af" }} />
            <Tooltip />
            <Area type="monotone" dataKey="gpg" stroke="#facc15" fill="#facc15" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );

  /* ================= STANDINGS ================= */

  const renderStandings = () => (
    <div className="space-y-6">

      {/* Points */}
      <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
        <h4 className="text-white font-semibold mb-3 text-center">Points</h4>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={standingsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} />
            <YAxis tick={{ fill: "#9ca3af" }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="points" fill="#8b5cf6" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Wins/Draw/Loss */}
      <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
        <h4 className="text-white font-semibold mb-3 text-center">W-D-L Breakdown</h4>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={standingsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} />
            <YAxis tick={{ fill: "#9ca3af" }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="wins" stackId="a" fill="#22c55e" />
            <Bar dataKey="draws" stackId="a" fill="#f59e0b" />
            <Bar dataKey="losses" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
        <h4 className="text-white font-semibold mb-3 text-center">Overall Results</h4>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={80}
              label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );

  /* ================= MODAL ================= */

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      {/* Smaller + Attractive */}
      <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[82vh] overflow-y-auto p-6">

        <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-3">
          <h2 className="text-xl font-bold text-white tracking-wide">
            {modalContent === "top-scorers" && "Top Scorers Analytics"}
            {modalContent === "standings" && "Standings Analytics"}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 text-2xl transition"
          >
            ×
          </button>
        </div>

        {modalContent === "top-scorers" && renderScorers()}
        {modalContent === "standings" && renderStandings()}

      </div>
    </div>
  );
};

export default VisualizationModal;