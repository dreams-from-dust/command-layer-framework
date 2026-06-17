import React, { useState, useRef, useEffect } from "react";
import { 
  MessageSquare, Send, Sparkles, User, ShieldAlert, BadgePercent, Clock, HelpCircle, GraduationCap, Mail, HeartPulse, Bus, Trash2,
  Lightbulb, ArrowRight, MousePointerClick, Database, Compass, Workflow,
  School, BookOpen, Users, Globe, FileText, Calculator, Calendar
} from "lucide-react";


interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  command?: any;
  cta?: any;
  predictive?: any;
  prompt?: string;
}

interface ChatSectionProps {
  onSuggestTab: (tab: string) => void;
  onExecuteCommand?: (cmd: any) => void;
  onOpenResearchMode?: (tab: 'faculty' | 'events' | 'facilities') => void;
  prefilledQuery?: string;
  onClearPrefilledQuery?: () => void;
}

// =========================================================================
// CLEAN PARSER UTILITY: Safely handles text layout parsing to bypass Vite errors
// =========================================================================
function renderFormattedMarkdown(text: string) {
  // 1. Strip out the repeating greeting sent by the backend
  let rawText = text.replace(/^Assalam\s+u\s+Alaikum!?\s*/i, "").trim();
  if (!rawText && text) rawText = text;

  // 2. PRE-PROCESSOR: Force markdown lists trapped inline to split into individual lines (\n)
  let formattedText = rawText
    .replace(/(?:\s+|^)(\*\*\d+\.\*\*)/g, "\n$1")
    .replace(/(?:\s+|^)(\d+\.)\s+/g, "\n$1 ")
    .replace(/(?:\s+|^)(\*\*(?:•|-|\*)\*\*)/g, "\n$1")
    .replace(/(?:\s+|^)([•\-\*])\s+/g, "\n$1 ");

  // 3. RENDER LOOP: Split by lines and return matching elements
  return formattedText.split("\n").map((para, i) => {
    if (!para.trim()) return null;

    const cleanLine = para.trim();

    // Match Bullet Items
    const isBullet = 
      cleanLine.startsWith("- ") || 
      cleanLine.startsWith("•") || 
      cleanLine.startsWith("* ") ||
      cleanLine.startsWith("**•**") ||
      cleanLine.startsWith("**-**") ||
      cleanLine.startsWith("**\***");

    if (isBullet) {
      const displayContent = para
        .replace(/^[\s*•_-]+/, "") 
        .replace(/^\*\*[\s*•_-]+\*\*/, "") 
        .replace(/\*\*/g, "");
        
      return (
        <div key={i} className="pl-5 py-0.5 relative text-left break-words text-[#241913] md:pl-6">
          <span className="absolute left-1 text-[#f48120] font-bold text-base select-none">•</span>
          {displayContent}
        </div>
      );
    }

    // Match Numbered List Items
    const numberMatch = cleanLine.match(/^(?:\*\*|__)?(\d+)\.(?:\*\*|__)?\s*/);
    if (numberMatch) {
      const displayContent = para
        .replace(/^(?:\*\*|__)?\d+\.(?:\*\*|__)?\s*/, "")
        .replace(/\*\*/g, "");
        
      return (
        <div key={i} className="pl-6 py-0.5 relative text-left break-words text-[#241913]">
          <span className="absolute left-1 text-[#f48120] font-bold font-mono select-none">
            {numberMatch[1]}.
          </span>
          {displayContent}
        </div>
      );
    }

    // Match Bold Section Headings
    if (cleanLine.startsWith("**") && cleanLine.endsWith("**")) {
      return (
        <p key={i} className="mt-2 mb-1 text-left font-bold text-[#f48120] break-words block text-sm md:text-base">
          {cleanLine.replace(/\*\*/g, "")}
        </p>
      );
    }

    // Standard Paragraph Fallback
    return (
      <p key={i} className="text-left break-words leading-relaxed text-[#241913]">
        {para.replace(/\*\*/g, "")}
      </p>
    );
  });
}

interface SublinkItem {
  label: string;
  icon: any;
  isWorkspace: boolean;
  targetId?: any; // Tab name for workspace suggests
  href?: string;  // Actual external website url
}

function getRelevantSublinks(text: string, prompt?: string, currentTargetId?: string): SublinkItem[] {
  const query = (prompt || "").toLowerCase();
  // Only trigger links based on explicit intent in the user's query
  const list: SublinkItem[] = [];

  // 1. Scholarships (High Priority)
  if (query.includes("scholarship") || query.includes("honhaar") || query.includes("aid") || query.includes("peef")) {
    return [
      { label: "Workspace: Scholarships Guide", icon: BadgePercent, isWorkspace: true, targetId: "facilities" },
      { label: "Official Scholarships Portal", href: "https://ul.edu.pk/page/Scholarships", icon: Globe, isWorkspace: false }
    ];
  }

  // 2. Merit & Admissions (Strict Matching)
  if (query.includes("merit") || query.includes("calculate") || query.includes("formula")) {
    return [
      { label: "Workspace: Merit Calculator", icon: Calculator, isWorkspace: true, targetId: "merit" },
      { label: "Official Admissions Page", href: "https://ul.edu.pk/admissions", icon: School, isWorkspace: false }
    ];
  }
  
  if (query.includes("admission") || query.includes("apply") || query.includes("eligibility")) {
    return [
      { label: "Workspace: BS Programs Guide", icon: GraduationCap, isWorkspace: true, targetId: "programs" },
      { label: "Official Admissions Page", href: "https://ul.edu.pk/admissions", icon: School, isWorkspace: false }
    ];
  }

  // 3. Facilities (Categorized Matching)
  if (query.includes("medical") || query.includes("clinic") || query.includes("doctor")) {
    return [
      { label: "Workspace: Facilities Guide", icon: ShieldAlert, isWorkspace: true, targetId: "facilities" },
      { label: "Official Facilities Portal", href: "https://ul.edu.pk/page/Facilities", icon: Globe, isWorkspace: false }
    ];
  }

  if (query.includes("transport") || query.includes("bus")) {
    return [
      { label: "Workspace: Transport Guide", icon: Bus, isWorkspace: true, targetId: "facilities" },
      { label: "Official Transport Portal", href: "https://ul.edu.pk/page/Transport", icon: Globe, isWorkspace: false }
    ];
  }

  // 4. Return empty if nothing matches
  return [];
}

function clientEnrichResponse(query: string, text: string) {
  const q = query.toLowerCase().trim();
  
  let command: any = null;
  let cta: any = null;
  let predictive: any = null;
  
  if (q.includes("computer science") || q.includes(" bscs ") || q.includes("cs")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-cs",
      highlight: "eligibility"
    };
  } else if (q.includes("software engineering") || q.includes(" bsse ") || q.includes("se")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-se",
      highlight: "eligibility"
    };
  } else if (q.includes("information technology") || q.includes("bsit") || q.includes(" bs-it ")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-it",
      highlight: "eligibility"
    };
  } else if (q.includes("data science") || q.includes(" bsds ") || q.includes("ds")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-ds",
      highlight: "eligibility"
    };
  } else if (q.includes("botany")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-botany",
      highlight: "eligibility"
    };
  } else if (q.includes("chemistry")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-chemistry",
      highlight: "eligibility"
    };
  } else if (q.includes("physics")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-physics",
      highlight: "eligibility"
    };
  } else if (q.includes("mathematics") || q.includes("math")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-math",
      highlight: "eligibility"
    };
  } else if (q.includes("zoology")) {
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: "bs-zoology",
      highlight: "eligibility"
    };
  } else if (q.includes("economics") || q.includes("bba") || q.includes("english") || q.includes("psychology") || q.includes("sociology") || q.includes("urdu") || q.includes("islamic")) {
    let target = "bs-bba";
    if (q.includes("economics")) target = "bs-economics";
    if (q.includes("english")) target = "bs-english";
    if (q.includes("psychology")) target = "bs-psychology";
    if (q.includes("sociology")) target = "bs-sociology";
    if (q.includes("urdu")) target = "bs-urdu";
    if (q.includes("islamic")) target = "bs-islamic-studies";
    command = {
      action: "NAVIGATE_PROGRAM",
      targetId: target,
      highlight: "eligibility"
    };
  } else if (q.includes("registrar") || q.includes("zeshan")) {
    command = {
      action: "NAVIGATE_FACULTY",
      targetId: "f-zeshan"
    };
  } else if (q.includes("ali") || q.includes("muhammad ali")) {
    command = {
      action: "NAVIGATE_FACULTY",
      targetId: "f-ali"
    };
  } else if (q.includes("vice chancellor") || q.includes("vc") || q.includes("zubair")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "medical"
    };
  } else if (q.includes("medical") || q.includes("clinic") || q.includes("doctor") || q.includes("ambulance") || q.includes("hospital")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "medical"
    };
  } else if (q.includes("library") || q.includes("book") || q.includes("reading")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "library"
    };
  } else if (q.includes("transport") || q.includes("bus") || q.includes("route") || q.includes("commute")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "transport"
    };
  } else if (q.includes("scholarship") || q.includes("honhaar") || q.includes("aid") || q.includes("peef")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "scholarships"
    };
  } else if (q.includes("hostel") || q.includes("residence") || q.includes("dorm")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "hostels"
    };
  } else if (q.includes("it lab") || q.includes("computer lab") || q.includes("gpu")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "itlabs"
    };
  } else if (q.includes("sports") || q.includes("stadium") || q.includes("gym")) {
    command = {
      action: "NAVIGATE_FACILITY",
      targetId: "sports"
    };
  } else if (q.includes("faculty") || q.includes("professor") || q.includes("teacher") || q.includes("staff")) {
    command = {
      action: "OPEN_RESEARCH_DRAWER",
      targetId: "faculty"
    };
  } else if (q.includes("event") || q.includes("calendar") || q.includes("hackathon") || q.includes("workshop") || q.includes("seminar")) {
    command = {
      action: "OPEN_RESEARCH_DRAWER",
      targetId: "facilities"
    };
  }

  // 2. Proactive Intent Funnel (CTA Card)
  if (q.includes("admission") || q.includes("apply") || q.includes("merit") || q.includes("formula") || q.includes("calculate") || q.includes("eligibility") || q.includes("matric") || q.includes("inter") || q.includes("marks") || q.includes("cutoff") || q.includes("closing")) {
    cta = {
      type: "calculate_merit",
      label: "Evaluate Admission Probability on Merit Calculator"
    };
  } else if (q.includes("fee") || q.includes("cost") || q.includes("structure") || q.includes("semester") || q.includes("pkr") || q.includes("tuition")) {
    cta = {
      type: "explore_programs",
      label: "Review Detailed Semester Fees and Requirements"
    };
  }

  // 3. Predictive Contextual Anchors
  if (q.includes("fee") || q.includes("cost") || q.includes("structure") || q.includes("tuition") || q.includes("pkr") || q.includes("challan") || q.includes("expensive")) {
    predictive = {
      title: "Contextual Scholarship Advisor",
      body: "Since you are asking about degree fees, would you like to check eligibility criteria and details for the fully-funded CM Punjab Honhaar Scholarship program?",
      actionLabel: "Verify CM Scholarship Terms",
      actionCommand: {
        action: "NAVIGATE_FACILITY",
        targetId: "scholarships"
      }
    };
  } else if (q.includes("cs") || q.includes("computer science") || q.includes("software engineering") || q.includes("it") || q.includes("algorithm")) {
    predictive = {
      title: "Predictive Facilities Guide",
      body: "Check layout guidelines, computing labs, internet connection points, and transport routes.",
      actionLabel: "Browse Campus Facilities",
      actionCommand: {
        action: "OPEN_RESEARCH_DRAWER",
        targetId: "facilities"
      }
    };
  }

  return {
    text: text,
    command: command,
    cta: cta,
    predictive: predictive
  };
}

export default function ChatSection({ 
  onSuggestTab, 
  onExecuteCommand, 
  onOpenResearchMode,
  prefilledQuery,
  onClearPrefilledQuery
}: ChatSectionProps) {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("ul_chat_messages");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved chat messages:", e);
      }
    }
    return [
      {
        id: "welcome",
        sender: "bot",
        text: "Assalam u Alaikum! Welcome to the University of Layyah Admissions and Information Helpdesk.\n\nI have complete digital access to official university portals, closing merit lists, eligibility rules, fee structures, and campus operation times.\n\nAsk me any question, or select a quick option below to begin exploring!",
        timestamp: "09:00 AM"
      }
    ];
  });
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    localStorage.setItem("ul_chat_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (prefilledQuery) {
      handleSend(prefilledQuery);
      if (onClearPrefilledQuery) onClearPrefilledQuery();
    }
  }, [prefilledQuery]);

  const SUGGESTIONS = [
    { label: "Admissions BS", query: "Can you tell me about the admission schedule, processing fees, and how to apply for BS programs?" },
    { label: "Merit Formula", query: "What is the undergraduate merit calculation formula?" },
    { label: "Fee Structure", query: "Could you summarize the fee structures for BS Computer Science and BBA under morning and afternoon support?" },
    { label: "Scholarships", query: "Tell me about the available scholarships and is there any update on Punjab Honhaar Scholarship?" },
    { label: "Clinic & Helpline", query: "Provide contact numbers, emails, and operational times of the Medical Facilitation Center." },
    { label: "Transport Routes", query: "What are the transport routes, who is the incharge of transport, and how can we get transport passes?" },
    { label: "Verify Merit List", query: "Tell me the 1st merit list closing percentages of BS Computer Science, BSIT, and Livestock Assistant Diploma. Mention selected candidates' names." }
  ];

  // Robust offline/fallback rule-based semantic responder
  const getOfflineFallbackResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes("merit") || q.includes("formula") || q.includes("calculate")) {
      return "Assalam u Alaikum! Undergraduate admission merit calculation at the University of Layyah follows strict statutory criteria:\n\n• 30% weightage from Matriculation / SSC marks.\n• 70% weightage from Intermediate / HSSC marks.\n\nYou can calculate your personal merit and view probability closing brackets under the 'Merit Calculator' tab!";
    }

    if (q.includes("fee") || q.includes("structure") || q.includes("cost") || q.includes("pkr") || q.includes("semester") || q.includes("morning") || q.includes("afternoon")) {
      return "Assalam u Alaikum! Here is an overview of first-semester tuition and registry fees:\n\n• BS Computer Science & BS Information Technology: 42,800 PKR (Morning) | 51,200 PKR (Afternoon)\n• BS Software Engineering: 42,800 PKR (Morning) | 51,200 PKR (Afternoon)\n• BS Chemistry, BS Physics, BS Botany, BS Zoology: 35,800 PKR (Morning)\n• BS English, BBA, Sociology, Applied Psychology: 31,805 PKR (Morning)\n• Livestock Assistant Diploma (LAD): 20,000 PKR (Morning)\n\nYou can inspect detailed 4-year estimated totals and morning/afternoon options in the 'BS Programs' tab!";
    }

    if (q.includes("scholarship") || q.includes("honhaar") || q.includes("aid") || q.includes("peef")) {
      return "Assalam u Alaikum! deservent applicants have access to robust support facilities:\n\n• Chief Minister Punjab Honhaar Scholarship: Fully funded tuition. Great Notice - Application deadline has been officially extended to October 26, 2025 by CM Maryam Nawaz Sharif!\n• HEC Need-Based Scholarships\n• Punjab Educational Endowment Fund (PEEF) grants\n\nSubmit your admission form first to get verified on the priority list!";
    }

    if (q.includes("medical") || q.includes("clinic") || q.includes("doctor") || q.includes("ambulance") || q.includes("hospital")) {
      return "Assalam u Alaikum! The Medical Facilitation Center provides complete healthcare assistance:\n\n• Location: City Campus, Katchehry Road, Layyah\n• Hours: Monday to Friday, 8:00 AM – 5:00 PM\n• Direct Helpline: +92-0606-920299\n• Email Channels: medical@ul.edu.pk\n\nFeatures professional medical officers, basic checkups, on-campus oxygen, diagnostic ECGs, and a dedicated 24/7 standby ambulance.";
    }

    if (q.includes("transport") || q.includes("bus") || q.includes("route") || q.includes("pass")) {
      return "Assalam u Alaikum! The Transport Department runs scheduled daily transits:\n\n• Incharge: Dr. Azhar Abbas Khan\n• Hours: Monday to Friday, 6:30 AM – 6:00 PM\n• Contact Inbox: transport@ul.edu.pk | Phone: 0606-920247\n\nFeatures secure gender-segregated commute lines covering major outlying town routes of Layyah region.";
    }

    if (q.includes("asif raza") || q.includes("dean")) {
      return "Assalam u Alaikum! Prof. Dr. Muhammad Asif Raza is the Professor & Dean of the Faculty of Veterinary and Animal Sciences, heading the Department of Clinical Sciences. Email: asif.raza@ul.edu.pk | Layyah Intercom: Ext. 200.";
    }

    if (q.includes("ali") || q.includes("muhammad ali")) {
      return "Assalam u Alaikum! Dr. Muhammad Ali is an Associate Professor in the Department of Computer Science. Research: Software Systems, System Architecture. Email: muhammad.ali@ul.edu.pk | Extension: Ext. 110.";
    }

    if (q.includes("zeshan") || q.includes("registrar")) {
      return "Assalam u Alaikum! Dr. Zeshan Hassan is an Associate Professor of Management Sciences & official Registrar of the University of Layyah. Contact: registrar@ul.edu.pk | Extension: Ext. 102.";
    }

    if (q.includes("sadia") || q.includes("controller") || q.includes("examinations") || q.includes("exam")) {
      return "Assalam u Alaikum! Dr. Sadia Anjum is an Associate Professor of Islamic Studies and serves as the official Controller of Examinations. Email: controller.exams@ul.edu.pk | Extension: Ext. 104.";
    }

    if (q.includes("staff") || q.includes("faculty") || q.includes("teacher") || q.includes("professor")) {
      return "Assalam u Alaikum! The University of Layyah boasts top-tier PhD and master faculty members including:\n• Dean Prof. Dr. Asif Raza (Veterinary Medicine)\n• Registrar Dr. Zeshan Hassan (Management Sciences)\n• Head Dr. Azhar Abbas Khan (Livestock sciences)\n• CS Faculty Dr. Muhammad Ali, Amir Shahbaz, Muhammad Bilal\n• Languages Faculty Dr. Sadia Anjum, Muhammad Awais Qarni, Faria Malik, Iqra Malik\n\nYou can explore complete research domains, emails, and extension lines under the 'BS Programs' tab!";
    }

    if (q.includes("admissions") || q.includes("apply") || q.includes("bs") || q.includes("program")) {
      return "Assalam u Alaikum! General admissions information for BS Programs:\n\n• Entry Challan Fee: 700 PKR\n• Required weightage: Standard HEC 30:70 Matric + Inter ratio.\n\nYou can view eligibility filters for all 4-year undergraduate and ADP degrees under the 'BS Programs' tab!";
    }

    return "Assalam u Alaikum! Thank you for reaching out to the University of Layyah AI Assistant.\n\nAll campus facilities (including transport and medical centers) are fully operational. Admissions for BS programs and ADP transfers are open, utilizing the 30:70 weightage criteria.\n\nAsk me specific questions about eligibility, fee costs, scholarship timelines, or faculty extensions to receive direct verified figures!";
  };

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: currentTime
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg]
        })
      });

      if (!response.ok) {
        throw new Error("API server-sent communication failure");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: data.text,
          command: data.command,
          cta: data.cta,
          predictive: data.predictive,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          prompt: textToSend
        }
      ]);
    } catch (err: any) {
      console.error("Chat API error fallback triggered:", err);
      const bestAnswer = getOfflineFallbackResponse(textToSend);
      const offlineEnriched = clientEnrichResponse(textToSend, bestAnswer);

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-fallback-${Date.now()}`,
          sender: "bot",
          text: offlineEnriched.text,
          command: offlineEnriched.command,
          cta: offlineEnriched.cta,
          predictive: offlineEnriched.predictive,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          prompt: textToSend
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputVal);
  };

  return (
    <div className="w-400px grid grid-cols-0 lg:grid-cols-4 gap-6 h-[600px] lg:h-[620px] animate-fade-in">

      {/* Left Bento Widget Sidebar (Desktop only) */}
      <div className="hidden lg:flex flex-col gap-6 col-span-1 h-full overflow-y-auto pr-1">

        {/* Interactive Responsive Mascot Indicator */}
        <div className="glass-card p-6 rounded-2xl bg-white border border-[#ddc1b0]/40 flex flex-col items-center text-center shadow-sm">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full bg-[#fbd0b4]/15 flex items-center justify-center border-2 border-dashed border-[#f48120] animate-spin-slow">
              <Sparkles className="w-10 h-10 text-[#f48120]" />
            </div>
            <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#227736] border-2 border-white flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></div>
            </div>
          </div>
          <h3 className="font-headline-md text-lg font-bold text-[#241913]">University of Layyah AI Assistant</h3>
          <p className="text-sm text-[#564336] mt-2 leading-relaxed">
            Get instant, reliable guidance on degree requirements, current closing merits, semester fee structures, and campus operation details.
          </p>
        </div>

        {/* Dynamic Merit Prompt Box */}
        <div className="glass-card p-6 rounded-2xl bg-[#227736]/10 border border-[#227736]/25 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center gap-2 text-[#227736] font-bold">
            <BadgePercent className="w-5 h-8" />
            <h4 className="font-sans text-sm">Did you know?</h4>
          </div>
          <p className="text-body-sm text-[#241913] leading-relaxed">
            The undergraduate merit calculation formula is strictly:
            <br />
            <strong className="block text-[#227736] mt-1 text-sm bg-white/70 py-1 px-2.5 rounded w-fit font-mono font-bold border border-[#227736]/30">30% Matric + 70% Inter</strong>
          </p>
          <button
            onClick={() => onSuggestTab('merit')}
            className="w-full bg-[#227736] text-white py-2 rounded-xl text-xs font-semibold hover:bg-[#227736]/95 transition-all shadow-sm flex items-center justify-center gap-1"
          >
            Open Calculator
          </button>
        </div>


      </div>

      {/* Main Chat Area */}
      <div className="col-span-1 lg:col-span-3 bg-white rounded-2xl shadow-sm border border-[#ddc1b0]/40 flex flex-col overflow-hidden h-full">

        {/* Floating Top Header Info */}
        <div className="bg-[#ffeade]/60 px-5 py-2.5 border-b border-[#ddc1b0]/30 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5.5 h-5.5 text-[#f48120]" />
            <span className="font-sans font-extrabold text-[#564336] text-sm md:text-base">Interactive Admission &amp; Faculty QA</span>
          </div>
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => {
                if (onOpenResearchMode) onOpenResearchMode('faculty');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f48120]/10 hover:bg-[#f48120]/15 text-[#f48120] text-xs font-bold transition-all cursor-pointer shadow-sm border border-[#f48120]/20 active:scale-95"
              title="Open real-time interactive sortable records drawer"
            >
              <Database className="w-4 h-4 text-[#f48120] animate-pulse" />
              <span className="hidden sm:inline">Research Panel</span>
            </button>
            <button
              onClick={() => {
                const initialMsg: Message[] = [
                  {
                    id: "welcome",
                    sender: "bot",
                    text: "Assalam u Alaikum! Welcome to the University of Layyah Admissions and Information Helpdesk.\n\nI have complete digital access to official university portals, closing merit lists, eligibility rules, fee structures, and campus operation times.\n\nAsk me any question, or select a quick option below to begin exploring!",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  }
                ];
                setMessages(initialMsg);
                localStorage.setItem("ul_chat_messages", JSON.stringify(initialMsg));
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-red-100 border border-[#ddc1b0]/40 text-[#f48120] hover:text-red-700 text-xs font-bold transition-all cursor-pointer shadow-sm active:scale-95"
              title="Clear conversation history"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
              Clear Conversation
            </button>
          </div>
        </div>

        {/* Messaging Feed */}
        <div
          ref={scrollRef}
          className="chat-container flex-1 overflow-y-auto p-3 md:p-4.5 space-y-6 bg-gradient-to-b from-[#FDF9F3]/40 to-transparent w-full"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex w-full ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-start gap-2.5 w-full max-w-[95%] sm:max-w-[85%] md:max-w-[75%] ${
                  msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Sender Icon avatar */}
                <div
                  className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${
                    msg.sender === "user"
                      ? "bg-[#f48120] text-white border-[#f48120]"
                      : "bg-[#ffeade] text-[#f48120] border-[#ddc1b0]/60"
                  }`}
                >
                  {msg.sender === "user" ? <User className="w-5 h-5" /> : <GraduationCap className="w-5 h-5 md:w-6 md:h-6" />}
                </div>

                {/* Message Bubble text with interactive triggers */}
                <div className="flex-1 flex flex-col gap-2.5 min-w-0">
                  <div
                    className={`p-3.5 md:p-4.5 rounded-2xl shadow-sm text-left break-words overflow-hidden ${
                      msg.sender === "user"
                        ? "bg-[#f48120] text-white rounded-tr-none border border-[#f48120]"
                        : "bg-[#fff1ea]/70 text-[#241913] border border-[#ddc1b0]/30 rounded-tl-none"
                    }`}
                  >
                    <div className="text-sm md:text-base font-medium font-sans select-text space-y-2">
                      {renderFormattedMarkdown(msg.text)}
                    </div>
                  </div>

                  {/* Dynamic Interactive Suggested Links & Workspace Tabs (NO EMOJIS, USE LUCIDE ICONS) */}
                  {msg.sender === "bot" && (
                    <div className="flex flex-col gap-2 animate-fade-in mt-1">
                      <div className="flex flex-wrap gap-2">
                        {getRelevantSublinks(msg.text || "", msg.prompt, msg.command?.targetId).map((link, lIdx) => {
                          const Icon = link.icon;
                          return (
                            link.isWorkspace ? (
                              <button
                                key={lIdx}
                                onClick={() => {
                                  if (link.targetId === "facilities" || link.targetId === "events" || link.targetId === "faculty") {
                                    if (onOpenResearchMode) {
                                      const q = (msg.prompt || "").toLowerCase();
                                      if (link.targetId === "facilities") {
                                        let matchedId = "facilities";
                                        if (q.includes("scholarship") || q.includes("schalorship") || q.includes("honhaar") || q.includes("aid") || q.includes("peef")) {
                                          matchedId = "scholarships";
                                        } else if (q.includes("medical") || q.includes("clinic") || q.includes("doctor") || q.includes("ambulance") || q.includes("hospital")) {
                                          matchedId = "medical";
                                        } else if (q.includes("transport") || q.includes("bus") || q.includes("route") || q.includes("commute")) {
                                          matchedId = "transport";
                                        } else if (q.includes("hostel") || q.includes("residence") || q.includes("dorm")) {
                                          matchedId = "hostels";
                                        } else if (q.includes("it lab") || q.includes("computer lab") || q.includes("gpu")) {
                                          matchedId = "itlabs";
                                        } else if (q.includes("sports") || q.includes("stadium") || q.includes("gym")) {
                                          matchedId = "sports";
                                        } else if (q.includes("library") || q.includes("book") || q.includes("reading")) {
                                          matchedId = "library";
                                        }
                                        
                                        if (matchedId !== "facilities" && onExecuteCommand) {
                                          onExecuteCommand({ action: "NAVIGATE_FACILITY", targetId: matchedId });
                                          return;
                                        }
                                      }
                                      onOpenResearchMode(link.targetId);
                                    }
                                  } else {
                                    onSuggestTab(link.targetId);
                                  }
                                }}
                                className="bg-white hover:bg-[#fff1ea] text-gray-850 hover:text-[#f48120] border-2 border-[#ddc1b0]/40 px-4 py-2.5 rounded-xl text-sm font-extrabold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                              >
                                <Icon className="w-4.5 h-4.5 text-[#f48120] shrink-0" />
                                {link.label}
                              </button>
                            ) : (
                              <a
                                key={lIdx}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-white hover:bg-emerald-50 text-gray-800 hover:text-emerald-950 border-2 border-[#ddc1b0]/40 px-4 py-2.5 rounded-xl text-sm font-extrabold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                              >
                                <Icon className="w-4.5 h-4.5 text-[#227736] shrink-0" />
                                {link.label}
                              </a>
                            )
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start gap-2.5 max-w-[95%] sm:max-w-[85%] justify-start my-1">
              <div className="w-9 h-9 rounded-full bg-[#ffeade] text-[#f48120] flex items-center justify-center border border-[#ddc1b0]/60 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="bg-[#fff1ea]/70 px-4 py-3 rounded-2xl rounded-tl-none border border-[#ddc1b0]/30 flex items-center gap-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#f48120] animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 rounded-full bg-[#f48120] animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 rounded-full bg-[#f48120] animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          )}
        </div>

        {/* Suggestion Quick Chips */}
        <div className="px-4 py-2 border-t border-[#ddc1b0]/20 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide bg-white select-none">
          {SUGGESTIONS.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSend(chip.query)}
              className="bg-[#ffeade]/60 hover:bg-[#ffeade] text-[#723600] font-sans text-xs font-bold px-3.5 py-2 rounded-full border border-[#ddc1b0]/40 transition-colors shadow-sm select-none shrink-0 cursor-pointer active:scale-95"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Persistent Send Message Form bar */}
        <div className="p-3.5 md:p-4 bg-white border-t border-[#ddc1b0]/30">
          <form onSubmit={handleFormSubmit} className="flex items-center gap-3">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-full flex-1 bg-[#fff8f5] border border-[#ddc1b0]/50 rounded-full px-4.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f48120] focus:border-[#f48120] placeholder:text-[#6c757d]/80 text-[#241913] text-sm md:text-base tracking-wide font-medium font-sans shadow-inner"
              placeholder="Query admissions, eligibility, merit closing points..."
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isTyping}
              className={`w-10 h-10 flex items-center justify-center rounded-full shrink-0 shadow-md transition-all active:scale-95 ${inputVal.trim() && !isTyping
                  ? "bg-[#f48120] text-white hover:bg-[#fbd0b4] cursor-pointer"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200 shadow-none"
                }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}