import type { GeneratedResume } from "@/types/resume";

interface Props {
  resume: GeneratedResume;
}

export function ModernTemplate({ resume }: Props) {
  const firstJobTitle = resume.workExperience.find((e) =>
    e.jobTitle.trim(),
  )?.jobTitle;

  return (
    <div className="font-sans text-sm leading-relaxed bg-white flex min-h-[900px]">
      {/* Sidebar */}
      <div
        className="w-[33%] flex-shrink-0 text-white p-8 flex flex-col gap-7"
        style={{
          background: "linear-gradient(160deg, #1a56c4 0%, #1E63D5 100%)",
        }}
      >
        <div>
          <h1 className="text-2xl font-bold mb-1 leading-tight">
            {resume.name || "Your Name"}
          </h1>
          {firstJobTitle && (
            <p className="text-[13px] text-blue-200 font-medium mb-3">
              {firstJobTitle}
            </p>
          )}
          <div
            className="border-t mt-3 pt-3 space-y-1.5 text-xs text-blue-100"
            style={{ borderColor: "rgba(255,255,255,0.2)" }}
          >
            {resume.email && (
              <div className="flex items-start gap-1.5">
                <span className="opacity-60 mt-0.5">✉</span>
                <span className="break-all">{resume.email}</span>
              </div>
            )}
            {resume.phone && (
              <div className="flex items-start gap-1.5">
                <span className="opacity-60">✆</span>
                <span>{resume.phone}</span>
              </div>
            )}
            {resume.location && (
              <div className="flex items-start gap-1.5">
                <span className="opacity-60">⌖</span>
                <span>{resume.location}</span>
              </div>
            )}
          </div>
        </div>

        {resume.skills.length > 0 && (
          <div>
            <h2
              className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1.5 mb-3"
              style={{
                color: "rgba(147,197,253,1)",
                borderBottom: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {resume.skills.map((s) => (
                <span
                  key={s}
                  className="text-[11px] px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: "rgba(255,255,255,0.14)",
                    color: "rgba(219,234,254,1)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {resume.languages && (
          <div>
            <h2
              className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1.5 mb-3"
              style={{
                color: "rgba(147,197,253,1)",
                borderBottom: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              Languages
            </h2>
            <p className="text-xs text-blue-100 whitespace-pre-line leading-relaxed">
              {resume.languages}
            </p>
          </div>
        )}
      </div>

      {/* Main Area */}
      <div className="flex-1 p-8">
        {resume.summary && (
          <div className="mb-7">
            <h2 className="text-[11px] font-bold text-[#1E63D5] uppercase tracking-[0.14em] border-b-2 border-[#1E63D5] pb-1 mb-3">
              Summary
            </h2>
            <p className="text-[#374151] leading-[1.7] text-[13.5px]">
              {resume.summary}
            </p>
          </div>
        )}

        {resume.workExperience.some(
          (e) => e.jobTitle || e.company || e.description,
        ) && (
          <div className="mb-7">
            <h2 className="text-[11px] font-bold text-[#1E63D5] uppercase tracking-[0.14em] border-b-2 border-[#1E63D5] pb-1 mb-4">
              Experience
            </h2>
            <div className="space-y-5">
              {resume.workExperience
                .filter((e) => e.jobTitle || e.company || e.description)
                .map((entry) => (
                  <div key={`${entry.jobTitle}-${entry.company}`}>
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <p className="font-bold text-[#111827] text-[13.5px]">
                        {entry.jobTitle}
                      </p>
                      {entry.dateRange && (
                        <span className="text-xs text-[#9CA3AF] flex-shrink-0">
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
                      <p className="text-[13.5px] text-[#374151] whitespace-pre-line leading-[1.65]">
                        {entry.description}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {resume.education && (
          <div className="mb-7">
            <h2 className="text-[11px] font-bold text-[#1E63D5] uppercase tracking-[0.14em] border-b-2 border-[#1E63D5] pb-1 mb-3">
              Education
            </h2>
            <p className="text-[#374151] whitespace-pre-line leading-[1.65] text-[13.5px]">
              {resume.education}
            </p>
          </div>
        )}

        {resume.projects.some((p) => p.name || p.description) && (
          <div>
            <h2 className="text-[11px] font-bold text-[#1E63D5] uppercase tracking-[0.14em] border-b-2 border-[#1E63D5] pb-1 mb-4">
              Projects
            </h2>
            <div className="space-y-5">
              {resume.projects
                .filter((p) => p.name || p.description)
                .map((entry) => (
                  <div key={`${entry.name}-${entry.technologies}`}>
                    <p className="font-bold text-[#111827] text-[13.5px]">
                      {entry.name}
                    </p>
                    {entry.technologies && (
                      <p className="text-xs text-[#6B7280] italic mb-1.5">
                        {entry.technologies}
                      </p>
                    )}
                    {entry.description && (
                      <p className="text-[13.5px] text-[#374151] whitespace-pre-line leading-[1.65]">
                        {entry.description}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
