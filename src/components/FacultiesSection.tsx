import { useState, useEffect } from "react";
import { Search, ChevronRight, School, BookOpen, Sparkles, AlertCircle, FileText, ExternalLink, Globe } from "lucide-react";
import { FACULTIES, PROGRAMS, ProgramData } from "../data/universityData";

interface FacultiesSectionProps {
  selectedProgramId?: string | null;
  onSelectProgramId?: (id: string | null) => void;
  highlightField?: string | null;
  onClearHighlight?: () => void;
}

// Official faculty page URLs keyed by faculty id
const FACULTY_OFFICIAL_URLS: Record<string, string> = {
  'computing-engineering': 'https://ul.edu.pk/faculty-detail/MTIwNA==/faculty-of-computing-engineering',
  'veterinary-animal-sciences': 'https://ul.edu.pk/faculty-detail/MTIwOQ==/faculty-of-veterinary-and-animal-sciences',
  'agricultural-sciences': 'https://ul.edu.pk/faculty-detail/MTIwNQ==/faculty-of-agricultural-sciences-and-technology',
  'management-humanities-social': 'https://ul.edu.pk/faculty-detail/MTIwNw==/faculty-of-management-humanities-social-sciences',
  'natural-sciences': 'https://ul.edu.pk/faculty-detail/MTIwOA==/faculty-of-natural-sciences',
};

// Admission quick links shown at the top
const ADMISSION_QUICK_LINKS = [
  { label: 'Admissions Portal', href: 'https://ul.edu.pk/admissions' },
  { label: 'Admission Schedule', href: 'https://ul.edu.pk/page/Admission-Schedule' },
  { label: 'How to Apply', href: 'https://ul.edu.pk/page/How-to-Apply' },
  { label: 'Eligibility Criteria', href: 'https://ul.edu.pk/page/Eligibility-Criteria' },
  { label: 'Fee Structure', href: 'https://ul.edu.pk/page/Fee-Structure' },
  { label: 'Merit Lists', href: 'https://ul.edu.pk/program_merit_list' },
];

export default function FacultiesSection({
  selectedProgramId,
  highlightField,
  onSelectProgramId,
}: FacultiesSectionProps = {}) {
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<ProgramData | null>(null);

  useEffect(() => {
    if (selectedProgramId) {
      const prog = PROGRAMS.find(p => p.id === selectedProgramId);
      if (prog) {
        setSelectedProgram(prog);
        setTimeout(() => {
          const el = document.getElementById("prog-info-panel");
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          else {
            const listEl = document.getElementById(`prog-card-${selectedProgramId}`);
            if (listEl) listEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 150);
      }
    } else {
      setSelectedProgram(null);
    }
  }, [selectedProgramId]);

  const filteredPrograms = PROGRAMS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFaculty = selectedFaculty ? p.faculty === FACULTIES.find(f => f.id === selectedFaculty)?.name : true;
    return matchesSearch && matchesFaculty;
  });

  return (
    <div className="w-full flex flex-col gap-6" id="faculties-section-root">
      
      {/* Search Header Banner */}
      <div className="bg-[#ffeade]/50 rounded-2xl p-6 border border-[#ddc1b0]/45 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm" id="faculties-header">
        <div>
          <h2 className="font-sans text-2xl text-[#f48120] font-bold">Undergraduate Degree Programs &amp; HEC Guides</h2>
          <p className="text-base text-[#564336] mt-1.5 font-medium">Explore standard eligible degrees, semester costs, admission criteria, and official degree layouts.</p>
        </div>
      </div>

      {/* Admission Quick Links Row */}
      <div className="flex flex-wrap gap-2.5">
        {ADMISSION_QUICK_LINKS.map((link, i) => (
          <a
            key={i}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 bg-white border border-[#ddc1b0]/40 rounded-full text-xs font-bold text-[#241913] hover:border-[#f48120] hover:text-[#f48120] transition-all shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#f48120]" />
            {link.label}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6" id="faculties-layout-grid">
        
        {/* Left Side: Faculty Selection Grid & Accordion List */}
        <div className="col-span-1 xl:col-span-2 flex flex-col gap-5">
          
          <h3 className="font-sans font-extrabold text-[#241913] text-lg flex items-center gap-2">
            <School className="w-5.5 h-5.5 text-[#f48120]" />
            Filter by Academic Department Sector
          </h3>

          {/* Program Search Bar */}
          <div className="relative mb-2 px-0.5 pt-0.5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#ddc1b0]/60 rounded-xl pl-11 pr-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#f48120] focus:border-[#f48120] placeholder:text-[#6c757d]/80 text-[#241913] text-sm shadow-sm transition-all font-medium"
              placeholder="Search programs e.g. BSCS, BBA, Botany, Math..."
              id="program-search-input"
            />
            <Search className="w-5.5 h-5.5 text-gray-400 absolute left-4.5 top-3.5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FACULTIES.map((fac) => {
              const count = PROGRAMS.filter(p => p.faculty === fac.name).length;
              const officialUrl = FACULTY_OFFICIAL_URLS[fac.id];
              return (
                <div key={fac.id} className="relative">
                  <button
                    id={`faculty-btn-${fac.id}`}
                    onClick={() => setSelectedFaculty(selectedFaculty === fac.id ? null : fac.id)}
                    className={`w-full p-5 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                      selectedFaculty === fac.id
                        ? "bg-[#f48120] text-white border-[#f48120]/90 shadow-md animate-scale-bounce"
                        : "bg-white text-[#241913] border-[#ddc1b0]/40 hover:border-[#f48120]/60 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl shrink-0 ${selectedFaculty === fac.id ? "bg-white/20 text-white" : "bg-[#f58220]/15 text-[#f48120]"}`}>
                        <BookOpen className="w-5.5 h-5.5" />
                      </div>
                      <div className="flex-1">
                        <span className="font-sans text-base font-bold block pr-8">{fac.name}</span>
                        <span className={`text-sm font-semibold mt-1 inline-block ${selectedFaculty === fac.id ? "text-white/80" : "text-[#f48120]"}`}>
                          {count} Registered Degrees
                        </span>
                      </div>
                    </div>
                    <p className={`text-sm font-medium mt-3 pb-1 line-clamp-2 leading-relaxed ${selectedFaculty === fac.id ? "text-white/85" : "text-[#564336]"}`}>
                      {fac.description}
                    </p>
                  </button>
                  {/* Official Faculty Link badge */}
                  {officialUrl && (
                    <a
                      href={officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-3 right-3 p-1.5 bg-white/90 hover:bg-[#ffeade] rounded-lg border border-[#ddc1b0]/40 text-[#f48120] shadow-sm transition-all z-10"
                      title="View official faculty page"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Searched Programs List */}
          <div className="mt-4">
            <h3 className="font-sans font-bold text-[#241913] text-lg mb-3 flex items-center gap-2">
              <Sparkles className="w-5.5 h-5.5 text-[#f48120]" />
              Offered Undergraduate Degrees ({filteredPrograms.length})
            </h3>

            <div className="space-y-3">
              {filteredPrograms.map((prog) => (
                <div
                  key={prog.id}
                  onClick={() => {
                    setSelectedProgram(prog);
                    if (onSelectProgramId) onSelectProgramId(prog.id);
                    setTimeout(() => {
                      const el = document.getElementById("prog-info-panel");
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 100);
                  }}
                  className={`p-4.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    selectedProgram?.id === prog.id
                      ? "bg-[#fff1ea]/60 border-[#f48120] shadow-inner"
                      : "bg-white border-[#ddc1b0]/30 hover:bg-[#fff8f5]"
                  }`}
                  id={`prog-card-${prog.id}`}
                >
                  <div>
                    <span className="font-extrabold text-[#241913] text-base md:text-lg block">{prog.name}</span>
                    <span className="text-xs font-mono font-bold text-gray-600 uppercase mt-1.5 inline-block bg-gray-100 px-2.5 py-1 rounded">
                      {prog.degreeType.replace(/-/g, ' ')} • {prog.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-sm text-[#227736] bg-[#227736]/10 px-3 py-1.5 rounded-lg">
                      Min: {prog.minPercentage}% Marks
                    </span>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Detailed Program Information */}
        <div className="col-span-1">
          {selectedProgram ? (
            <div className="bg-white rounded-2xl border border-[#ddc1b0]/55 p-6 shadow-sm sticky top-0 flex flex-col gap-6 animate-fade-in" id="prog-info-panel">
              
              <div>
                <span className="text-xs font-mono font-bold bg-[#ffeade] text-[#723600] px-3 py-1.5 rounded-full uppercase tracking-wider">
                  Degree Specifications
                </span>
                <h3 className="font-sans text-xl md:text-2xl font-black text-[#f48120] mt-4.5 leading-tight">
                  {selectedProgram.name}
                </h3>
                <p className="text-sm text-gray-600 font-semibold font-mono mt-1.5">
                  {selectedProgram.department}
                </p>
              </div>

              {/* Eligibility Requirements */}
              <div 
                className={`p-5 rounded-xl border flex flex-col gap-2.5 transition-all duration-1000 ${
                  highlightField === "eligibility"
                    ? "bg-[#f48120]/10 border-2 border-[#f48120] shadow-[0_4px_20px_rgba(244,129,32,0.25)] ring-4 ring-[#f48120]/15 scale-[1.02]"
                    : "bg-[#fff1ea]/50 border border-[#ddc1b0]/35"
                }`}
              >
                <span className="font-extrabold text-sm uppercase tracking-wider text-[#f48120] flex items-center gap-1.5 animate-pulse">
                  <AlertCircle className="w-4.5 h-4.5 text-[#f48120]" />
                  Official HEC Eligibility terms {highlightField === "eligibility" && "(AI Highlighted)"}
                </span>
                <p className="text-base text-[#241913] font-medium leading-relaxed font-sans">
                  {selectedProgram.eligibility}
                </p>
                <div className="mt-2.5 flex items-center justify-between text-sm font-semibold text-gray-600 bg-white p-3 rounded-lg border border-[#ddc1b0]/15">
                  <span>Minimum score required:</span>
                  <span className="text-[#227736] font-bold font-mono bg-[#227736]/10 px-2.5 py-1 rounded">
                    {selectedProgram.minPercentage}% Marks
                  </span>
                </div>
              </div>

              {/* Fee Structures */}
              <div className="flex flex-col gap-3">
                <span className="font-extrabold text-sm uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
                  <FileText className="w-4.5 h-4.5" />
                  Interactive Fee Structures (PKR)
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100" id="morning-fee-box">
                    <span className="text-xs block font-bold text-gray-500 uppercase">Morning 1st Sem</span>
                    <span className="font-extrabold text-lg text-[#f48120] block mt-1.5">
                      {selectedProgram.morningFee1st.toLocaleString()} PKR
                    </span>
                  </div>
                  {selectedProgram.afternoonFee1st ? (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100" id="afternoon-fee-box">
                      <span className="text-xs block font-bold text-gray-500 uppercase">Afternoon 1st Sem</span>
                      <span className="font-extrabold text-lg text-[#f48120] block mt-1.5">
                        {selectedProgram.afternoonFee1st.toLocaleString()} PKR
                      </span>
                    </div>
                  ) : (
                    <div className="p-4 bg-gray-100/60 rounded-lg border border-dashed flex items-center justify-center text-xs text-gray-400 font-bold uppercase text-center leading-normal">
                      No Afternoon Shift
                    </div>
                  )}
                </div>

                {selectedProgram.morningFeeTotal && (
                  <div className="mt-2.5 p-4 bg-[#227736]/10 text-[#227736] rounded-xl text-sm flex items-center justify-between border border-[#227736]/20" id="total-fee-box">
                    <span className="font-bold">Estimated Degree Total:</span>
                    <span className="font-extrabold font-mono text-base">
                      {selectedProgram.morningFeeTotal.toLocaleString()} PKR
                    </span>
                  </div>
                )}
              </div>

              {/* Official Links for this program */}

              {/* Action Banner */}
              <div className="text-center bg-[#ffeade]/30 border border-[#ddc1b0]/40 p-5 rounded-xl text-sm" id="action-fee-banner">
                <p className="font-bold text-[#564336]">Ready to submit registration?</p>
                <p className="text-sm text-gray-600 font-bold mt-1">The application processing challan is strictly 700 Rupees.</p>
                <a
                  href="https://ul.edu.pk/challan"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 bg-[#f48120] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#f48120]/90 transition-colors shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Download Challan
                </a>
              </div>

            </div>
          ) : (
            <div className="bg-[#fff8f5]/50 border border-dashed border-[#ddc1b0]/60 p-12 rounded-2xl flex flex-col items-center justify-center text-center text-gray-400 h-96" id="empty-program-card">
              <BookOpen className="w-12 h-12 text-[#ddc1b0]/90 mb-3 animate-pulse" />
              <h4 className="font-bold text-base text-gray-700">Degree Inspector Mode</h4>
              <p className="text-sm max-w-[200px] mt-2 leading-relaxed font-medium">
                Select an academic degree program on the left to inspect exact fee receipts, shifts, and HEC standard terms.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}