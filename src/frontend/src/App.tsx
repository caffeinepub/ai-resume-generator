import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ResumeForm } from "./components/ResumeForm";
import { ResumePreview } from "./components/ResumePreview";
import { ResumeScore } from "./components/ResumeScore";
import { generateResume } from "./lib/resumeGenerator";
import type { FormData, GeneratedResume, TemplateType } from "./types/resume";

const defaultFormData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  languages: "",
  workExperience: [
    { jobTitle: "", company: "", dateRange: "", description: "" },
  ],
  projects: [{ name: "", technologies: "", description: "" }],
  education: "",
  skills: "",
};

export default function App() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [generatedResume, setGeneratedResume] =
    useState<GeneratedResume | null>(null);
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateType>("modern");
  const [isGenerating, setIsGenerating] = useState(false);
  const builderRef = useRef<HTMLDivElement>(null);

  const scrollToBuilder = () => {
    builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFormChange = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const resume = generateResume(formData);
      setGeneratedResume(resume);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex flex-col">
      <Header onGetStarted={scrollToBuilder} />

      <main className="flex-1">
        <HeroSection onBuildResume={scrollToBuilder} />

        <section
          ref={builderRef}
          id="builder"
          className="max-w-6xl mx-auto px-4 sm:px-6 pb-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2">
              Build Your Resume
            </h2>
            <p className="text-[#4B5563] text-sm">
              Fill in your details on the left, preview and download on the
              right
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-6 items-start">
            <ResumeForm
              formData={formData}
              onFormChange={handleFormChange}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
            <div className="lg:sticky lg:top-20">
              <ResumePreview
                resume={generatedResume}
                selectedTemplate={selectedTemplate}
                onTemplateChange={setSelectedTemplate}
              />
            </div>
          </div>

          {generatedResume && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-6"
            >
              <ResumeScore resume={generatedResume} />
            </motion.div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
