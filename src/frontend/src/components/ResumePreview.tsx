import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { GeneratedResume, TemplateType } from "@/types/resume";
import { Download, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { ModernTemplate } from "./templates/ModernTemplate";
import { ProfessionalTemplate } from "./templates/ProfessionalTemplate";
import { SimpleTemplate } from "./templates/SimpleTemplate";

interface Props {
  resume: GeneratedResume | null;
  selectedTemplate: TemplateType;
  onTemplateChange: (t: TemplateType) => void;
}

const templates: { id: TemplateType; label: string; desc: string }[] = [
  { id: "simple", label: "Simple", desc: "Clean single column" },
  { id: "modern", label: "Modern", desc: "Two column with color" },
  { id: "professional", label: "Professional", desc: "Classic corporate" },
];

export function ResumePreview({
  resume,
  selectedTemplate,
  onTemplateChange,
}: Props) {
  const printRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    window.print();
  };

  const renderTemplate = () => {
    if (!resume) return null;
    if (selectedTemplate === "modern")
      return <ModernTemplate resume={resume} />;
    if (selectedTemplate === "professional")
      return <ProfessionalTemplate resume={resume} />;
    return <SimpleTemplate resume={resume} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl shadow-card border border-[#E5EAF2] p-6 h-full"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#111827]">
          Your Resume Preview
        </h2>
        <p className="text-sm text-[#4B5563] mt-0.5">
          Select a template and download your resume
        </p>
      </div>

      <div className="flex items-center gap-3 mb-5">
        <Select
          value={selectedTemplate}
          onValueChange={(v) => onTemplateChange(v as TemplateType)}
        >
          <SelectTrigger
            className="flex-1 rounded-lg border-[#E5EAF2] text-sm h-9 focus:ring-[#1E63D5]"
            data-ocid="preview.select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {templates.map((t) => (
              <SelectItem key={t.id} value={t.id}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          onClick={handleDownload}
          disabled={!resume}
          className="bg-[#1E63D5] hover:bg-[#144DB0] text-white rounded-lg px-4 h-9 text-sm font-semibold flex items-center gap-1.5 flex-shrink-0 disabled:opacity-50"
          data-ocid="preview.download_button"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="templates" className="grid grid-cols-3 gap-2 mb-5">
        {templates.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onTemplateChange(t.id)}
            className={`relative rounded-lg border-2 p-3 text-left transition-all duration-150 cursor-pointer ${
              selectedTemplate === t.id
                ? "border-[#1E63D5] bg-[#F0F5FF]"
                : "border-[#E5EAF2] hover:border-[#1E63D5]/40 bg-white"
            }`}
            data-ocid={`preview.${t.id}.toggle`}
          >
            <div className="flex items-center justify-between mb-1">
              <FileText
                className={`w-4 h-4 ${selectedTemplate === t.id ? "text-[#1E63D5]" : "text-[#9CA3AF]"}`}
              />
              {selectedTemplate === t.id && (
                <Badge className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0 h-4 font-semibold">
                  Active
                </Badge>
              )}
            </div>
            <p
              className={`text-xs font-semibold ${selectedTemplate === t.id ? "text-[#1E63D5]" : "text-[#374151]"}`}
            >
              {t.label}
            </p>
            <p className="text-[10px] text-[#9CA3AF] mt-0.5">{t.desc}</p>
          </button>
        ))}
      </div>

      <div className="border border-[#E5EAF2] rounded-xl overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          {resume ? (
            <motion.div
              key={selectedTemplate}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div
                ref={printRef}
                className="print-resume-only overflow-auto"
                style={{ maxHeight: "600px" }}
                data-ocid="preview.panel"
              >
                {renderTemplate()}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 px-6 text-center"
              data-ocid="preview.empty_state"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#F0F5FF] flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-[#1E63D5]/40" />
              </div>
              <p className="font-semibold text-[#374151] mb-1">No resume yet</p>
              <p className="text-sm text-[#9CA3AF]">
                Fill in your details and click "Generate Resume" to see a
                preview here
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
