import type { GeneratedResume } from "@/types/resume";

interface Props {
  resume: GeneratedResume;
}

export function SimpleTemplate({ resume }: Props) {
  const Section = ({
    title,
    children,
  }: { title: string; children: React.ReactNode }) => (
    <div className="mb-5">
      <h2 className="text-xs font-bold uppercase tracking-widest text-[#111827] border-b border-[#111827] pb-1 mb-3">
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
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-[#111827] mb-2">
          {resume.name || "Your Name"}
        </h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#4B5563]">
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && <span>{resume.phone}</span>}
          {resume.location && <span>{resume.location}</span>}
          {resume.languages && <span>Languages: {resume.languages}</span>}
        </div>
      </div>

      {resume.summary && (
        <Section title="Summary">
          <p className="text-[#374151] leading-relaxed">{resume.summary}</p>
        </Section>
      )}

      {resume.skills.length > 0 && (
        <Section title="Skills">
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((s) => (
              <span
                key={s}
                className="bg-[#F3F4F6] text-[#374151] px-2.5 py-0.5 rounded text-xs font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}

      {hasExp && (
        <Section title="Experience">
          <div className="space-y-4">
            {resume.workExperience
              .filter((e) => e.jobTitle || e.company || e.description)
              .map((entry) => (
                <div key={`${entry.jobTitle}-${entry.company}`}>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <p className="font-bold text-[#111827]">{entry.jobTitle}</p>
                    {entry.dateRange && (
                      <span className="text-xs text-[#9CA3AF]">
                        {entry.dateRange}
                      </span>
                    )}
                  </div>
                  {entry.company && (
                    <p className="text-xs text-[#6B7280] font-medium mb-1">
                      {entry.company}
                    </p>
                  )}
                  {entry.description && (
                    <p className="text-[#374151] whitespace-pre-line leading-relaxed text-sm">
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
        <Section title="Projects">
          <div className="space-y-4">
            {resume.projects
              .filter((p) => p.name || p.description)
              .map((entry) => (
                <div key={`${entry.name}-${entry.technologies}`}>
                  <p className="font-bold text-[#111827]">{entry.name}</p>
                  {entry.technologies && (
                    <p className="text-xs text-[#6B7280] italic mb-1">
                      {entry.technologies}
                    </p>
                  )}
                  {entry.description && (
                    <p className="text-[#374151] whitespace-pre-line leading-relaxed text-sm">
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
