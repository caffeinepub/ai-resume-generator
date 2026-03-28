import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type {
  FormData,
  ProjectEntry,
  WorkExperienceEntry,
} from "@/types/resume";
import { ChevronRight, Plus, Sparkles, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";

interface ResumeFormProps {
  formData: FormData;
  onFormChange: (data: Partial<FormData>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export function ResumeForm({
  formData,
  onFormChange,
  onGenerate,
  isGenerating,
}: ResumeFormProps) {
  const [activeTab, setActiveTab] = useState("personal");
  const expIdsRef = useRef<string[]>(
    formData.workExperience.map((_, i) => `exp-${Date.now()}-${i}`),
  );
  const projIdsRef = useRef<string[]>(
    formData.projects.map((_, i) => `proj-${Date.now()}-${i}`),
  );

  const inputCls =
    "rounded-lg border-[#E5EAF2] bg-white focus-visible:ring-[#1E63D5] text-[#111827] placeholder:text-[#9CA3AF] text-sm h-10";
  const textareaCls =
    "rounded-lg border-[#E5EAF2] bg-white focus-visible:ring-[#1E63D5] text-[#111827] placeholder:text-[#9CA3AF] text-sm min-h-[100px] resize-none";
  const labelCls = "text-[#374151] font-medium text-sm mb-1.5";
  const cardCls =
    "relative rounded-xl border border-[#E5EAF2] bg-[#F9FAFB] p-4 space-y-3";

  // Work Experience handlers
  const updateExp = (
    index: number,
    field: keyof WorkExperienceEntry,
    value: string,
  ) => {
    const updated = formData.workExperience.map((e, i) =>
      i === index ? { ...e, [field]: value } : e,
    );
    onFormChange({ workExperience: updated });
  };

  const addExp = () => {
    expIdsRef.current = [...expIdsRef.current, `exp-${Date.now()}`];
    onFormChange({
      workExperience: [
        ...formData.workExperience,
        { jobTitle: "", company: "", dateRange: "", description: "" },
      ],
    });
  };

  const removeExp = (index: number) => {
    expIdsRef.current = expIdsRef.current.filter((_, i) => i !== index);
    onFormChange({
      workExperience: formData.workExperience.filter((_, i) => i !== index),
    });
  };

  // Project handlers
  const updateProject = (
    index: number,
    field: keyof ProjectEntry,
    value: string,
  ) => {
    const updated = formData.projects.map((p, i) =>
      i === index ? { ...p, [field]: value } : p,
    );
    onFormChange({ projects: updated });
  };

  const addProject = () => {
    projIdsRef.current = [...projIdsRef.current, `proj-${Date.now()}`];
    onFormChange({
      projects: [
        ...formData.projects,
        { name: "", technologies: "", description: "" },
      ],
    });
  };

  const removeProject = (index: number) => {
    projIdsRef.current = projIdsRef.current.filter((_, i) => i !== index);
    onFormChange({
      projects: formData.projects.filter((_, i) => i !== index),
    });
  };

  // Ensure refs stay in sync
  while (expIdsRef.current.length < formData.workExperience.length) {
    expIdsRef.current.push(`exp-${Date.now()}-${expIdsRef.current.length}`);
  }
  while (projIdsRef.current.length < formData.projects.length) {
    projIdsRef.current.push(`proj-${Date.now()}-${projIdsRef.current.length}`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl shadow-card border border-[#E5EAF2] p-6 h-full"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#111827]">Your Information</h2>
        <p className="text-sm text-[#4B5563] mt-0.5">
          Fill in your details to generate a professional resume
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full bg-[#F5F7FB] rounded-lg h-9 mb-6">
          <TabsTrigger
            value="personal"
            className="rounded-md text-[11px] font-semibold data-[state=active]:bg-[#1E63D5] data-[state=active]:text-white data-[state=active]:shadow-sm"
            data-ocid="form.personal.tab"
          >
            Personal
          </TabsTrigger>
          <TabsTrigger
            value="experience"
            className="rounded-md text-[11px] font-semibold data-[state=active]:bg-[#1E63D5] data-[state=active]:text-white data-[state=active]:shadow-sm"
            data-ocid="form.experience.tab"
          >
            Experience
          </TabsTrigger>
          <TabsTrigger
            value="projects"
            className="rounded-md text-[11px] font-semibold data-[state=active]:bg-[#1E63D5] data-[state=active]:text-white data-[state=active]:shadow-sm"
            data-ocid="form.projects.tab"
          >
            Projects
          </TabsTrigger>
          <TabsTrigger
            value="education"
            className="rounded-md text-[11px] font-semibold data-[state=active]:bg-[#1E63D5] data-[state=active]:text-white data-[state=active]:shadow-sm"
            data-ocid="form.education.tab"
          >
            Education
          </TabsTrigger>
        </TabsList>

        {/* Personal Tab */}
        <TabsContent value="personal" className="space-y-4 mt-0">
          <div>
            <Label className={labelCls} htmlFor="fullName">
              Full Name *
            </Label>
            <Input
              id="fullName"
              className={inputCls}
              placeholder="e.g. Alexandra Johnson"
              value={formData.fullName}
              onChange={(e) => onFormChange({ fullName: e.target.value })}
              data-ocid="form.fullName.input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className={labelCls} htmlFor="email">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                className={inputCls}
                placeholder="alex@example.com"
                value={formData.email}
                onChange={(e) => onFormChange({ email: e.target.value })}
                data-ocid="form.email.input"
              />
            </div>
            <div>
              <Label className={labelCls} htmlFor="phone">
                Phone Number
              </Label>
              <Input
                id="phone"
                className={inputCls}
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => onFormChange({ phone: e.target.value })}
                data-ocid="form.phone.input"
              />
            </div>
          </div>
          <div>
            <Label className={labelCls} htmlFor="location">
              Location
            </Label>
            <Input
              id="location"
              className={inputCls}
              placeholder="e.g. San Francisco, CA"
              value={formData.location}
              onChange={(e) => onFormChange({ location: e.target.value })}
              data-ocid="form.location.input"
            />
          </div>
          <div>
            <Label className={labelCls} htmlFor="languages">
              Languages
            </Label>
            <Input
              id="languages"
              className={inputCls}
              placeholder="e.g. English (Native), Spanish (Fluent)"
              value={formData.languages}
              onChange={(e) => onFormChange({ languages: e.target.value })}
              data-ocid="form.languages.input"
            />
          </div>
          <Button
            type="button"
            onClick={() => setActiveTab("experience")}
            variant="outline"
            className="w-full border-[#E5EAF2] text-[#1E63D5] hover:bg-[#F0F5FF] font-medium text-sm"
          >
            Next: Experience <ChevronRight className="ml-1 w-4 h-4" />
          </Button>
        </TabsContent>

        {/* Experience Tab */}
        <TabsContent value="experience" className="mt-0">
          <div className="space-y-4">
            {formData.workExperience.map((entry, index) => (
              <div
                key={expIdsRef.current[index]}
                className={cardCls}
                data-ocid={`form.experience.item.${index + 1}`}
              >
                {formData.workExperience.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExp(index)}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white border border-[#E5EAF2] flex items-center justify-center text-[#9CA3AF] hover:text-red-500 hover:border-red-200 transition-colors"
                    data-ocid={`form.experience.delete_button.${index + 1}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className={labelCls}>Job Title</Label>
                    <Input
                      className={inputCls}
                      placeholder="e.g. Senior Developer"
                      value={entry.jobTitle}
                      onChange={(e) =>
                        updateExp(index, "jobTitle", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <Label className={labelCls}>Company</Label>
                    <Input
                      className={inputCls}
                      placeholder="e.g. Acme Corp"
                      value={entry.company}
                      onChange={(e) =>
                        updateExp(index, "company", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <Label className={labelCls}>Date Range</Label>
                  <Input
                    className={inputCls}
                    placeholder="e.g. Jan 2021 – Present"
                    value={entry.dateRange}
                    onChange={(e) =>
                      updateExp(index, "dateRange", e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label className={labelCls}>Description</Label>
                  <Textarea
                    className={textareaCls}
                    placeholder="Describe your responsibilities and achievements..."
                    value={entry.description}
                    onChange={(e) =>
                      updateExp(index, "description", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

            <Button
              type="button"
              onClick={addExp}
              variant="outline"
              className="w-full border-dashed border-[#1E63D5]/40 text-[#1E63D5] hover:bg-[#F0F5FF] font-medium text-sm"
              data-ocid="form.experience.button"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Experience
            </Button>

            <Button
              type="button"
              onClick={() => setActiveTab("projects")}
              variant="outline"
              className="w-full border-[#E5EAF2] text-[#1E63D5] hover:bg-[#F0F5FF] font-medium text-sm"
            >
              Next: Projects <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects" className="mt-0">
          <div className="space-y-4">
            {formData.projects.map((entry, index) => (
              <div
                key={projIdsRef.current[index]}
                className={cardCls}
                data-ocid={`form.projects.item.${index + 1}`}
              >
                {formData.projects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeProject(index)}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white border border-[#E5EAF2] flex items-center justify-center text-[#9CA3AF] hover:text-red-500 hover:border-red-200 transition-colors"
                    data-ocid={`form.projects.delete_button.${index + 1}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                <div>
                  <Label className={labelCls}>Project Name</Label>
                  <Input
                    className={inputCls}
                    placeholder="e.g. E-commerce Platform"
                    value={entry.name}
                    onChange={(e) =>
                      updateProject(index, "name", e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label className={labelCls}>Technologies</Label>
                  <Input
                    className={inputCls}
                    placeholder="e.g. React, TypeScript, Node.js"
                    value={entry.technologies}
                    onChange={(e) =>
                      updateProject(index, "technologies", e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label className={labelCls}>Description</Label>
                  <Textarea
                    className={textareaCls}
                    placeholder="Describe what you built and its impact..."
                    value={entry.description}
                    onChange={(e) =>
                      updateProject(index, "description", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

            <Button
              type="button"
              onClick={addProject}
              variant="outline"
              className="w-full border-dashed border-[#1E63D5]/40 text-[#1E63D5] hover:bg-[#F0F5FF] font-medium text-sm"
              data-ocid="form.projects.button"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Project
            </Button>

            <Button
              type="button"
              onClick={() => setActiveTab("education")}
              variant="outline"
              className="w-full border-[#E5EAF2] text-[#1E63D5] hover:bg-[#F0F5FF] font-medium text-sm"
            >
              Next: Education <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
        </TabsContent>

        {/* Education Tab */}
        <TabsContent value="education" className="space-y-4 mt-0">
          <div>
            <Label className={labelCls} htmlFor="education">
              Education
            </Label>
            <Textarea
              id="education"
              className={textareaCls}
              placeholder="e.g. B.S. Computer Science, Stanford University (2017–2021)\n• GPA: 3.9/4.0\n• Dean's List"
              value={formData.education}
              onChange={(e) => onFormChange({ education: e.target.value })}
              data-ocid="form.education.textarea"
            />
          </div>
          <div>
            <Label className={labelCls} htmlFor="skills">
              Skills
            </Label>
            <Textarea
              id="skills"
              className={`${textareaCls} min-h-[100px]`}
              placeholder="e.g. React, TypeScript, Node.js, PostgreSQL, Docker, AWS, Git, Agile"
              value={formData.skills}
              onChange={(e) => onFormChange({ skills: e.target.value })}
              data-ocid="form.skills.textarea"
            />
            <p className="text-xs text-[#9CA3AF] mt-1.5">
              Separate skills with commas or new lines
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-6 pt-5 border-t border-[#E5EAF2]">
        <Button
          onClick={onGenerate}
          disabled={isGenerating || !formData.fullName.trim()}
          className="w-full bg-[#1E63D5] hover:bg-[#144DB0] text-white rounded-xl py-3 font-semibold text-sm transition-all duration-200 shadow-md shadow-blue-100 hover:shadow-lg hover:shadow-blue-200 disabled:opacity-50"
          data-ocid="form.submit_button"
        >
          {isGenerating ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Generate Resume
            </span>
          )}
        </Button>
        {!formData.fullName.trim() && (
          <p className="text-xs text-[#9CA3AF] text-center mt-2">
            Full name is required to generate
          </p>
        )}
      </div>
    </motion.div>
  );
}
