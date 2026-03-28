import type { FormData, GeneratedResume } from "../types/resume";

export function generateResume(formData: FormData): GeneratedResume {
  const skillsList = formData.skills
    .split(/[,\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const topSkills =
    skillsList.slice(0, 4).join(", ") || "diverse technical skills";

  const validExperience = formData.workExperience.filter(
    (e) => e.jobTitle.trim() || e.company.trim(),
  );
  const mostRecentJob = validExperience[0];
  const totalRoles = validExperience.length;

  const validProjects = formData.projects.filter(
    (p) => p.name.trim() || p.description.trim(),
  );

  let summary = "";

  if (mostRecentJob) {
    const roleTitle = mostRecentJob.jobTitle || "professional";
    const companyName = mostRecentJob.company
      ? ` at ${mostRecentJob.company}`
      : "";
    const expPhrase =
      totalRoles > 1 ? `across ${totalRoles} roles` : companyName;

    // Sentence 1: Identity + skills
    const s1 = `Results-driven ${roleTitle}${expPhrase ? ` ${expPhrase}` : ""} with expertise in ${topSkills}${
      formData.languages ? ` and proficiency in ${formData.languages}` : ""
    }.`;

    // Sentence 2: Key achievements from descriptions
    const descriptionSnippets = validExperience
      .map((e) => e.description.trim())
      .filter(Boolean);
    const s2 =
      descriptionSnippets.length > 0
        ? `Demonstrated track record of ${descriptionSnippets[0]
            .split(/[.!\n]/)[0]
            .toLowerCase()
            .trim()}.`
        : "Proven ability to deliver high-impact solutions in fast-paced environments, collaborating across cross-functional teams to achieve measurable outcomes.";

    // Sentence 3: Projects / technical breadth
    const projectCountPhrase =
      validProjects.length > 1
        ? `${validProjects.length} notable projects`
        : "a notable project";
    const techPhrase =
      validProjects.length > 0 && validProjects[0].technologies
        ? ` leveraging ${validProjects[0].technologies}`
        : "";
    const s3 =
      validProjects.length > 0
        ? `Has led ${projectCountPhrase}${techPhrase}, showcasing strong technical breadth and problem-solving abilities.`
        : skillsList.length > 4
          ? `Brings a broad technical skill set spanning ${skillsList.slice(0, 5).join(", ")}, enabling versatile contributions across the full development lifecycle.`
          : "Known for translating complex requirements into robust, maintainable solutions.";

    // Sentence 4: Aspiration
    const s4 =
      "Committed to continuous learning and passionate about building innovative products that create real-world impact.";

    summary = `${s1} ${s2} ${s3} ${s4}`;
  } else {
    // Fallback: skills + education
    const eduHint = formData.education
      ? ` with academic grounding in ${formData.education.split("\n")[0].substring(0, 60)}`
      : "";
    const s1 = `Motivated and detail-oriented professional${eduHint}, equipped with strong capabilities in ${topSkills}.`;
    const projectName =
      validProjects.length === 1
        ? `a project titled "${validProjects[0].name}"`
        : "multiple projects";
    const projectTech =
      validProjects.length > 0 && validProjects[0].technologies
        ? ` using ${validProjects[0].technologies}`
        : "";
    const s2 =
      validProjects.length > 0
        ? `Has independently built ${projectName}${projectTech}, demonstrating initiative and technical aptitude.`
        : "Demonstrated initiative through personal projects and continued self-development in modern technologies.";
    const s3 =
      "Eager to bring analytical thinking, creativity, and a collaborative mindset to a forward-thinking organization.";
    summary = `${s1} ${s2} ${s3}`;
  }

  return {
    summary,
    skills: skillsList,
    workExperience: formData.workExperience,
    projects: formData.projects,
    education: formData.education,
    name: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    location: formData.location,
    languages: formData.languages,
  };
}
