import skillsData from "../data/skills.json";

// Define the structure of an incoming user skill with proficiency
interface UserSkill {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

// Updated GraphNode to include resources for the frontend tooltips
interface GraphNode {
  id: string;
  status: "strong" | "missing" | "recommended";
  resources?: { name: string; url: string }[];
}

interface GraphEdge {
  source: string;
  target: string;
}

interface AnalysisResult {
  role: string;
  readinessScore: number;
  missingSkills: string[];
  recommendedNext: string[];
  strongSkills: string[];
  estimatedTime: string; 
  nodes: GraphNode[];
  edges: GraphEdge[];
  skillsMetadata: any; // Added to pass full role information if needed
}

export function analyzeSkills(
  role: string,
  userSkills: UserSkill[] 
): AnalysisResult {
  const roleData: any = (skillsData as any)[role];

  if (!roleData) {
    throw new Error("Invalid role selected");
  }

  const allSkills = Object.keys(roleData);
  // Normalize input names to lowercase for robust matching
  const possessed = new Map(userSkills.map(s => [s.name.toLowerCase().trim(), s.level]));

  const missingSkills: string[] = [];
  const recommendedNext: string[] = [];
  const strongSkills: string[] = [];
  let masteredCount = 0;
  let missingHours = 0;

  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  for (const skill of allSkills) {
    const data = roleData[skill];
    const userLevel = possessed.get(skill.toLowerCase().trim());

    // 1. Calculate weighted readiness
    // Now both Intermediate and Advanced count as "Strong" (Green)
    if (userLevel === "Advanced" || userLevel === "Intermediate") {
      strongSkills.push(skill);
      masteredCount += (userLevel === "Advanced" ? 1 : 0.7); 
    } else {
      missingSkills.push(skill);
      missingHours += data.hours;

      if (userLevel === "Beginner") {
        masteredCount += 0.3;
      }

      // 2. Identify "Recommended Next" based on dependencies
      // A skill is recommended if all its dependencies are met (Intermediate or Advanced)
      const unmetDeps = data.deps.filter((dep: string) => {
        const depLevel = possessed.get(dep.toLowerCase().trim());
        return !depLevel || depLevel === "Beginner";
      });

      if (unmetDeps.length === 0) {
        recommendedNext.push(skill);
      }
    }

    // 3. Build edges
    for (const dep of data.deps) {
      edges.push({
        source: dep,
        target: skill
      });
    }
  }

  // 4. Build node status for visualization
  for (const skill of allSkills) {
    let status: GraphNode["status"] = "missing";

    if (strongSkills.includes(skill)) {
      status = "strong";
    } else if (recommendedNext.includes(skill)) {
      status = "recommended";
    }

    // Attach resources directly to the node for frontend access
    nodes.push({
      id: skill,
      status,
      resources: roleData[skill]?.resources || [] 
    });
  }

  // 5. Final calculations
  // Readiness score now accurately reflects the weighted knowledge
  const readinessScore = Math.min(100, Math.round((masteredCount / allSkills.length) * 100));
  
  // Assuming a standard study pace of 15 hours per week
  const weeksNeeded = Math.ceil(missingHours / 15);
  const estimatedTime = weeksNeeded > 4 
    ? `${Math.ceil(weeksNeeded / 4)} Months` 
    : `${weeksNeeded || 0} Weeks`;

  return {
    role,
    readinessScore,
    missingSkills,
    recommendedNext,
    strongSkills,
    estimatedTime,
    nodes,
    edges,
    skillsMetadata: roleData // Returning full metadata for tooltips
  };
}