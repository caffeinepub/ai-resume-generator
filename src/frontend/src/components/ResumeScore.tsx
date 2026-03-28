import type { GeneratedResume } from "@/types/resume";
import { AlertCircle, CheckCircle2, Info, TrendingUp } from "lucide-react";

interface Props {
  resume: GeneratedResume;
}

function computeScore(resume: GeneratedResume): {
  score: number;
  tips: string[];
} {
  let score = 0;
  const tips: string[] = [];

  if (resume.summary.trim()) {
    score += 20;
  } else {
    tips.push("Add a professional summary to introduce yourself");
  }

  const hasExp = resume.workExperience.some((e) => e.description.trim());
  if (hasExp) {
    score += 20;
  } else {
    tips.push("Add descriptions to your work experience entries");
  }

  if (resume.skills.length >= 3) {
    score += 15;
  } else {
    tips.push("Include at least 3 skills to strengthen your profile");
  }

  if (resume.skills.length >= 6) {
    score += 15;
  } else if (resume.skills.length >= 3) {
    tips.push("Add more skills — aim for 6+ to stand out to recruiters");
  }

  const hasProjects = resume.projects.some((p) => p.description.trim());
  if (hasProjects) {
    score += 15;
  } else {
    tips.push("Add a projects section to showcase your hands-on work");
  }

  if (resume.education.trim()) {
    score += 15;
  } else {
    tips.push("Fill in your education details");
  }

  if (score >= 80 && tips.length === 0) {
    tips.push(
      "Your resume looks strong! Consider quantifying achievements with numbers.",
    );
  }

  return { score, tips };
}

function getScoreMeta(score: number) {
  if (score < 40)
    return {
      label: "Needs Improvement",
      color: "#EF4444",
      bg: "#FEF2F2",
      trackColor: "#FECACA",
    };
  if (score < 60)
    return {
      label: "Getting There",
      color: "#F97316",
      bg: "#FFF7ED",
      trackColor: "#FFEDD5",
    };
  if (score < 76)
    return {
      label: "Good",
      color: "#EAB308",
      bg: "#FEFCE8",
      trackColor: "#FEF9C3",
    };
  return {
    label: "Excellent",
    color: "#22C55E",
    bg: "#F0FDF4",
    trackColor: "#DCFCE7",
  };
}

export function ResumeScore({ resume }: Props) {
  const { score, tips } = computeScore(resume);
  const meta = getScoreMeta(score);

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div
      className="bg-white rounded-xl border border-[#E5EAF2] shadow-card p-6 flex flex-col sm:flex-row gap-6 items-start"
      data-ocid="score.card"
    >
      {/* Score circle */}
      <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <div className="relative w-24 h-24">
          <svg
            viewBox="0 0 96 96"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label={`Resume score: ${score} out of 100`}
          >
            <circle
              cx="48"
              cy="48"
              r={radius}
              fill="none"
              stroke={meta.trackColor}
              strokeWidth="8"
            />
            <circle
              cx="48"
              cy="48"
              r={radius}
              fill="none"
              stroke={meta.color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.6s ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold" style={{ color: meta.color }}>
              {score}
            </span>
            <span className="text-[10px] text-[#9CA3AF] font-medium">
              / 100
            </span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[#111827]">Resume Score</p>
          <span
            className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: meta.bg, color: meta.color }}
          >
            {meta.label}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px bg-[#E5EAF2] self-stretch" />

      {/* Tips */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-[#1E63D5]" />
          <h3 className="text-sm font-bold text-[#111827]">Improvement Tips</h3>
        </div>
        {tips.length === 0 ? (
          <div className="flex items-start gap-2 text-sm text-green-700">
            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-500" />
            <span>Your resume is well-structured. Great work!</span>
          </div>
        ) : (
          <ul className="space-y-2" data-ocid="score.list">
            {tips.map((tip, i) => (
              <li
                key={tip}
                className="flex items-start gap-2"
                data-ocid={`score.item.${i + 1}`}
              >
                {score >= 76 ? (
                  <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" />
                ) : (
                  <AlertCircle
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    style={{ color: meta.color }}
                  />
                )}
                <span className="text-sm text-[#374151]">{tip}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
