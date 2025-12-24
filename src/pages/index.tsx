import { useState } from "react";
import { candidates } from "../data/candidates";

export default function Home() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const rankCandidates = async () => {
    setLoading(true);
    const res = await fetch("/api/rank", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobDescription: {
          requiredSkills: ["react", "javascript"],
          preferredSkills: ["node", "next.js"],
          minExperience: 2,
        },
        filters: {
          minExperience: 2,
          location: "bangalore",
          salaryMax: 10,
        },
        candidates,
      }),
    });

    const data = await res.json();
    setResults(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#020617] via-[#1e1b4b] to-black text-white px-6">
      
      {/* ===== HEADER SECTION ===== */}
      <section className="max-w-6xl mx-auto pt-20 pb-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6">
          Candidate Filtering & Ranking System
        </h1>

        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-14">
          Intelligent candidate shortlisting based on skills, experience and
          recruiter-defined filters
        </p>

        {/* BIG BUTTON WITH SPACE */}
        <button
          onClick={rankCandidates}
          disabled={loading}
          className="
            px-14 py-5 text-xl font-semibold rounded-2xl
            bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
            shadow-xl shadow-purple-500/30
            hover:scale-105 hover:shadow-purple-500/50
            active:scale-95
            transition-all duration-300
            disabled:opacity-60
          "
        >
          {loading ? "Ranking Candidates..." : "🚀 Rank Candidates"}
        </button>
      </section>

      {/* ===== RESULTS SECTION ===== */}
      <section className="max-w-5xl mx-auto pb-24 space-y-10">
        {results.map((c, i) => (
          <div
            key={i}
            className="
              relative p-8 rounded-3xl
              bg-white/5 backdrop-blur-xl
              border border-white/10
              shadow-lg
            "
          >
            {/* Rank Badge */}
            <div className="absolute -top-5 left-6 bg-indigo-600 px-5 py-1 rounded-full font-bold">
              #{i + 1}
            </div>

            <h2 className="text-3xl font-semibold mb-6 mt-2">
              {c.name}
            </h2>

            {/* SCORE */}
            <div className="mb-6">
              <p className="font-semibold mb-2">Score</p>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                  style={{ width: `${c.score * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-300 mt-2">
                {(c.score * 100).toFixed(0)}% Match
              </p>
            </div>

            <p className="mb-3">
              <span className="font-semibold text-indigo-300">
                Matched Skills:
              </span>{" "}
              {c.matchedSkills.length ? c.matchedSkills.join(", ") : "None"}
            </p>

            <p className="mb-3">
              <span className="font-semibold text-pink-300">
                Missing Skills:
              </span>{" "}
              {c.missingSkills.length ? c.missingSkills.join(", ") : "None"}
            </p>

            <p>
              <span className="font-semibold text-emerald-300">
                Experience Fit:
              </span>{" "}
              {c.experienceFit}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
