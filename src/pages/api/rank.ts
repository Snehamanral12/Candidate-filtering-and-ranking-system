import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed" });
  }

  const { jobDescription, filters, candidates } = req.body;

  // 1️⃣ HARD FILTERING
  const filteredCandidates = candidates.filter((c: any) => {
    if (filters.minExperience && c.experience < filters.minExperience)
      return false;

    if (filters.location && c.location !== filters.location) return false;

    if (filters.salaryMax && c.salary > filters.salaryMax) return false;

    return true;
  });

  // 2️⃣ SCORING & RANKING
  const rankedCandidates = filteredCandidates.map((c: any) => {
    const requiredMatchCount = jobDescription.requiredSkills.filter(
      (skill: string) => c.skills.includes(skill)
    ).length;

    const preferredMatchCount = jobDescription.preferredSkills.filter(
      (skill: string) => c.skills.includes(skill)
    ).length;

    const requiredScore =
      requiredMatchCount / jobDescription.requiredSkills.length;

    const preferredScore =
      jobDescription.preferredSkills.length === 0
        ? 0
        : preferredMatchCount / jobDescription.preferredSkills.length;

    const experienceScore = Math.min(
      c.experience / jobDescription.minExperience,
      1
    );

    const finalScore =
      requiredScore * 0.5 +
      preferredScore * 0.3 +
      experienceScore * 0.2;

    return {
      ...c,
      score: Number(finalScore.toFixed(2)),
      matchedSkills: jobDescription.requiredSkills.filter((s: string) =>
        c.skills.includes(s)
      ),
      missingSkills: jobDescription.requiredSkills.filter(
        (s: string) => !c.skills.includes(s)
      ),
      experienceFit:
        c.experience >= jobDescription.minExperience ? "Good" : "Low",
    };
  });

  rankedCandidates.sort((a: any, b: any) => b.score - a.score);

  return res.status(200).json(rankedCandidates);
}
