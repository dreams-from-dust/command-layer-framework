import { UserCheck, Mail, Phone, Building2, User, ExternalLink } from 'lucide-react';
import { ADMINISTRATION } from '../data/universityData';

export default function FacilitiesSection() {
  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-8">
      {/* Administration Principal Officers Panel */}
      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <h2 className="font-sans text-2xl text-[#f48120] font-bold flex items-center gap-2">
            <UserCheck className="w-7 h-7" />
            University Administration &amp; Cabinet Board
          </h2>
          <a 
            href="https://ul.edu.pk/page/administration" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[#f48120] text-white rounded-xl text-sm font-bold hover:bg-[#d9721c] transition-all shadow-sm"
          >
            Visit Official Admin Page
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADMINISTRATION.map((officer, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#ddc1b0]/35 p-5 shadow-sm hover:shadow-md hover:border-[#f48120]/40 transition-all flex flex-col justify-between"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-center md:justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs font-mono font-bold text-[#723600] bg-[#ffeade] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {officer.role}
                  </span>
                </div>

                <div className="w-16 h-16 rounded-full border-2 border-[#f48120] bg-[#ffeade] flex items-center justify-center text-[#f48120] shrink-0 self-center shadow-inner">
                  <User className="w-8 h-8" />
                </div>

                <div className="text-center md:text-left w-full">
                  <span className="font-sans text-lg font-bold block text-gray-900">
                    {officer.name}
                  </span>
                  <p className="text-sm text-gray-600 leading-relaxed mt-2 font-medium">
                    {officer.profile}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-dashed border-[#ddc1b0]/30 space-y-2 text-sm">
                <div className="flex items-center gap-3 text-gray-700 justify-start">
                  <Mail className="w-4 h-4 text-[#f48120] shrink-0" />
                  <span className="font-mono select-all truncate block text-xs md:text-sm font-bold w-full">{officer.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 justify-start">
                  <Phone className="w-4 h-4 text-[#f48120] shrink-0" />
                  <span className="font-mono text-xs md:text-sm font-bold">{officer.phone}</span>
                </div>
                <div className="flex items-start gap-3 text-xs md:text-sm text-gray-600 leading-normal bg-gray-50/70 p-2.5 rounded-xl border border-gray-100">
                  <Building2 className="w-4 h-4 text-[#f48120] shrink-0 mt-0.5" />
                  <span className="font-semibold text-left">{officer.office}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}