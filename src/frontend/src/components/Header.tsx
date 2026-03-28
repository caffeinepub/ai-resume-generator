import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface HeaderProps {
  onGetStarted: () => void;
}

export function Header({ onGetStarted }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#E5EAF2] shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#1E63D5] flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-[#111827] text-lg tracking-tight">
            AI Resume Generator
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#features"
            className="text-sm text-[#4B5563] hover:text-[#1E63D5] transition-colors font-medium"
          >
            Features
          </a>
          <a
            href="#templates"
            className="text-sm text-[#4B5563] hover:text-[#1E63D5] transition-colors font-medium"
          >
            Templates
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-[#4B5563] hover:text-[#1E63D5] transition-colors font-medium"
          >
            How It Works
          </a>
        </nav>

        <Button
          onClick={onGetStarted}
          className="bg-[#1E63D5] hover:bg-[#144DB0] text-white rounded-full px-5 py-2 text-sm font-semibold transition-all"
          data-ocid="header.primary_button"
        >
          Get Started
        </Button>
      </div>
    </header>
  );
}
