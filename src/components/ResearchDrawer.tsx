import { useState, useEffect } from 'react';
import { 
  X, Search, MessageSquare, Mail, PhoneCall, GraduationCap, 
  Calendar, Clock, MapPin, Bus, HeartPulse, Sparkles, Database,
  ArrowRight, RefreshCw, Layers, CheckCircle, Users, User
} from 'lucide-react';
import { 
  FACULTY_DIRECTORY, CAMPUS_EVENTS, FACILITIES, FacultyMember, CampusEvent
} from '../data/universityData';

interface ResearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'faculty' | 'events' | 'facilities';
  highlightId?: string | null;
  onQuickAsk?: (text: string) => void;
}

// Simulated queues coming from dynamic scans on the official website (ul.edu.pk/events)
const OFFICIAL_FEED_QUEUE: CampusEvent[] = [
  {
    id: 'live-visitor-1',
    name: 'UL Public Community Open House & Lab Guide 2026',
    date: 'September 22, 2026',
    time: '09:00 AM - 04:00 PM',
    location: 'Central Campus Grounds (All Welcome)',
    description: 'An open campus event for the general public, parents, and prospective applicants. Tour advanced agricultural labs, computer engineering suites, and consult directly on admisisons.',
    category: 'seminar'
  },
  {
    id: 'live-faculty-1',
    name: 'HEC Quality Research Proposal Writing Initiative',
    date: 'October 02, 2026',
    time: '11:00 AM - 03:00 PM',
    location: 'Senate Hall, Main Admin Block',
    description: 'Special professional development workshop for Faculty Members and Academic Staff on securing international research funding, Scopus publications, and journal submissions.',
    category: 'workshop'
  },
  {
    id: 'live-job-1',
    name: 'Annual Placement Drive & Walk-in Career Fair 2026',
    date: 'October 15, 2026',
    time: '10:00 AM - 06:00 PM',
    location: 'Main Gymnasium Arena (Job Seekers & Alumnae)',
    description: 'Recruitment drive for job seekers, professional candidates, and graduating students. Multiple national technology firms and local corporations conduct on-spot interviews.',
    category: 'academic'
  },
  {
    id: 'live-student-1',
    name: 'Chief Minister Punjab Honhaar Subsidy Ceremony',
    date: 'November 10, 2026',
    time: '09:30 AM - 01:00 PM',
    location: 'Main Auditorium Hall (Registered Students)',
    description: 'Official grant of fully-funded tuition certificates of Chief Minister CM scholarship programs. Mandatory attendance is requested for shortlisted program students.',
    category: 'academic'
  }
];

export default function ResearchDrawer({ 
  isOpen, 
  onClose, 
  defaultTab = 'faculty',
  highlightId,
  onQuickAsk 
}: ResearchDrawerProps) {
  const [activeTab, setActiveTab] = useState<'faculty' | 'events' | 'facilities'>(defaultTab);
  
  // Sync activeTab with defaultTab when it changes from outer commands (e.g. chatbot executing command)
  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    if (isOpen && highlightId) {
      setTimeout(() => {
        const el = document.getElementById(`drawer-item-${highlightId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, [isOpen, highlightId, activeTab]);

  // Faculty Search and Filter States
  const [facultyQuery, setFacultyQuery] = useState('');
  const [facultyDept, setFacultyDept] = useState('all');

  // Facilities Search and Filter State
  const [facilitiesQuery, setFacilitiesQuery] = useState('');

  if (!isOpen) return null;

  // Extract unique departments for filtering
  const departments = Array.from(new Set(FACULTY_DIRECTORY.map(f => f.department)));

  // Filter Faculty with comfortable font layouts
  const filteredFaculty = FACULTY_DIRECTORY.filter(member => {
    const matchesQuery = member.name.toLowerCase().includes(facultyQuery.toLowerCase()) || 
                         member.designation.toLowerCase().includes(facultyQuery.toLowerCase()) ||
                         member.qualification?.toLowerCase().includes(facultyQuery.toLowerCase());
    const matchesDept = facultyDept === 'all' ? true : member.department === facultyDept;
    return matchesQuery && matchesDept;
  });

  // Filter Facilities & Support Services
  const filteredFacilities = FACILITIES.filter(fac => {
    return fac.title.toLowerCase().includes(facilitiesQuery.toLowerCase()) ||
           fac.hours.toLowerCase().includes(facilitiesQuery.toLowerCase()) ||
           fac.description.toLowerCase().includes(facilitiesQuery.toLowerCase());
  });

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-lg md:max-w-xl bg-white shadow-2xl z-55 flex flex-col border-l border-[#ddc1b0]/35 transition-all duration-300 animate-slide-in" id="research-drawer-container">
      
      {/* Drawer Header Area with comfortable styling */}
      <div className="p-6 border-b border-[#ddc1b0]/25 bg-gradient-to-r from-[#ffeade]/60 to-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#f48120]/15 flex items-center justify-center text-[#f48120] border border-[#f48120]/25 shrink-0">
            <Database className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-sans font-extrabold text-[#241913] text-lg leading-snug animate-fade-in">Real-Time Contextual Records</h3>
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider block mt-0.5">Official University Data Workspace</span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-red-50 hover:text-red-600 rounded-full transition-colors cursor-pointer"
          id="drawer-close-btn"
        >
          <X className="w-5.5 h-5.5" />
        </button>
      </div>

      {/* Primary Drawer Tab Bar Selection with generous padding */}
      <div className="flex border-b border-gray-100 bg-gray-50 p-2.5 gap-2 shrink-0 select-none">
        <button
          onClick={() => setActiveTab('faculty')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'faculty' 
              ? 'bg-white text-[#f48120] shadow-sm font-bold' 
              : 'text-[#635d5e] hover:text-[#f48120] hover:bg-white/40'
          }`}
          id="tab-faculty-btn"
        >
          <GraduationCap className="w-5 h-5" />
          Faculties
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'events' 
              ? 'bg-white text-[#f48120] shadow-sm font-bold' 
              : 'text-[#635d5e] hover:text-[#f48120] hover:bg-white/40'
          }`}
          id="tab-events-btn"
        >
          <Calendar className="w-5 h-5" />
          Events
        </button>
        <button
          onClick={() => setActiveTab('facilities')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'facilities' 
              ? 'bg-white text-[#f48120] shadow-sm font-bold' 
              : 'text-[#635d5e] hover:text-[#f48120] hover:bg-white/40'
          }`}
          id="tab-facilities-btn"
        >
          <Bus className="w-5 h-5" />
          Facilities
        </button>
      </div>

      {/* Scrollable Content Workspace */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FDF9F3]/25" id="drawer-scroll-pane">
        
        {/* TAB 1: FACULTY DIRECTORY */}
        {activeTab === 'faculty' && (
          <div className="space-y-4" id="faculty-search-panel">
            
            {/* Search and filter controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-[#ddc1b0]/25 shadow-sm">
              <div className="relative">
                <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search faculty details"
                  value={facultyQuery}
                  onChange={(e) => setFacultyQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-10 text-sm focus:ring-2 focus:ring-[#f48120] focus:border-[#f48120] placeholder:text-gray-400 outline-none font-medium"
                />
              </div>
              <div>
                <select
                  value={facultyDept}
                  onChange={(e) => setFacultyDept(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3.5 text-sm focus:ring-2 focus:ring-[#f48120] focus:border-[#f48120] text-gray-700 outline-none font-semibold cursor-pointer"
                >
                  <option value="all">All Departments</option>
                  {departments.map((dept, idx) => (
                    <option key={idx} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* List members with comfortable font size (not small) */}
            <div className="space-y-4">
              {filteredFaculty.map((member) => {
                const isHighlighted = highlightId === member.id;
                return (
                  <div 
                    key={member.id}
                    id={`drawer-item-${member.id}`}
                    className={`rounded-2xl p-5 flex gap-4.5 transition-all relative shadow-sm text-left border-2 ${
                      isHighlighted 
                        ? 'border-[#f48120] ring-4 ring-[#f48120]/10 bg-orange-50/10' 
                        : 'bg-white border-[#ddc1b0]/25 hover:border-[#f48120]'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full bg-[#ffeade] text-[#f48120] shrink-0 border border-[#ddc1b0]/20 flex items-center justify-center shadow-inner">
                    <User className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-extrabold text-[#241913] text-lg block mb-0.5">{member.name}</span>
                    <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-[#f48120] block">{member.designation}</span>
                    <span className="text-sm text-gray-500 font-bold block mt-1">{member.department}</span>
                    <span className="text-xs text-[#723600] font-semibold font-mono block mt-1.5 bg-[#ffeade]/40 py-1 px-2 rounded-lg w-fit">
                      Degree: {member.qualification}
                    </span>
                    <div className="flex flex-col gap-1.5 mt-4 pt-3.5 border-t border-gray-100 text-sm text-gray-750 font-semibold">
                      <span className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                        <span className="text-gray-800 select-all font-mono font-bold">{member.email}</span>
                      </span>
                      {member.extension && (
                        <span className="flex items-center gap-2 text-gray-700">
                          <PhoneCall className="w-4 h-4 text-gray-400 shrink-0" />
                          <span>Layyah Intercom: {member.extension}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Quick Chat Link to pass prompt to companion chat */}
                  {onQuickAsk && (
                    <button 
                      onClick={() => onQuickAsk(`Tell me details and research interests of Faculty member ${member.name} of Department ${member.department}`)}
                      className="absolute bottom-5 right-5 p-2 bg-gray-50 hover:bg-[#ffeade] hover:text-[#723600] rounded-xl text-[#f48120] transition-all cursor-pointer shadow-sm active:scale-90 border border-gray-100"
                      title="Ask AI helper about this profile"
                    >
                      <MessageSquare className="w-5 h-5" />
                    </button>
                  )}
                </div>
                );
              })}
              {filteredFaculty.length === 0 && (
                <div className="text-center py-12 bg-white border border-[#ddc1b0]/20 rounded-2xl shadow-inner">
                  <span className="text-sm text-gray-500 font-bold">No faculty records match your criteria</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CAMPUS EVENTS */}
        {activeTab === 'events' && (
          <div className="space-y-4 text-left" id="events-panel">
            {/* Live Feed simulated indicator with matched fonts */}

            {/* Simulated Live official queue */}
            <div className="space-y-4">
              <span className="text-xs text-gray-400 font-mono tracking-wider font-extrabold uppercase mt-1.5 block">Registrar Official Event Bulletins</span>
              {OFFICIAL_FEED_QUEUE.map((ev) => (
                <div 
                  key={ev.id}
                  id={`drawer-event-off-${ev.id}`}
                  className="bg-white border-2 border-dashed border-[#ddc1b0]/40 rounded-2xl p-5 hover:border-[#f48120] transition-all relative shadow-sm"
                >
                  <div className="flex items-center justify-between gap-1.5 mb-2.5">
                    <span className="text-xs font-mono font-extrabold uppercase py-1 px-2.5 rounded-lg bg-[#ffeade] text-[#f48120]">
                      {ev.category}
                    </span>
                    <span className="text-xs text-[#227736] font-mono font-extrabold flex items-center gap-2.5 bg-[#227736]/10 px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#227736] animate-ping" />
                      Active
                    </span>
                  </div>
                  
                  <h4 className="font-extrabold text-lg text-[#241913] leading-snug mb-2">{ev.name}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed font-sans font-semibold mb-4">{ev.description}</p>
                  
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-650 font-sans font-bold pt-3.5 border-t border-gray-100">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#f48120]" />
                      <span>{ev.date}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[#f58220]">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{ev.time}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{ev.location}</span>
                    </span>
                  </div>

                  {onQuickAsk && (
                    <button 
                      onClick={() => onQuickAsk(`Is there any update, venue registration details, or guest information for the campus event: "${ev.name}"?`)}
                      className="absolute bottom-5 right-5 p-2 bg-gray-50 hover:bg-[#ffeade] text-[#f48120] rounded-xl shadow-sm active:scale-95 cursor-pointer border border-gray-100"
                      title="Ask AI details about this event"
                    >
                      <MessageSquare className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Main predefined university events */}
            <div className="space-y-4 pt-3">
              <span className="text-xs text-gray-400 font-mono tracking-wider font-extrabold uppercase block">Academic & IT Calendars 2026</span>
              {CAMPUS_EVENTS.map((ev) => {
                const isHighlighted = highlightId === ev.id;
                return (
                  <div 
                    key={ev.id}
                    id={`drawer-item-${ev.id}`}
                    className={`rounded-2xl p-5 transition-all relative shadow-sm border-2 ${
                      isHighlighted 
                        ? 'border-[#f48120] ring-4 ring-[#f48120]/10 bg-orange-50/10' 
                        : 'bg-white border-[#ddc1b0]/25 hover:border-[#f48120]'
                    }`}
                  >
                    <span className="text-xs font-mono font-extrabold uppercase py-1 px-2.5 rounded-lg bg-gray-100 text-gray-600 inline-block mb-3">
                    {ev.category}
                  </span>
                  
                  <h5 className="font-extrabold text-lg text-[#241913] leading-snug mb-2">{ev.name}</h5>
                  <p className="text-sm text-gray-600 leading-relaxed font-sans font-semibold mb-3.5">{ev.description}</p>
                  
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-650 font-bold pt-3 border-t border-gray-100">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#f48120]" />
                      <span>{ev.date}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-xs text-[#f58220]">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{ev.time}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{ev.location}</span>
                    </span>
                  </div>

                  {onQuickAsk && (
                    <button 
                      onClick={() => onQuickAsk(`What is the registration link or schedule overview for ${ev.name} on standard calendar?`)}
                      className="absolute bottom-5 right-5 p-2 bg-gray-50 hover:bg-[#ffeade] text-[#f48120] rounded-xl shadow-sm active:scale-95 cursor-pointer border border-gray-100"
                      title="Ask AI details about this event"
                    >
                      <MessageSquare className="w-5 h-5" />
                    </button>
                  )}
                </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: HELPLINES & CAMPUS FACILITIES */}
        {activeTab === 'facilities' && (
          <div className="space-y-4" id="facilities-search-panel">
            
            <div className="relative bg-white p-4.5 rounded-2xl border border-[#ddc1b0]/20 shadow-sm">
              <Search className="absolute left-6 top-6 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={facilitiesQuery}
                onChange={(e) => setFacilitiesQuery(e.target.value)}
                placeholder="Find helpline, hours, route paths..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-10 text-sm focus:ring-2 focus:ring-[#f48120] focus:border-[#f48120] placeholder:text-gray-400 outline-none font-medium"
              />
            </div>

            <div className="space-y-4">
              {filteredFacilities.map((fac) => {
                const isHealth = fac.id === 'medical';
                const isTransport = fac.id === 'transport';
                const isHighlighted = highlightId === fac.id;
                return (
                  <div
                    key={fac.id}
                    id={`drawer-item-${fac.id}`}
                    className={`rounded-2xl p-5 flex gap-4.5 transition-all relative shadow-sm border-2 ${
                      isHighlighted 
                        ? 'border-[#f48120] ring-4 ring-[#f48120]/10 bg-orange-50/10' 
                        : 'bg-white border-[#ddc1b0]/25 hover:border-[#f48120]'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl shrink-0 border border-gray-100 flex items-center justify-center ${
                      isHealth ? 'bg-red-50 text-red-600' : isTransport ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'
                    }`}>
                      {isHealth ? <HeartPulse className="w-6 h-6 animate-pulse" /> : isTransport ? <Bus className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <span className="font-extrabold text-[#241913] text-lg block mb-0.5">{fac.title}</span>
                      <p className="text-sm text-gray-500 leading-normal block mt-1.5 font-sans font-semibold mb-2">{fac.hours}</p>
                      <p className="text-sm text-gray-600 leading-relaxed font-sans font-medium">{fac.description}</p>
                      
                      {fac.contact && (
                        <div className="mt-4 pt-3.5 w-70 border-t border-gray-100 flex flex-col gap-2 text-sm text-gray-650 font-bold">
                          <span className="flex items-center gap-2">
                             <PhoneCall className="w-4 h-4 text-[#f48120] shrink-0" />
                            <span>Intercom hotline: {fac.contact}</span>
                          </span>
                          {fac.helpline && (
                            <span className="flex items-center gap-2 font-mono text-[#227736]">
                              <CheckCircle className="w-4 h-4 text-[#227736]" />
                              <span>Direct Cell: {fac.helpline}</span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {onQuickAsk && (
                      <button 
                        onClick={() => onQuickAsk(`How can I contact and schedule with ${fac.title}? Provide operational guidelines.`)}
                        className="absolute bottom-5 right-5 p-2 bg-gray-50 hover:bg-[#ffeade] text-[#f48120] rounded-xl shadow-sm active:scale-95 cursor-pointer border border-gray-100"
                        title="Query AI assistant"
                      >
                        <MessageSquare className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        )}

      </div>

      {/* Drawer Footer Status */}
      <div className="p-5 bg-gray-50 border-t border-gray-100 text-center text-xs text-gray-400 font-mono tracking-wider shrink-0 select-none">
        UNIVERSITY OF LAYYAH • DATA DIRECTORY
      </div>

    </div>
  );
}
