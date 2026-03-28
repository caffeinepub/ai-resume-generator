import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Download, Layout, Zap } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onBuildResume: () => void;
}

const features = [
  {
    icon: Zap,
    title: "AI-Powered",
    desc: "Smart content generation from your raw input",
  },
  {
    icon: Layout,
    title: "3 Beautiful Templates",
    desc: "Simple, Modern, and Professional layouts",
  },
  {
    icon: Download,
    title: "Instant PDF Download",
    desc: "One-click export directly from your browser",
  },
];

export function HeroSection({ onBuildResume }: HeroSectionProps) {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 bg-[#1E63D5]/10 text-[#1E63D5] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Zap className="w-3 h-3" />
              Free · No Sign Up Required
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#111827] leading-tight tracking-tight mb-6">
              Create Your Resume
              <br />
              <span className="text-[#1E63D5]">in 30 Seconds</span>
            </h1>
            <p className="text-lg text-[#4B5563] mb-8 leading-relaxed">
              Free AI-powered resume generator — no sign up required.
              <br className="hidden sm:block" />
              Just fill in your details and download a polished resume
              instantly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={onBuildResume}
                className="group bg-gradient-to-r from-[#F47C2C] to-[#E85B1F] hover:from-[#E85B1F] hover:to-[#d44f14] text-white rounded-xl px-8 py-3.5 text-base font-semibold shadow-lg shadow-orange-200 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
                data-ocid="hero.primary_button"
              >
                Build My Resume Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-sm text-[#6B7280] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                No registration required
              </p>
            </div>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div id="features" className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-card border border-[#E5EAF2] hover:shadow-card-hover transition-shadow duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[#1E63D5]/10 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-[#1E63D5]" />
              </div>
              <h3 className="font-semibold text-[#111827] mb-1.5">{f.title}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <div id="how-it-works" className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-[#111827] mb-3">
            How It Works
          </h2>
          <p className="text-[#4B5563] mb-10 text-sm">
            Three simple steps to your perfect resume
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                step: "01",
                title: "Fill Your Details",
                desc: "Enter your experience, education, and skills",
              },
              {
                step: "02",
                title: "AI Generates Resume",
                desc: "Smart formatting creates a professional summary",
              },
              {
                step: "03",
                title: "Download as PDF",
                desc: "Get your resume instantly with one click",
              },
            ].map((s) => (
              <div key={s.step} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#1E63D5] text-white flex items-center justify-center font-bold text-sm mb-3">
                  {s.step}
                </div>
                <h4 className="font-semibold text-[#111827] mb-1">{s.title}</h4>
                <p className="text-sm text-[#4B5563]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
