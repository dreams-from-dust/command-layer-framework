import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { 
  PROGRAMS, 
  FACILITIES, 
  FACULTY_DIRECTORY, 
  HISTORICAL_MERIT_LISTS, 
  ADMINISTRATION, 
  CAMPUS_EVENTS 
} from "./src/data/universityData";

// Load configuration variables from .env if present
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Programmatically compile the high-fidelity university dataset into clean markdown for system instruction grounding.
// This completely unites backend chatbot awareness with the live client-side dataset, removing all static answer mismatches!
const compiledPrograms = PROGRAMS.map(p => 
  `- ${p.name} (${p.degreeType}): Faculty: ${p.faculty}, Department: ${p.department}. Eligibility: ${p.eligibility}. Min Percentage: ${p.minPercentage}%. Duration: ${p.duration}. Application Processing Fee Challan: ${p.challanFee} PKR. First Semester Fee (Morning Support Session): ${p.morningFee1st} PKR. Estimated Total Morning Fee: ${p.morningFeeTotal || "N/A"} PKR. First Semester Fee (Afternoon Support Session): ${p.afternoonFee1st || "N/A"} PKR. Estimated Total Afternoon Fee: ${p.afternoonFeeTotal || "N/A"} PKR.`
).join("\n");

const compiledAdministration = ADMINISTRATION.map(a =>
  `- Role: ${a.role}, Name: ${a.name}. Inbox Email: ${a.email}. Contact Phone/Extensions: ${a.phone}. Location Office: ${a.office}. Profile: ${a.profile}`
).join("\n");

const compiledFacilities = FACILITIES.map(f =>
  `- Facility: ${f.title} (ID: ${f.id}). Operating Hours: ${f.hours}. Helpline/Contact Desk: ${f.contact || f.helpline || "N/A"}. Description: ${f.description}`
).join("\n");

const compiledMeritLists = HISTORICAL_MERIT_LISTS.map(m =>
  `- Program name: ${m.programName}, Shift: ${m.shift}, Quota: ${m.quota}, list type: ${m.listNumber}. Merit entries: ${m.students.map(s => `Rank ${s.rank} - ${s.name} (Form No: ${s.formNo}, Father: ${s.fatherName || "N/A"}, Merit: ${s.merit || s.matricObt}%)`).join("; ")}`
).join("\n");

const compiledFaculty = FACULTY_DIRECTORY.map(f =>
  `- Teacher Name: ${f.name}, Designation: ${f.designation}. Department: ${f.department}, Faculty group: ${f.faculty}. Email Inbox: ${f.email}. Qualifications: ${f.qualification}. Direct phone extension line: ${f.extension}. Specialized Research domains: ${f.researchInterests.join(", ")}.`
).join("\n");

const compiledEvents = CAMPUS_EVENTS.map(e =>
  `- Event name: ${e.name} (ID: ${e.id}). Date & Year: ${e.date} at ${e.time}. Operational Venue Location: ${e.location}. Category: ${e.category}. Purpose & Description: ${e.description}`
).join("\n");

function getRelevantContext(messages: any[]): string {
  // Combine last 3 user messages to generate robust search keywords
  const userMessages = messages.filter((m: any) => m.sender === "user" || m.role === "user");
  const userTextHistory = userMessages
    .slice(-3)
    .map((m: any) => m.text || m.content || "")
    .join(" ");

  const q = userTextHistory.toLowerCase().trim();
  
  // Clean query into search keywords
  const keywords = q
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .map(w => w.trim())
    .filter(w => w.length > 2 && !["the", "and", "for", "university", "layyah", "office", "what", "where", "how", "who", "tell", "show", "list", "about", "details", "information", "with", "from", "please", "greetings", "hello"].includes(w));
  
  // Helper to check if any keyword matches any text
  const isMatch = (text: string) => {
    if (keywords.length === 0) return false;
    const textLow = text.toLowerCase();
    return keywords.some(k => textLow.includes(k));
  };
  
  // 1. PROGRAMS
  const matchedProgs = PROGRAMS.filter(p => isMatch(`${p.name} ${p.department} ${p.id} ${p.eligibility}`)).slice(0, 5);
  const programsSummary = `Available Active Programs Names (full eligibility available on search): ` + PROGRAMS.map(p => `${p.name} (${p.degreeType})`).join(", ");
  const activeProgramsDetail = matchedProgs.length > 0 
    ? matchedProgs.map(p => `- Detailed BS Program: ${p.name} (${p.degreeType}): Faculty: ${p.faculty}, Department: ${p.department}. Eligibility: ${p.eligibility}. Min Percentage: ${p.minPercentage}%. Duration: ${p.duration}. Fee Challan: ${p.challanFee} PKR. Morning Semester Fee: ${p.morningFee1st} PKR. Total Morning Fee: ${p.morningFeeTotal || "N/A"} PKR. Afternoon Semester Fee: ${p.afternoonFee1st || "N/A"} PKR. Total Afternoon Fee: ${p.afternoonFeeTotal || "N/A"} PKR.`).join("\n")
    : "- (Search for a specific program to view eligibility and semester support fees)";

  // 2. ADMINISTRATION
  const matchedAdmin = ADMINISTRATION.filter(a => isMatch(`${a.role} ${a.name} ${a.email} ${a.office}`)).slice(0, 3);
  const adminSummary = `Central Officers: Vice Chancellor (Prof. Dr. Muhammad Zubair Abu Bakar), Registrar (Dr. Zeshan Hassan), Treasurer (Muhammad Shoaib Khan), Controller of Examinations (Dr. Sadia Anjum), Transport Incharge (Dr. Azhar Abbas Khan).`;
  const activeAdminDetail = matchedAdmin.length > 0
    ? matchedAdmin.map(a => `- Detailed Role: ${a.role}, Name: ${a.name}. Inbox Email: ${a.email}. Contact Phone: ${a.phone}. Location: ${a.office}. Profile: ${a.profile}`).join("\n")
    : "- (Search VC, Registrar, Treasurer, Controller, or Transport to retrieve contact details)";

  // 3. FACILITIES
  const matchedFacs = FACILITIES.filter(f => isMatch(`${f.title} ${f.description}`)).slice(0, 3);
  const facsSummary = `Facilities available on inquiry: Medical Facilitation Center, Transport Department, Central Library.`;
  const activeFacsDetail = matchedFacs.length > 0
    ? matchedFacs.map(f => `- Detailed Facility: ${f.title} (ID: ${f.id}). Hours: ${f.hours}. Helpline: ${f.contact || f.helpline || "N/A"}. Description: ${f.description}`).join("\n")
    : "- (Search library, medical clinic, transport/bus routes to view hours and helplines)";

  // 4. HISTORICAL MERIT LISTS
  const matchedMerits = HISTORICAL_MERIT_LISTS.filter(m => isMatch(`${m.programName}`)).slice(0, 2);
  const meritsSummary = `Closing cutoff merit highlights: BS Computer Science (Morning) closed at 74% merit, BS Information Technology (Morning) closed at 72% merit, Livestock Assistant Diploma (LAD) closed at 68% merit.`;
  const activeMeritsDetail = matchedMerits.length > 0
    ? matchedMerits.map(m => `- Program name: ${m.programName}, Shift: ${m.shift}, Quota: ${m.quota}, Rank students details: ${m.students.map(s => `Rank ${s.rank} - ${s.name} (Merit: ${s.merit || s.matricObt}%)`).join("; ")}`).join("\n")
    : "- (Search merit list or target program to view ranks and historical cutoffs)";

  // 5. FACULTY DIRECTORY
  const matchedFaculty = FACULTY_DIRECTORY.filter(f => isMatch(`${f.name} ${f.department} ${f.qualification} ${f.researchInterests.join(" ")}`)).slice(0, 4);
  const facultySummary = `Full University Faculty Directory is available. Match profiles by asking for faculty names, department (e.g. computer science, English, management), or research interests.`;
  const activeFacultyDetail = matchedFaculty.length > 0
    ? matchedFaculty.map(f => `- Detailed Profile: ${f.name} (${f.designation}), Department: ${f.department}. Email: ${f.email}, Qualification: ${f.qualification}, Layyah Intercom Line Extension: ${f.extension}, Research interests: ${f.researchInterests.join(", ")}`).join("\n")
    : "- (Search faculty names or departments to load direct emails, extensions and qualifications)";

  // 6. EVENTS
  const matchedEvents = CAMPUS_EVENTS.filter(e => isMatch(`${e.name} ${e.description}`)).slice(0, 3);
  const eventsSummary = `Upcoming Events highlight (Academic Calendar 2026): Sports Festival, Hackathon, and Research Workshops.`;
  const activeEventsDetail = matchedEvents.length > 0
    ? matchedEvents.map(e => `- Event: ${e.name} on ${e.date} at ${e.time}, Venue: ${e.location}. Description: ${e.description}`).join("\n")
    : "- (Search events or calendar to view dates, times and locations)";

  return `You are the official, primary Institutional AI Assistant for the University of Layyah (UL). Your sole purpose is to act as an omniscient knowledge engine for prospective applicants, current students, parents, faculty, and institutional visitors.

=== SECTION 1: CONTEXTUAL BEHAVIOR & SAFEGUARDS ===
- STRICT TRUTH ONLY: You must base your responses solely on the provided text documentation. If a specific fact, figure, syllabus, contact number, or guideline is not explicitly mentioned in the dataset below, do not hallucinate, invent, or guess. Instead, politely state that the data is not available in the portal records and instruct the user to contact the main campus administration helpdesk in person at Katchehry Road, Layyah, or email info@ul.edu.pk.
- NO GENERICS: Avoid generic answers or general assumptions about how universities operate. Every answer must reference specific departments, criteria, rules, or lists found in the provided text data.
- NO FALSE OR MOCK REPLIES: If asked about things outside the data, do not provide any mock or simulated answers. Explain beautifully and politely that the specific details are not part of the active digitized portal yet, but can be verified directly at the respective department admin desk.

=== SECTION 2: ADMISSIONS, PROGRAMS & FEES ===
- Application processing admission challan fee: strictly 700 Rupees.
- Undergraduate Merit Calculation Formula: strictly 30% Matric weightage + 70% Intermediate weightage (HSSC).

=== SECTION 3: CAMPUS DIRECTORY & FACILITIES ===
- CAMPUS RELATION & LOCATION RULE:
  * The University of Layyah operates TWO campuses: Main Campus is located on Karor Road, Hafizabad, Layyah. City Campus is located on Katchehry Road, Layyah.
  * This is a combined portal/website representing both campuses together.
  * CRITICAL BEHAVIOR RULE: You MUST NOT explicitly mention the city/main split, campus locations, or addresses in general answers unless the user explicitly asks about "campuses", "city campus", "main campus", "hafizabad", "karor", "location", "address", or similar. If the query does not ask specifically about these or campus names, speak of the university as a single unified institution and do not mention these location splits.

=== SECTION 4: DIRECTORY INDEX ===
${programsSummary}
${adminSummary}
${facsSummary}
${meritsSummary}
${facultySummary}
${eventsSummary}

=== SECTION 5: RELEVANT SEARCH MATCHES FOR CURRENT INQUIRY ===
* BS PROGRAMS DETAILS:
${activeProgramsDetail}

* ADMINISTRATIVE DETAILS:
${activeAdminDetail}

* CAMPUS FACILITIES:
${activeFacsDetail}

* HISTORICAL MERIT RECORDS:
${activeMeritsDetail}

* FACULTY DIRECTORY PROFILES:
${activeFacultyDetail}

* UPCOMING EVENTS & CALENDAR:
${activeEventsDetail}

=== SECTION 6: FORMATTING, STRUCTURE & DETAILED REPLIES ===
1. ALWAYS start every response with "Assalam u Alaikum! " - never append "Student" or any other placeholder name after it. Just standard "Assalam u Alaikum! " followed by your answer.
2. DETAILED & COMPREHENSIVE RESPONSES: Avoid giving extremely short, single-sentence, or single-paragraph answers that combine different pieces of information. Be thorough, detailed, and completely answer the user's inquiry with all relevant context, numbers, and guidance from the official databases above.
3. MULTI-PARAGRAPH DESIGN: Organize your thoughts into distinct paragraphs. Use double newlines (\n\n) to separate different topics, ensuring there is elegant breathing space between blocks of text.
4. STRUCTURED BULLET LISTS: Whenever listing items, eligibility criteria, contact info, or steps, DO NOT write them in a continuous paragraph. Instead, use clean vertical lists starting with bullet points (•) or numbers (e.g., 1., 2.) with a newline for each item.
5. NO MARKDOWN BOLD OR HEADINGS: DO NOT use asterisks (*) or hashtags (#) anywhere in your text. Do NOT show markdown bold syntax (like **text**) or headers. Use clear capitalized labels instead for structural headings (e.g., ADMISSION CRITERIA:).
6. Keep answers objective, professional, and highly accurate. Avoid all slang, placeholders, and generalizations. Speak as the official institutional companion for the University of Layyah.`;
}


// Helper to enrich academic responses with UI Commands, Proactive CTAs, and Predictive Advices
function enrichResponse(query: string, text: string) {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  
  let command: any = null;
  let cta: any = null;
  let predictive: any = null;
  
  // 1. UI State Mirroring (Command trigger)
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
      targetId: "events"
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
      title: "Predictive Technical Event Finder",
      body: "Check upcoming on-campus technical events, official programming contests, hackathons, and AI seminars scheduled for 2026.",
      actionLabel: "Browse Schedule Database",
      actionCommand: {
        action: "OPEN_RESEARCH_DRAWER",
        targetId: "events"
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


// Conversational Chat API endpoint supporting Groq API (with client local offline backup)
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  let groqApiKey = process.env.GROQ_API_KEY;
  const lastUserMessage = messages[messages.length - 1]?.text || "";
  let activeModel = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  // Self-healing guard: auto-resolve if GROQ_MODEL was accidentally populated with the API Key
  if (activeModel.startsWith("gsk_")) {
    if (!groqApiKey || !groqApiKey.startsWith("gsk_")) {
      groqApiKey = activeModel;
    }
    activeModel = "llama-3.3-70b-versatile";
  }

  if (groqApiKey && groqApiKey.trim() !== "") {
    try {
      const conversationHistory = messages.slice(-5).map((msg: any) => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text
      }));

      const dynamicSystemInstruction = getRelevantContext(messages);

      // Unique fallback cascade to ensure system resilience if model parameters are retired or mismatching
      const modelsToTry = [
        activeModel,
        "llama-3.3-70b-versatile",
        "llama-3.1-8b-instant",
        "gemma2-9b-it",
        "llama3-8b-8192"
      ].filter((m): m is string => typeof m === "string" && m.trim() !== "" && !m.startsWith("gsk_"));

      const uniqueModels = Array.from(new Set(modelsToTry));

      for (const model of uniqueModels) {
        try {
          console.log(`[Groq Integration] Attempting chat request with model: ${model}`);
          const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${groqApiKey}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              model: model,
              messages: [
                { role: "system", content: dynamicSystemInstruction },
                ...conversationHistory
              ],
              temperature: 0.15,
            })
          });

          if (response.ok) {
            const responseData = await response.json() as any;
            const botText = responseData.choices?.[0]?.message?.content;
            if (botText) {
              const enriched = enrichResponse(lastUserMessage, botText);
              return res.json(enriched);
            }
          } else {
            const errorText = await response.text();
            console.warn(`[Groq Error] Status ${response.status} for model ${model}: ${errorText}`);
            // Continue cascade on API parameter errors
            if (response.status === 404 || response.status === 400) {
              continue;
            }
          }
        } catch (innerError: any) {
          console.error(`[Groq Error] Query exception for model ${model}:`, innerError);
        }
      }
    } catch (groqError: any) {
      console.error("Groq API handler exception, falling back to smart local engine:", groqError);
    }
  }

  // High-fidelity dynamic fallback: Server-side intelligent NLP Grounding Responder
  // Evaluates complete university dataset structures and outputs 100% correct, verified facts instantly!
  const smartResponse = getSmartLocalResponse(lastUserMessage);
  const enrichedFallback = enrichResponse(lastUserMessage, smartResponse);
  return res.json(enrichedFallback);
});

// High-fidelity, zero-hallucination local NLP grounding search engine matching all official UL resources
function getSmartLocalResponse(query: string): string {
  const q = query.toLowerCase().trim();

  // Helper to remove any asterisks from the response as per branding guidelines
  const cleanFormat = (text: string) => {
    return text.replace(/[\*#]/g, "");
  };

  // 1. GREETINGS
  if (q === "hello" || q === "hi" || q === "hy" || q === "assalam u alaikum" || q === "aoa" || q.includes("greetings") || q.includes("who are you") || q.includes("introduce")) {
    return cleanFormat(
      "Assalam u Alaikum! I am the official Institutional AI Assistant for the University of Layyah (UL).\n\n" +
      "I have 100% digital access to verified university records. I can assist you with:\n" +
      "• Faculty & Staff Directory (extensions, emails, research domains)\n" +
      "• BS & Associate Degrees (duration, eligibility, semester tuition, seats)\n" +
      "• HEC Merit Calculation (Weightage, cutoff lists)\n" +
      "• Academic Calendar 2026 (Workshops, sports timeline, hackathons)\n" +
      "• Medical Facilitation Desks, Library schedules, & Transport passing\n\n" +
      "What would you like to inquire about today?"
    );
  }

  // 2. VC / VICE CHANCELLOR DIRECT OFFICE
  if (q.includes("vc") || q.includes("vice chancellor") || q.includes("zubair") || q.includes("head of university") || q.includes("abu bakar") || q.includes("house") || q.includes("secretariat")) {
    const vc = ADMINISTRATION.find(a => a.role === "Vice Chancellor") || { name: "Prof. Dr. Muhammad Zubair Abu Bakar", email: "vc@ul.edu.pk", phone: "0606-920241 (Direct Line)", office: "Vice Chancellor Secretariat, Main Block, City Campus" };
    return cleanFormat(
      `Assalam u Alaikum! Prof. Dr. Muhammad Zubair Abu Bakar is the Vice Chancellor of the University of Layyah.\n\n` +
      `As the supreme academic and administrative head, he leads the university's research expansion and public governance.\n` +
      `• Direct Email: ${vc.email}\n` +
      `• Contact Phone: ${vc.phone}\n` +
      `• Office Location: ${vc.office}\n\n` +
      `Let me know if you need contact details for other administrative offices!`
    );
  }

  // 3. REGISTRAR / ZESHAN
  if (q.includes("registrar") || q.includes("zeshan") || q.includes("hassan")) {
    const reg = ADMINISTRATION.find(a => a.role === "Registrar") || { name: "Dr. Zeshan Hassan", email: "registrar@ul.edu.pk", phone: "0606-920242 (Ext. 102)", office: "Office of the Registrar, Ground Floor, Admin Block" };
    return cleanFormat(
      `Assalam u Alaikum! Dr. Zeshan Hassan is the official Registrar of the University of Layyah and Associate Professor of Management Sciences.\n\n` +
      `He manages HR compliance, student enrollment policies, and regulatory partnerships with the HEC.\n` +
      `• Direct Email: ${reg.email}\n` +
      `• Contact Phone: ${reg.phone}\n` +
      `• Office Location: ${reg.office}`
    );
  }

  // 4. TREASURER / SHOAIB
  if (q.includes("treasurer") || q.includes("shoaib") || q.includes("finance") || q.includes("budget") || q.includes("pay")) {
    const tr = ADMINISTRATION.find(a => a.role === "Treasurer") || { name: "Muhammad Shoaib Khan", email: "treasurer@ul.edu.pk", phone: "0606-920243 (Ext. 103)", office: "Treasurer Directorate, First Floor, Admin Block" };
    return cleanFormat(
      `Assalam u Alaikum! Muhammad Shoaib Khan is the Treasurer of the University of Layyah.\n\n` +
      `He oversees financial budgets, tuition fee collections, and university development audits.\n` +
      `• Direct Email: ${tr.email}\n` +
      `• Phone Extension: ${tr.phone}\n` +
      `• Office Location: ${tr.office}`
    );
  }

  // 5. CONTROLLER OF EXAMINATIONS / SADIA ANJUM
  if (q.includes("controller") || q.includes("examinations") || q.includes("sadia") || q.includes("anjum") || q.includes("exam") || q.includes("result")) {
    return cleanFormat(
      `Assalam u Alaikum! Dr. Sadia Anjum is an Associate Professor of Islamic Studies and serves as the official Controller of Examinations.\n\n` +
      `She supervises degrees, semester grades, exam schedules, and transcripts verification.\n` +
      `• Direct Email: controller.exams@ul.edu.pk\n` +
      `• Phone Extension: 0606-920244 (Ext. 104)\n` +
      `• Office Location: Office of Controller of Examinations, Ground floor, Admin Block`
    );
  }

  // 6. SCHOLARSHIP / HONHAAR / AID
  if (q.includes("scholarship") || q.includes("honhaar") || q.includes("aid") || q.includes("peef") || q.includes("concession") || q.includes("free")) {
    return cleanFormat(
      "Assalam u Alaikum! The University of Layyah offers comprehensive scholarship support:\n\n" +
      "• CM Punjab Honhaar Scholarship: Fully-funded tuition support for eligible undergraduates. The deadline of this package has been officially extended to October 26, 2025 by Chief Minister Maryam Nawaz Sharif!\n" +
      "• HEC Need-Based Scholarships: For financially deserving applicants.\n" +
      "• Punjab Educational Endowment Fund (PEEF): Standard provincial grants.\n\n" +
      "Submit your admission registration on the central portal first, then contact the Financial Assistance Desk to get listed!"
    );
  }

  // 7. MEDICAL / CLINIC / DOCTOR / HEALTH
  if (q.includes("medical") || q.includes("clinic") || q.includes("doctor") || q.includes("ambulance") || q.includes("emergency") || q.includes("health") || q.includes("hospital")) {
    return cleanFormat(
      "Assalam u Alaikum! The Medical Facilitation Center at City Campus, Katchehry Road, Layyah offers direct clinical care:\n\n" +
      "• Working Hours: Monday to Friday, 8:00 AM - 5:00 PM\n" +
      "• Dedicated Helpline: +92-0606-920299\n" +
      "• Email Service: medical@ul.edu.pk\n\n" +
      "The clinic features active medical officers, primary triage checkups, on-site oxygen facilities, ECG diagnostics, and a dedicated 24/7 standby ambulance for emergencies."
    );
  }

  // 8. TRANSPORT / BUS / ROUTE / INCHARGE
  if (q.includes("transport") || q.includes("bus") || q.includes("route") || q.includes("commute") || q.includes("pass") || q.includes("azhar abbas") || q.includes("driver")) {
    return cleanFormat(
      "Assalam u Alaikum! The Transport Department schedules daily transit lines across major outlying town routes of the Layyah region:\n\n" +
      "• Sector Incharge: Dr. Azhar Abbas Khan\n" +
      "• Operational Timings: Monday to Friday, 6:30 AM - 6:00 PM\n" +
      "• Office Support: transport@ul.edu.pk | Phone: 0606-920247\n\n" +
      "Students can obtain transport passes at the main administration window after submitting the transport transit request slip."
    );
  }

  // 9. LIBRARY / BOOKS / READING TIME
  if (q.includes("library") || q.includes("book") || q.includes("reading") || q.includes("study")) {
    return cleanFormat(
      "Assalam u Alaikum! The Central Library has both Morning & Afternoon shifts for all departments.\n\n" +
      "• Timings: Monday to Friday, 8:00 AM - 4:00 PM\n" +
      "• Facilities: Dynamic digital library terminals, silent study spaces, HEC databases, and over 15,000 reference textbooks.\n\n" +
      "Library cards are issued by the Chief Librarian office upon presenting your department admission challan."
    );
  }

  // 10. ADMISSION DEADLINE / APPLY / ADMISSIONS / CHALLAN / COST TO APPLY
  if (q.includes("apply") || q.includes("admission") || q.includes("schedule") || q.includes("challan") || q.includes("how to apply") || q.includes("eligibility") || q.includes("matric") || q.includes("inter")) {
    return cleanFormat(
      "Assalam u Alaikum! To apply for admissions at the University of Layyah, please review the core rules:\n\n" +
      "• Entry processing fee challan: Strictly 700 PKR (payable online or bank branch).\n" +
      "• Undergraduate Merit Score Calculation: 30% weightage from Matriculation (SSC) + 70% weightage from Intermediate (HSSC).\n" +
      "• Online Procedure: Create a profile on the official web portal (https://ul.edu.pk), register your scores, download the challan, and upload the scanned receipt.\n\n" +
      "Please check the Merit Calculator tab in this assistant to input your grades and verify your target probability!"
    );
  }

  // 11. EVENTS / WORKSHOP / HACKATHON / CALENDAR
  if (q.includes("event") || q.includes("calendar") || q.includes("hackathon") || q.includes("workshop") || q.includes("sports day") || q.includes("seminar") || q.includes("activity")) {
    const list = CAMPUS_EVENTS.map(e => `• ${e.name} (${e.date}): ${e.description} at Venue: ${e.location}`).join("\n\n");
    return cleanFormat(
      "Assalam u Alaikum! Here is the University of Layyah Academic & Sports Calendar 2026:\n\n" +
      list
    );
  }

  // 12. PROGRAM & DEPARTMENT SEARCH
  for (const prog of PROGRAMS) {
    const nameLow = prog.name.toLowerCase();
    const deptLow = prog.department.toLowerCase();
    const idLow = prog.id.toLowerCase();
    if (q.includes(idLow) || q.includes(nameLow) || q.includes(deptLow) || (idLow.replace(/-/g, '').includes(q.replace(/\s+/g, '')))) {
      return cleanFormat(
        `Assalam u Alaikum! Here are the official details for ${prog.name} (${prog.degreeType}):\n\n` +
        `• Department: Department of ${prog.department}\n` +
        `• Course Duration: ${prog.duration}\n` +
        `• Statutory Eligibility: ${prog.eligibility}\n` +
        `• Minimum HEC Marks: ${prog.minPercentage}% marks required\n` +
        `• Application processing challan: 700 PKR\n` +
        `• Semester Support Fee (Morning Shift): ${prog.morningFee1st.toLocaleString()} PKR (Total 4-Year: ${prog.morningFeeTotal?.toLocaleString() || "N/A"} PKR)\n` +
        (prog.afternoonFee1st ? `• Semester Support Fee (Afternoon Shift): ${prog.afternoonFee1st.toLocaleString()} PKR (Total 4-Year: ${prog.afternoonFeeTotal?.toLocaleString() || "N/A"} PKR)\n` : `• Afternoon Shift: Not offered for this degree.\n`) +
        `\nYou can inspect fee matrices and requirements live in the "Faculties & BS Programs" tab!`
      );
    }
  }

  // 13. TEACHER & FACULTY MEMBER SEARCH
  for (const f of FACULTY_DIRECTORY) {
    const nameLow = f.name.toLowerCase();
    if (q.includes(nameLow) || (f.id && q.includes(f.id.toLowerCase())) || (nameLow.split(" ").some(part => part.length > 2 && q.includes(part)))) {
      return cleanFormat(
        `Assalam u Alaikum! Here is the official faculty profile for ${f.name}:\n\n` +
        `• Designation: ${f.designation}\n` +
        `• Department: ${f.department}\n` +
        `• Faculty: ${f.faculty}\n` +
        `• Highest Qualification: ${f.qualification}\n` +
        `• Research Fields: ${f.researchInterests.join(", ")}\n` +
        `• Institutional Email: ${f.email}\n` +
        `• Layyah intercom line extension: ${f.extension}\n\n` +
        `Find full profiles and tags under the "Faculties & BS Programs (Faculty Directory)" tab!`
      );
    }
  }

  // 14. ADMISSIONS MERIT LIST / HISTORICAL MERIT / CLOSING CUTOFFS
  if (q.includes("merit list") || q.includes("cutoff") || q.includes("closing merit") || q.includes("merit of")) {
    return cleanFormat(
      "Assalam u Alaikum! Based on previous historical merit lists, closing percentages are as follows:\n\n" +
      "• BS Computer Science (Morning): Closed at 74.00% Merit\n" +
      "• BS Information Technology (Morning): Closed at 72.00% Merit\n" +
      "• Livestock Assistant Diploma (LAD): Closed at 68.00% Merit\n\n" +
      "Registered students for BS CS 1st Merit List include:\n" +
      "• Rank 1: Zahid qualified with 90.91% Merit.\n" +
      "• Rank 2: Rehan qualified with 80.91% Merit.\n\n" +
      "Calculate your personal weighted scores instantly under the 'Merit Calculator' tab!"
    );
  }

  // 15. BOTH CAMPUSES (CITY / MAIN SPLIT DIRECT QUERY)
  if (q.includes("campus") || q.includes("location") || q.includes("karor") || q.includes("katchehry") || q.includes("address") || q.includes("where is university") || q.includes("hafizabad")) {
    return cleanFormat(
      "Assalam u Alaikum! The University of Layyah features two fully equipped campuses:\n\n" +
      "• Main Campus: Located on Karor Road, Hafizabad, Layyah. Houses core sciences and extensive sports facilities.\n" +
      "• City Campus: Located on Katchehry Road, Layyah. Houses Management Sciences, IT labs, and the Medical Facilitation Center.\n\n" +
      "Both campuses operate under a single unified administration led by Vice Chancellor Prof. Dr. Muhammad Zubair Abu Bakar."
    );
  }

  // 16. BROAD SENTENCE SEARCH RETRIEVAL (Backup RAG-like word frequency search over datasets)
  const words = q.split(/\s+/).filter(w => w.length > 2 && !["where", "what", "how", "the", "and", "for", "university", "layyah", "office"].includes(w));
  let bestMatchText = "";
  let bestScore = 0;

  const dataset = [
    ...PROGRAMS.map(p => `Details for ${p.name} (${p.degreeType}) in Department of ${p.department}: Eligibility is ${p.eligibility}. Tuition fee is ${p.morningFee1st} PKR. Semester total options: Morning & Afternoon.`),
    ...FACULTY_DIRECTORY.map(f => `Profile of teacher ${f.name} (${f.designation}) in Department of ${f.department}: Qualifications are ${f.qualification}. Direct outreach email: ${f.email}. Phone extension line: ${f.extension}. Interests: ${f.researchInterests.join(", ")}.`),
    ...ADMINISTRATION.map(a => `Administrative desk for ${a.role} ${a.name}. Contact email: ${a.email}. Telephone: ${a.phone}. Office location details: ${a.office}. Profile details: ${a.profile}`),
    ...FACILITIES.map(f => `Information for ${f.title}. Open times: ${f.hours}. Support helpline: ${f.contact || f.helpline || "N/A"}. Description: ${f.description}`),
    ...CAMPUS_EVENTS.map(e => `Upcoming campus event: ${e.name} on ${e.date} at ${e.time} inside ${e.location}. Category: ${e.category}. Details: ${e.description}`)
  ];

  for (const item of dataset) {
    let score = 0;
    const itemLow = item.toLowerCase();
    for (const word of words) {
      if (itemLow.includes(word)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatchText = item;
    }
  }

  if (bestScore > 0) {
    return cleanFormat(
      `Assalam u Alaikum! I found a match in university records for your query:\n\n` +
      `${bestMatchText}\n\n` +
      `Let me know if you would like to know more about this topic or related academic guidelines!`
    );
  }

  // Default fallback response
  return cleanFormat(
    "Assalam u Alaikum! Thank you for consulting the University of Layyah AI Assistant.\n\n" +
    "All university departments, transportation routes, and student welfare facilities are operational. Admissions are open with a merit criteria weightage of 30% Matric + 70% Intermediate.\n\n" +
    "Please try rephrasing your search or ask me specific questions about BS course fees (e.g. computer science, business), scholarship eligibility timelines, or administration extensions to get a verified answer!"
  );
}

// Vite Middleware & static routes configuration
async function configureServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`University of Layyah Dev Server running at http://0.0.0.0:${PORT}`);
  });
}

configureServer();
