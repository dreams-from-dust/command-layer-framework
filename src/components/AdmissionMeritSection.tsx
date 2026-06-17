import { useState } from "react";
import { Calculator, Award, CheckCircle, RefreshCw, BadgeInfo, AlertCircle, ChevronDown, ChevronUp, ExternalLink, FileText, Globe } from "lucide-react";
import { PROGRAMS, HISTORICAL_MERIT_LISTS } from "../data/universityData";

const MERIT_OFFICIAL_LINKS = [
  { label: 'Official Merit Lists', href: 'https://ul.edu.pk/program_merit_list' },
  { label: 'Download Challan', href: 'https://ul.edu.pk/challan' },
  { label: 'Admissions Portal', href: 'https://ul.edu.pk/admissions' },
  { label: 'How to Apply', href: 'https://ul.edu.pk/page/How-to-Apply' },
  { label: 'Admission Schedule', href: 'https://ul.edu.pk/page/Admission-Schedule' },
  { label: 'Scholarships', href: 'https://ul.edu.pk/page/Scholarships' },
];

export default function AdmissionMeritSection() {
  const [selectedProgId, setSelectedProgId] = useState(PROGRAMS[0]?.id);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [matricObt, setMatricObt] = useState<number | "">("");
  const [matricTotal, setMatricTotal] = useState<number | "">(1100);
  const [interObt, setInterObt] = useState<number | "">("");
  const [interTotal, setInterTotal] = useState<number | "">(1100);
  const [hasHafiz, setHasHafiz] = useState(false);
  const [computedScore, setComputedScore] = useState<number | null>(null);
  const [matchResult, setMatchResult] = useState<any | null>(null);

  const calculateMerit = () => {
    if (!matricObt || !matricTotal || !interObt || !interTotal) return;

    const matricPercentage = (Number(matricObt) / Number(matricTotal)) * 100;
    const interPercentage = (Number(interObt) / Number(interTotal)) * 100;
    let score = (matricPercentage * 0.3) + (interPercentage * 0.7);

    if (hasHafiz) score = score + 1.5;

    const roundedScore = parseFloat(score.toFixed(2));
    setComputedScore(roundedScore);

    const progData = PROGRAMS.find((p) => p.id === selectedProgId);
    if (!progData) return;

    const historicalList = HISTORICAL_MERIT_LISTS.find((list) => list.programName === progData.name);

    if (historicalList) {
      const students = [...historicalList.students].sort((a, b) => b.merit - a.merit);
      const minClosing = students[students.length - 1]?.merit || 0;
      const maxOpening = students[0]?.merit || 100;

      let chance: "HIGH" | "MEDIUM" | "BORDERLINE" | "LOW_PROBABILITY" = "LOW_PROBABILITY";
      let text = "";

      if (roundedScore >= maxOpening) {
        chance = "HIGH";
        text = `Incredible! Your calculated merit is ${roundedScore}%, which is higher than the historical opening percentile (${maxOpening}%) of ${progData.name}. You have an exceptional chance at securing admission.`;
      } else if (roundedScore >= minClosing) {
        chance = "MEDIUM";
        text = `Excellent! Your merit is ${roundedScore}%, which places you within the closing bracket of the historical 1st merit list (closing: ${minClosing}%). You are highly likely to secure a seat!`;
      } else if (roundedScore >= progData.minPercentage) {
        chance = "BORDERLINE";
        text = `Your score is ${roundedScore}%. While it meets the basic minimum eligibility percentage (${progData.minPercentage}%), it is below the historical 1st list closing of ${minClosing}%.`;
      } else {
        chance = "LOW_PROBABILITY";
        text = `Your merit is ${roundedScore}%. Since the score is below the minimum mandatory intermediate percentage (${progData.minPercentage}% marks requirement) for ${progData.name}, admission is unlikely in regular categories.`;
      }

      setMatchResult({ chance, text, minClosing, maxOpening });
    } else {
      const defaultClosing = 65.0;
      let chance: "HIGH" | "MEDIUM" | "LOW_PROBABILITY" = "MEDIUM";
      if (roundedScore >= defaultClosing + 10) chance = "HIGH";
      else if (roundedScore < progData.minPercentage) chance = "LOW_PROBABILITY";

      setMatchResult({
        chance,
        text: roundedScore >= progData.minPercentage
          ? `Your merit is calculated at ${roundedScore}%. This meets the minimum eligibility of ${progData.minPercentage}%. No historical merit archives found for this specific option. Please submit your portal form to verify details.`
          : `Your score is below the minimum ${progData.minPercentage}% required for this degree.`,
        minClosing: defaultClosing,
        maxOpening: 85.0
      });
    }
  };

  const handleReset = () => {
    setMatricObt("");
    setInterObt("");
    setComputedScore(null);
    setMatchResult(null);
    setHasHafiz(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">

      {/* Cinematic Header Block */}
      <div className="bg-[#f48120] text-white rounded-2xl p-6 shadow-sm border border-[#f48120]/80 flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0c532b]/25 pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="font-headline-lg text-2xl font-bold flex items-center gap-2">
            <Calculator className="w-7 h-7" />
            UL Undergraduate Merit Evaluator
          </h2>
          <p className="text-sm opacity-90 mt-1.5 leading-relaxed max-w-xl">
            Strictly calculates weights based on HEC statutory rules: <strong>30% Matriculation + 70% Intermediate</strong>. Matching algorithms analyze official previous semester closing points.
          </p>
        </div>
        <div className="bg-white/10 px-4 py-2 rounded-xl text-center border border-white/20">
          <span className="text-[10px] block font-mono font-bold tracking-widest uppercase">Formula Active</span>
          <span className="font-sans font-bold text-sm">30:70 Weightage</span>
        </div>
      </div>

      {/* Official Merit Quick Links */}
      <div className="flex flex-wrap gap-2.5">
        {MERIT_OFFICIAL_LINKS.map((link, i) => (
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

        {/* Left panel: Marks Input Form */}
        <div className="bg-white rounded-2xl border border-[#ddc1b0]/45 p-6 shadow-sm flex flex-col gap-5 h-auto md:h-[500px] justify-between">

          <h3 className="font-sans font-extrabold text-[#241913] text-base border-b border-[#ddc1b0]/20 pb-3 flex items-center gap-2.5">
            <RefreshCw className="w-5 h-5 text-[#f48120]" />
            Enter Academic Specifications
          </h3>

          {/* Program Selection */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-xs font-bold text-[#564336] uppercase tracking-wider">Select Prospect Program</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full bg-[#fff8f5] border border-[#ddc1b0]/60 rounded-xl px-4 py-3 text-sm text-[#241913] font-sans focus:outline-none focus:ring-2 focus:ring-[#f48120] text-left flex justify-between items-center shadow-sm"
              >
                <span className="truncate mr-3">
                  {PROGRAMS.find((p) => p.id === selectedProgId)?.name || "Select Prospect Program"} ({PROGRAMS.find((p) => p.id === selectedProgId)?.degreeType.replace(/-/g, ' ')})
                </span>
                {isDropdownOpen ? <ChevronUp className="w-4 h-4 text-[#f48120] shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#f48120] shrink-0" />}
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#ddc1b0] rounded-xl shadow-xl z-50 max-h-56 overflow-y-auto divide-y divide-gray-50">
                  {PROGRAMS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => { setSelectedProgId(p.id); setIsDropdownOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-sm font-semibold transition-all hover:bg-[#fff1ea]/75 flex justify-between items-center ${selectedProgId === p.id ? "bg-[#ffeade] text-[#f48120] font-extrabold" : "text-[#241913]"}`}
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="text-[10px] font-mono tracking-wider font-extrabold uppercase bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded shrink-0 ml-1">
                        {p.degreeType.replace(/-/g, ' ')}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Matric marks input */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#564336] uppercase tracking-wider">Matric Obtained</label>
              <input type="number" value={matricObt} onChange={(e) => setMatricObt(e.target.value ? Number(e.target.value) : "")}
                className="w-full bg-[#fff8f5] border border-[#ddc1b0]/50 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-[#f48120]"
                placeholder="e.g. 950" min="0" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#564336] uppercase tracking-wider">Matric Total</label>
              <input type="number" value={matricTotal} onChange={(e) => setMatricTotal(e.target.value ? Number(e.target.value) : "")}
                className="w-full bg-[#fff8f5] border border-[#ddc1b0]/50 rounded-xl px-4 py-2 text-sm" placeholder="Total" min="0" />
            </div>
          </div>

          {/* Intermediate marks input */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#564336] uppercase tracking-wider">Intermediate Obtained</label>
              <input type="number" value={interObt} onChange={(e) => setInterObt(e.target.value ? Number(e.target.value) : "")}
                className="w-full bg-[#fff8f5] border border-[#ddc1b0]/50 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-[#f48120]"
                placeholder="e.g. 880" min="0" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#564336] uppercase tracking-wider">Intermediate Total</label>
              <input type="number" value={interTotal} onChange={(e) => setInterTotal(e.target.value ? Number(e.target.value) : "")}
                className="w-full bg-[#fff8f5] border border-[#ddc1b0]/50 rounded-xl px-4 py-2 text-sm" placeholder="Total" min="0" />
            </div>
          </div>

          {/* Hafiz bonus toggle */}
          <div className="flex items-center gap-3 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <input type="checkbox" id="hafizCheck" checked={hasHafiz} onChange={(e) => setHasHafiz(e.target.checked)}
              className="w-4 h-4 text-[#227736] bg-gray-100 border-[#ddc1b0]/60 rounded focus:ring-[#227736]" />
            <label htmlFor="hafizCheck" className="text-xs font-sans text-gray-800 font-medium leading-normal cursor-pointer select-none">
              <strong>Hafiz-e-Quran Bonus</strong> (adds +20 marks proportional value to the computed intermediate weights)
            </label>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            <button onClick={handleReset} type="button"
              className="flex-1 border border-[#ddc1b0] text-[#564336] font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors">
              Reset
            </button>
            <button onClick={calculateMerit} disabled={!matricObt || !matricTotal || !interObt || !interTotal} type="button"
              className="flex-[2] bg-[#f48120] text-white font-bold py-2.5 rounded-xl text-sm hover:bg-[#f48120]/90 transition-colors shadow-sm disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-none">
              Evaluate Selection
            </button>
          </div>
        </div>

        {/* Right panel: Evaluation outcomes */}
        <div className="w-full">
          {computedScore !== null && matchResult ? (
            <div className="bg-[#fff8f5] rounded-2xl border border-[#ddc1b0]/60 p-5 flex flex-col justify-between animate-fade-in shadow-sm h-auto md:h-[500px]">

              <div className="text-center p-3.5 bg-[#ffeade] rounded-xl border border-[#ddc1b0]/45">
                <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-gray-500">Calculated Merit Points</span>
                <div className="text-4xl font-extrabold font-mono text-[#f48120] mt-1">{computedScore}%</div>
                <span className="text-xs font-semibold text-[#723600] block mt-0.5">Matric: 30% + Inter: 70%</span>
              </div>

              <div className="flex flex-col gap-1 px-1">
                <span className="font-sans font-extrabold text-[#241913] text-sm">Historical Match Result</span>
                <div className="flex items-start gap-2.5">
                  <div className="mt-1 shrink-0">
                    {matchResult.chance === "HIGH" && <span className="w-3.5 h-3.5 rounded-full bg-[#227736] inline-block shadow-sm"></span>}
                    {matchResult.chance === "MEDIUM" && <span className="w-3.5 h-3.5 rounded-full bg-[#f48120] inline-block shadow-sm"></span>}
                    {matchResult.chance === "BORDERLINE" && <span className="w-3.5 h-3.5 rounded-full bg-yellow-400 inline-block shadow-sm"></span>}
                    {matchResult.chance === "LOW_PROBABILITY" && <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block shadow-sm"></span>}
                  </div>
                  <div>
                    <span className="font-extrabold text-[10px] block uppercase tracking-wider text-gray-500">
                      {matchResult.chance.replace("_", " ")} PROBABILITY
                    </span>
                    <p className="text-xs md:text-sm text-[#463124] leading-relaxed mt-1 font-sans font-semibold line-clamp-4">
                      {matchResult.text}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#ddc1b0]/20 pt-3 flex flex-col gap-2">
                <span className="font-extrabold text-xs uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#f48120]" />
                  Previous closing ranges reference
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                  <div className="bg-white p-2.5 rounded-xl border border-[#ddc1b0]/15 flex flex-col justify-center">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">1st List Open</span>
                    <strong className="font-mono font-bold text-gray-900 mt-0.5">{matchResult.maxOpening}%</strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-[#ddc1b0]/15 flex flex-col justify-center">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">1st List Close</span>
                    <strong className="font-mono font-bold text-[#f48120] mt-0.5">{matchResult.minClosing}%</strong>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-[#fff8f5]/40 border-2 border-dashed border-[#ddc1b0]/60 p-8 rounded-2xl flex flex-col items-center justify-center text-center text-gray-400 h-96 md:h-[500px]">
              <Calculator className="w-12 h-12 text-orange-200 mb-4 animate-pulse" />
              <h4 className="font-bold text-[#564336] text-base">Evaluations Awaiting Inputs</h4>
              <p className="text-xs text-paragraph-sm max-w-[280px] mt-2 leading-relaxed font-semibold">
                Provide your Matric and Intermediate obtained marks on the left to activate historical matching databases.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Instruction summary card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 flex gap-3.5 shadow-sm">
        <BadgeInfo className="w-6 h-6 text-[#227736] shrink-0 mt-0.5" />
        <div className="flex-1">
          <span className="font-extrabold text-[#241913] text-base block">Important Instructions for Chosen Candidates</span>
          <p className="text-sm text-gray-600 font-medium leading-relaxed mt-2">
            Candidates provisionally selected must bring original documents (Matric Certificate, Intermediate Mark Sheet, CNIC/B-Form, and 4 passport size photos) to the City Campus Admission Office at Katchehry Road, Layyah on or before the specified submission deadline.
          </p>
        </div>
      </div>

    </div>
  );
}