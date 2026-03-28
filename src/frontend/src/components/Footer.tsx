import { FileText, Github, Heart, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "app";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-white border-t border-[#E5EAF2] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#1E63D5] flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-[#111827]">
                AI Resume Generator
              </span>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Create professional resumes in seconds with AI-powered smart
              formatting. Free, fast, no sign-up.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#111827] text-sm mb-3">
              Quick Links
            </h4>
            <div className="space-y-2">
              {["Features", "Templates", "How It Works"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="block text-sm text-[#4B5563] hover:text-[#1E63D5] transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#111827] text-sm mb-3">
              Connect
            </h4>
            <div className="flex gap-3">
              {[
                { icon: Github, label: "GitHub" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-[#F5F7FB] hover:bg-[#E8EFFC] text-[#4B5563] hover:text-[#1E63D5] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#E5EAF2] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#9CA3AF]">
            © {year}. Built with{" "}
            <Heart className="w-3 h-3 text-red-400 inline mx-0.5" /> using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1E63D5] transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-[#9CA3AF]">
            Free to use · No data stored · Private by design
          </p>
        </div>
      </div>
    </footer>
  );
}
