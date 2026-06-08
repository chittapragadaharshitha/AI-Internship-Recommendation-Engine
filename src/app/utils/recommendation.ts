import { Internship } from "../data/internships";

export interface CandidateProfile {
  education: string;
  skills: string[];
  sectorInterest: string;
  location: string;
}

/**
 * Calculate match score between candidate profile and internship
 */
function calculateMatchScore(
  candidate: CandidateProfile,
  internship: Internship
): number {
  let score = 0;

  // Education match (30 points)
  if (internship.education.includes("Any Degree")) {
    score += 20;
  } else if (
    internship.education.some((edu) =>
      candidate.education.toLowerCase().includes(edu.toLowerCase()) ||
      edu.toLowerCase().includes(candidate.education.toLowerCase())
    )
  ) {
    score += 30;
  }

  // Skills match (40 points)
  const matchingSkills = candidate.skills.filter((skill) =>
    internship.skills.some((internshipSkill) =>
      internshipSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(internshipSkill.toLowerCase())
    )
  );
  score += Math.min(matchingSkills.length * 13, 40);

  // Sector interest match (20 points)
  if (
    internship.sector.toLowerCase().includes(candidate.sectorInterest.toLowerCase()) ||
    candidate.sectorInterest.toLowerCase().includes(internship.sector.toLowerCase())
  ) {
    score += 20;
  }

  // Location match (10 points)
  if (candidate.location === "Any Location") {
    score += 5;
  } else if (
    internship.state.toLowerCase() === candidate.location.toLowerCase() ||
    internship.location.toLowerCase().includes(candidate.location.toLowerCase())
  ) {
    score += 10;
  }

  return score;
}

/**
 * Get top 5 internship recommendations for a candidate
 */
export function getRecommendations(
  candidate: CandidateProfile,
  allInternships: Internship[]
): Internship[] {
  // Calculate scores for all internships
  const scoredInternships = allInternships.map((internship) => ({
    internship,
    score: calculateMatchScore(candidate, internship),
  }));

  // Sort by score (descending) and return top 5
  const topMatches = scoredInternships
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((item) => item.internship);

  return topMatches;
}

/**
 * Get unique sectors from all internships
 */
export function getUniqueSectors(internships: Internship[]): string[] {
  const sectors = internships.map((i) => i.sector);
  return [...new Set(sectors)].sort();
}

/**
 * Get unique states from all internships
 */
export function getUniqueStates(internships: Internship[]): string[] {
  const states = internships.map((i) => i.state);
  return [...new Set(states)].sort();
}
