import { X } from "lucide-react";
import { VOTER_TYPES, PROCESS_STEPS, QUICK_LINKS } from "../lib/constants";

interface SidebarProps {
  onQuery: (query: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ onQuery, isOpen, onClose }: SidebarProps) {
  const handleQuery = (query: string) => {
    onQuery(query);
    onClose(); // Close on mobile after selection
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 sidebar-overlay"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed md:relative z-40 md:z-auto
          top-0 md:top-auto left-0 md:left-auto
          h-full md:h-auto
          w-[270px] flex-shrink-0
          bg-white border-r border-[#e5e7eb]
          flex flex-col overflow-hidden
          transition-transform duration-250 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Mobile close button */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#1a3a6b]">
          <span className="text-white font-poppins font-semibold text-sm">Navigation</span>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5">

          {/* Section 1: I Am A... */}
          <section>
            <h2 className="font-poppins font-semibold text-xs text-[#6b7280] uppercase tracking-wider px-1 mb-2">
              I Am A…
            </h2>
            <div className="space-y-1.5">
              {VOTER_TYPES.map(vt => (
                <button
                  key={vt.label}
                  onClick={() => handleQuery(vt.query)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left hover:bg-[#f0f4ff] hover:border-[#c7d2f0] border border-transparent transition-all duration-150 group min-h-[44px]"
                >
                  <span className="text-xl flex-shrink-0">{vt.icon}</span>
                  <span className="text-sm font-inter text-[#1a1a2e] group-hover:text-[#1a3a6b] font-medium leading-tight">
                    {vt.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="border-t border-[#e5e7eb]" />

          {/* Section 2: Election Process */}
          <section>
            <h2 className="font-poppins font-semibold text-xs text-[#6b7280] uppercase tracking-wider px-1 mb-2">
              Election Process
            </h2>
            <div className="space-y-1">
              {PROCESS_STEPS.map(step => (
                <button
                  key={step.n}
                  onClick={() => handleQuery(step.query)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left hover:bg-[#f0f4ff] border border-transparent hover:border-[#c7d2f0] transition-all duration-150 group min-h-[44px]"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-xs font-bold font-poppins flex items-center justify-center border border-[#FF9933]/30">
                    {step.n}
                  </div>
                  <span className="text-sm font-inter text-[#1a1a2e] group-hover:text-[#1a3a6b] leading-tight">
                    {step.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="border-t border-[#e5e7eb]" />

          {/* Section 3: Quick Links */}
          <section>
            <h2 className="font-poppins font-semibold text-xs text-[#6b7280] uppercase tracking-wider px-1 mb-2">
              Quick Links
            </h2>
            <div className="space-y-1">
              {QUICK_LINKS.map(link => (
                <button
                  key={link.label}
                  onClick={() => handleQuery(link.query)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left hover:bg-[#f0f4ff] border border-transparent hover:border-[#c7d2f0] transition-all duration-150 group min-h-[44px]"
                >
                  <span className="text-lg flex-shrink-0">{link.icon}</span>
                  <span className="text-sm font-inter text-[#1a1a2e] group-hover:text-[#1a3a6b] leading-tight">
                    {link.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* ECI footer badge */}
          <div className="mt-auto pt-2">
            <div className="mx-1 p-3 rounded-lg bg-gradient-to-br from-[#f0f4ff] to-[#e8eeff] border border-[#c7d2f0]">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base">🇮🇳</span>
                <p className="text-xs font-poppins font-semibold text-[#1a3a6b]">
                  Election Commission of India
                </p>
              </div>
              <p className="text-[10px] text-[#6b7280] font-inter leading-relaxed">
                Official portal: voters.eci.gov.in
                <br />
                Helpline: 1950
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
