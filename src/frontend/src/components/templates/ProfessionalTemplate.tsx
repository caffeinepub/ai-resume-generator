import type { GeneratedResume } from "@/types/resume";

interface Props {
  resume: GeneratedResume;
}

export function ProfessionalTemplate({ resume }: Props) {
  const Section = ({
    title,
    children,
  }: { title: string; children: React.ReactNode }) => (
    <div className="mb-6">
      <h2
        className="text-xs font-bold uppercase tracking-[0.15em] text-[#1a2744] border-l-4 border-[#1a2744] pl-3 mb-3"
        style={{ fontVariant: "small-caps" }}
      >
        {title}
      </h2>
      {children}
    </div>
  );

  const hasExp = resume.workExperience.some(
    (e) => e.jobTitle || e.company || e.description,
  );
  const hasProjects = resume.projects.some((p) => p.name || p.description);

  return (
    <div className="font-sans text-[#111827] text-sm leading-relaxed bg-white p-8 min-h-[900px]">
      <div className="text-center mb-6 pb-5 border-b-2 border-[#1a2744]">
        <h1 className="text-3xl font-bold tracking-wide text-[#1a2744] uppercase mb-2">
          {resume.name || "Your Name"}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-[#4B5563]">
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && <span>{resume.phone}</span>}
          {resume.location && <span>{resume.location}</span>}
          {resume.languages && <span>{resume.languages}</span>}
        </div>
      </div>

      {resume.summary && (
        <Section title="Professional Summary">
          <p className="text-[#374151] leading-relaxed italic">
            {resume.summary}
          </p>
        </Section>
      )}

      {resume.skills.length > 0 && (
        <Section title="Core Competencies">
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {resume.skills.map((s) => (
              <div key={s} className="flex items-center gap-2 text-[#374151]">
                <span className="text-[#1a2744] font-bold">›</span>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </Section>
      )}

      {hasExp && (
        <Section title="Professional Experience">
          <div className="space-y-5">
            {resume.workExperience
              .filter((e) => e.jobTitle || e.company || e.description)
              .map((entry) => (
                <div key={`${entry.jobTitle}-${entry.company}`}>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <p className="font-bold text-[#1a2744]">{entry.jobTitle}</p>
                    {entry.dateRange && (
                      <span className="text-xs text-[#9CA3AF]">
                        {entry.dateRange}
                      </span>
                    )}
                  </div>
                  {entry.company && (
                    <p className="text-xs text-[#6B7280] font-medium mb-1.5">
                      {entry.company}
                    </p>
                  )}
                  {entry.description && (
                    <p className="text-[#374151] whitespace-pre-line leading-relaxed">
                      {entry.description}
                    </p>
                  )}
                </div>
              ))}
          </div>
        </Section>
      )}

      {resume.education && (
        <Section title="Education">
          <p className="text-[#374151] whitespace-pre-line leading-relaxed">
            {resume.education}
          </p>
        </Section>
      )}

      {hasProjects && (
        <Section title="Projects & Achievements">
          <div className="space-y-4">
            {resume.projects
              .filter((p) => p.name || p.description)
              .map((entry) => (
                <div key={`${entry.name}-${entry.technologies}`}>
                  <p className="font-bold text-[#1a2744]">{entry.name}</p>
                  {entry.technologies && (
                    <p className="text-xs text-[#6B7280] italic mb-1">
                      {entry.technologies}
                    </p>
                  )}
                  {entry.description && (
                    <p className="text-[#374151] whitespace-pre-line leading-relaxed">
                      {entry.description}
                    </p>
                  )}
                </div>
              ))}
          </div>
        </Section>
      )}
    </div>
  );
}
