import { useState, useEffect } from 'react';
import {
  GraduationCap,
  MessageSquare,
  BookOpen,
  Calculator,
  Settings,
  Layers,
  PhoneCall,
  UserCheck,
  Clock,
  Home,
  CornerDownRight,
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle,
  HelpCircle,
  Menu,
  X,
  ShieldAlert,
  Calendar,
  MapPin
} from 'lucide-react';
import Header from './components/Header';
import ChatSection from './components/ChatSection';
import FacultiesSection from './components/FacultiesSection';
import AdmissionMeritSection from './components/AdmissionMeritSection';
import FacilitiesSection from './components/FacilitiesSection';
import ResearchDrawer from './components/ResearchDrawer';
import { CAMPUS_EVENTS } from './data/universityData';

// WebGL Organic Flow Shader Background Component
function FlowerShaderBackground() {
  useEffect(() => {
    const canvas = document.getElementById('background-shading-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return;

    // Compile shader scripts
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 v_texCoord;
      void main() {
        vec2 uv = v_texCoord;
        float t = u_time * 0.15;
        
        // Organic flowing math representing premium orange-green abstract waves
        vec2 p = uv * 3.0 - 1.5;
        for(int n=1; n<4; n++) {
          float i = float(n);
          p += vec2(
            0.6 / i * sin(i * p.y + t + i), 
            0.3 / i * sin(i * p.x + t + i)
          );
        }
        
        vec3 colOrange = vec3(0.96, 0.51, 0.12); // University Warm Orange
        vec3 colCream = vec3(0.99, 0.97, 0.95);  // Soft Cream
        
        float f = 0.5 + 0.5 * sin(p.x + p.y);
        vec3 color = mix(colCream, colOrange, f * 0.15);
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      return shader;
    }

    const program = gl.createProgram();
    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);

    if (program && vertexShader && fragmentShader) {
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      gl.useProgram(program);

      // Buffer
      const positionBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1,
        1, -1,
        -1, 1,
        1, 1,
      ]), gl.STATIC_DRAW);

      const positionLocation = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      const uTimeLoc = gl.getUniformLocation(program, 'u_time');
      const uResLoc = gl.getUniformLocation(program, 'u_resolution');

      let animFrameId: number;
      const render = (time: number) => {
        // Sync size
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }

        gl.uniform1f(uTimeLoc, time * 0.001);
        gl.uniform2f(uResLoc, w, h);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        animFrameId = requestAnimationFrame(render);
      };

      animFrameId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrameId);
      };
    }
  }, []);

  return (
    <canvas
      id="background-shading-canvas"
      className="fixed inset-0 w-full h-full z-0 opacity-40 pointer-events-none"
    />
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat' | 'programs' | 'merit' | 'facilities'>('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentDateTime, setCurrentTime] = useState("");

  // UI-State Mirroring (Remote navigation control states)
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [selectedFacultyMemberId, setSelectedFacultyMemberId] = useState<string | null>(null);
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(null);
  const [highlightField, setHighlightField] = useState<string | null>(null);

  // Contextual Data Drawer (Research mode overlay)
  const [researchDrawerOpen, setResearchDrawerOpen] = useState(false);
  const [researchDrawerTab, setResearchDrawerTab] = useState<'faculty' | 'events' | 'facilities'>('faculty');
  const [chatPrefill, setChatPrefill] = useState("");

  const handleExecuteCommand = (cmd: any) => {
    if (!cmd || !cmd.action) return;

    if (cmd.action === "NAVIGATE_PROGRAM") {
      setSelectedProgramId(cmd.targetId || null);
      setActiveTab('programs');
      if (cmd.highlight) {
        setHighlightField(cmd.highlight);
        // Clear highlight after 4 seconds
        setTimeout(() => {
          setHighlightField(null);
        }, 4000);
      }
    } else if (cmd.action === "NAVIGATE_FACULTY") {
      setSelectedFacultyMemberId(cmd.targetId || null);
      setResearchDrawerTab('faculty');
      setResearchDrawerOpen(true);
    } else if (cmd.action === "NAVIGATE_FACILITY") {
      setSelectedFacilityId(cmd.targetId || null);
      setResearchDrawerTab('facilities');
      setResearchDrawerOpen(true);
    } else if (cmd.action === "OPEN_RESEARCH_DRAWER") {
      const tabTarget = cmd.targetId === 'faculty' ? 'faculty' : cmd.targetId === 'events' ? 'events' : 'facilities';
      setResearchDrawerTab(tabTarget);
      setResearchDrawerOpen(true);
    }
  };

  useEffect(() => {
    const updateTimeRef = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('en-US', { weekday: 'short', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
    };
    updateTimeRef();
    const interval = setInterval(updateTimeRef, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#FDF9F3] text-[#241913] min-h-screen flex flex-col font-sans relative selection:bg-[#f58220]/25 selection:text-[#723600]">

      {/* WebGL flow background canvas shader */}
      <FlowerShaderBackground />

      {/* Styled TopAppBar with Online dot indicator */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab: any) => {
          setActiveTab(tab);
          setDrawerOpen(false);
        }}
        openDrawer={() => setDrawerOpen(true)}
      />

      {/* Side Navigation Drawer Menu (Mobile & Actions focus) */}
      <div
        className={`fixed inset-0 bg-[#241913]/40 z-50 transition-opacity duration-300 ${drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-white border-r border-[#ddc1b0]/40 shadow-2xl z-55 transition-transform duration-300 flex flex-col justify-between ${drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-center border-b border-[#ddc1b0]/20 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#f48120] flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-sans font-black text-lg text-[#f48120]">University of Layyah AI Assistant</span>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className="p-1 px-1.5 hover:bg-[#fff1ea] rounded-full text-[#f48120]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5 mt-8">
            <button
              onClick={() => { setActiveTab('dashboard'); setDrawerOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-[#f48120]/10 text-[#f48120]' : 'text-gray-600 hover:bg-[#fff8f5]'
                }`}
            >
              <Home className="w-5 h-5" />
              UL Companion
            </button>
            <button
              onClick={() => { setActiveTab('chat'); setDrawerOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'chat' ? 'bg-[#f48120]/10 text-[#f48120]' : 'text-gray-600 hover:bg-[#fff8f5]'
                }`}
            >
              <MessageSquare className="w-5 h-5" />
              Live Chat
            </button>
            <button
              onClick={() => { setActiveTab('programs'); setDrawerOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'programs' ? 'bg-[#f48120]/10 text-[#f48120]' : 'text-gray-600 hover:bg-[#fff8f5]'
                }`}
            >
              <Layers className="w-5 h-5" />
              BS Programs
            </button>
            <button
              onClick={() => { setActiveTab('merit'); setDrawerOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'merit' ? 'bg-[#f48120]/10 text-[#f48120]' : 'text-gray-600 hover:bg-[#fff8f5]'
                }`}
            >
              <Calculator className="w-5 h-5" />
              Merit Calculator
            </button>
            <button
              onClick={() => { setActiveTab('facilities'); setDrawerOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'facilities' ? 'bg-[#f48120]/10 text-[#f48120]' : 'text-gray-600 hover:bg-[#fff8f5]'
                }`}
            >
              <ShieldAlert className="w-5 h-5" />
              Administration
            </button>
          </nav>
        </div>

        <div className="p-6 border-t border-[#ddc1b0]/20 bg-gray-50/50">
          <p className="text-[11px] font-mono text-gray-400">© UNIVERSITY OF LAYYAH.</p>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="flex-grow pt-24 pb-28 md:pb-12 max-w-7xl w-full mx-auto px-4 md:px-8 relative z-10 flex flex-col justify-between">

        {activeTab === 'dashboard' && (
          <div className="w-full flex-grow flex flex-col items-center justify-center gap-8 py-4">

            {/* Reverted Cute CSS animated robot avatar */}
            <div className="relative group transition-all duration-300">
              <div className="absolute inset-0 bg-[#f58220]/20 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>

              {/* Cute CSS animated robot avatar */}
              <div className="relative w-36 h-36 bg-[#ffeade] rounded-3xl border-2 border-[#f48120] shadow-sm flex flex-col items-center justify-center gap-2 transform hover:scale-105 active:scale-95 transition-transform cursor-pointer">
                {/* Antennas */}
                <div className="absolute -top-3 left-[calc(50%-1px)] w-0.5 h-3 bg-[#f48120]"></div>
                <div className="absolute -top-4.5 left-[calc(50%-4px)] w-2.5 h-2.5 rounded-full bg-[#fbd0b4] animate-ping"></div>

                {/* Face Plate */}
                <div className="w-28 h-20 bg-white border border-[#ddc1b0]/20 rounded-2xl flex items-center justify-center gap-5 relative overflow-hidden">
                  {/* Glowing blinks eyes */}
                  <div className="w-4.5 h-4.5 rounded-full bg-[#f48120] animate-pulse flex items-center justify-center relative">
                    <div className="w-1.5 h-1.5 rounded-full bg-white absolute top-1 left-1"></div>
                  </div>
                  <div className="w-4.5 h-4.5 rounded-full bg-[#f48120] animate-pulse flex items-center justify-center relative">
                    <div className="w-1.5 h-1.5 rounded-full bg-white absolute top-1 left-1"></div>
                  </div>
                </div>

                {/* Sub logo badge */}
                <span className="text-[10px] font-mono tracking-widest font-extrabold text-[#723600]">AI ASSISTANT</span>
              </div>
            </div>

            {/* Cinematic Headings */}
            <div className="text-center max-w-xl flex flex-col gap-2">
              <h2 className="font-headline-xl text-3xl md:text-4xl font-extrabold text-[#241913] tracking-tight">
                Assalam u Alaikum
              </h2>
              <p className="font-sans text-sm md:text-base text-[#564336] leading-relaxed">
                Welcome to the University of Layyah AI Assistant. I am here to assist your academic goals. How can I help you today?
              </p>

              {currentDateTime && (
                <span className="text-xs font-mono font-bold text-[#227736] tracking-wider uppercase bg-[#227736]/10 px-3 py-1.5 rounded-full mx-auto mt-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#227736] animate-pulse" />
                  {currentDateTime}
                </span>
              )}
            </div>

            {/* Bento Grid layout shortcuts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mt-4">

              <button
                onClick={() => setActiveTab('chat')}
                className="p-5 bg-white border border-[#ddc1b0]/40 rounded-2xl text-left hover:border-[#f48120] hover:shadow-md transition-all group flex flex-col gap-2 relative overflow-hidden"
              >
                <div className="w-9 h-9 rounded-full bg-[#ffeade] text-[#f48120] flex items-center justify-center shrink-0 group-hover:bg-[#f48120] group-hover:text-white transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#241913] group-hover:text-[#f48120] transition-colors">Live Chatbot</h4>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase mt-0.5 tracking-wider">Instant Answers</p>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('programs')}
                className="p-5 bg-white border border-[#ddc1b0]/40 rounded-2xl text-left hover:border-[#f48120] hover:shadow-md transition-all group flex flex-col gap-2 relative overflow-hidden"
              >
                <div className="w-9 h-9 rounded-full bg-[#ffeade] text-[#f48120] flex items-center justify-center shrink-0 group-hover:bg-[#f48120] group-hover:text-white transition-colors">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#241913] group-hover:text-[#f48120] transition-colors">BS Programs</h4>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase mt-0.5 tracking-wider">Fall 2026 open</p>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('merit')}
                className="p-5 bg-white border border-[#ddc1b0]/40 rounded-2xl text-left hover:border-[#f48120] hover:shadow-md transition-all group flex flex-col gap-2 relative overflow-hidden"
              >
                <div className="w-9 h-9 rounded-full bg-[#ffeade] text-[#f48120] flex items-center justify-center shrink-0 group-hover:bg-[#f48120] group-hover:text-white transition-colors">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#241913] group-hover:text-[#f48120] transition-colors">Merit Calculator</h4>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase mt-0.5 tracking-wider">Calculate Weight</p>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('facilities')}
                className="p-5 bg-white border border-[#ddc1b0]/40 rounded-2xl text-left hover:border-[#f48120] hover:shadow-md transition-all group flex flex-col gap-2 relative overflow-hidden"
              >
                <div className="w-9 h-9 rounded-full bg-[#ffeade] text-[#f48120] flex items-center justify-center shrink-0 group-hover:bg-[#f48120] group-hover:text-white transition-colors">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#241913] group-hover:text-[#f48120] transition-colors">Administration</h4>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase mt-0.5 tracking-wider">Cabinet &amp; Officers</p>
                </div>
              </button>

            </div>

          </div>
        )}

        {/* Tab rendering with AI state mirroring & contextual routing */}
        {activeTab === 'chat' && (
          <ChatSection 
            onSuggestTab={(tab: any) => setActiveTab(tab)} 
            onExecuteCommand={handleExecuteCommand}
            onOpenResearchMode={(tab) => {
              setResearchDrawerTab(tab);
              setResearchDrawerOpen(true);
            }}
            prefilledQuery={chatPrefill}
            onClearPrefilledQuery={() => setChatPrefill("")}
          />
        )}
        {activeTab === 'programs' && (
          <FacultiesSection 
            selectedProgramId={selectedProgramId}
            onSelectProgramId={(id) => setSelectedProgramId(id)}
            highlightField={highlightField}
            onClearHighlight={() => setHighlightField(null)}
          />
        )}
        {activeTab === 'merit' && <AdmissionMeritSection />}
        {activeTab === 'facilities' && (
          <FacilitiesSection />
        )}

      </main>

      {/* Real-time Contextual Data Drawer backdrop and overlay component */}
      {researchDrawerOpen && (
        <div 
          className="fixed inset-0 bg-[#241913]/30 backdrop-blur-[1px] z-50 transition-opacity animate-fade-in"
          onClick={() => setResearchDrawerOpen(false)}
        />
      )}
      <ResearchDrawer
        isOpen={researchDrawerOpen}
        onClose={() => setResearchDrawerOpen(false)}
        defaultTab={researchDrawerTab}
        highlightId={
          researchDrawerTab === 'facilities' 
            ? selectedFacilityId 
            : researchDrawerTab === 'faculty' 
              ? selectedFacultyMemberId 
              : null
        }
        onQuickAsk={(text) => {
          setChatPrefill(text);
          setActiveTab('chat');
          setResearchDrawerOpen(false);
        }}
      />

      {/* Floating Action Button (Mascot Shortcut / help launcher) */}
      {/* {activeTab !== 'chat' && (
        <button
          onClick={() => setActiveTab('chat')}
          className="fixed bottom-24 right-6 md:bottom-8 md:right-8 bg-[#f48120] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_12px_24px_-8px_rgba(244,129,32,0.4)] hover:scale-110 active:scale-95 transition-all z-40 group"
          title="Open AI Chat Assistant"
        >
          <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform" />
        </button>
      )} */}

      {/* Mobile Bottom Navigation Bar (recreated precisely from screenshots/JSON guidelines) */}
      {/* <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-white border-t border-[#ddc1b0]/35 shadow-lg flex justify-around items-center h-20 px-3 pb-safe">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center shrink-0 w-16 h-12 transition-all ${activeTab === 'dashboard' ? 'text-[#f48120] scale-105' : 'text-[#635d5e] hover:text-[#f48120]'
            }`}
        >
          <Home className="w-5.5 h-5.5" />
          <span className="text-[10px] font-sans font-bold mt-1">Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center justify-center shrink-0 w-16 h-12 transition-all ${activeTab === 'chat' ? 'text-[#f48120] scale-105' : 'text-[#635d5e] hover:text-[#f48120]'
            }`}
        >
          <MessageSquare className="w-5.5 h-5.5" />
          <span className="text-[10px] font-sans font-bold mt-1">Chat Bot</span>
        </button>

        <button
          onClick={() => setActiveTab('programs')}
          className={`flex flex-col items-center justify-center shrink-0 w-16 h-12 transition-all ${activeTab === 'programs' ? 'text-[#f48120] scale-105' : 'text-[#635d5e] hover:text-[#f48120]'
            }`}
        >
          <Layers className="w-5.5 h-5.5" />
          <span className="text-[10px] font-sans font-bold mt-1">Faculties</span>
        </button>

        <button
          onClick={() => setActiveTab('merit')}
          className={`flex flex-col items-center justify-center shrink-0 w-16 h-12 transition-all ${activeTab === 'merit' ? 'text-[#f48120] scale-105' : 'text-[#635d5e] hover:text-[#f48120]'
            }`}
        >
          <Calculator className="w-5.5 h-5.5" />
          <span className="text-[10px] font-sans font-bold mt-1">Merit</span>
        </button>

        <button
          onClick={() => setActiveTab('facilities')}
          className={`flex flex-col items-center justify-center shrink-0 w-16 h-12 transition-all ${activeTab === 'facilities' ? 'text-[#f48120] scale-105' : 'text-[#635d5e] hover:text-[#f48120]'
            }`}
        >
          <UserCheck className="w-5.5 h-5.5" />
          <span className="text-[10px] font-sans font-bold mt-1">Facilities</span>
        </button>
      </nav> */}

    </div>
  );
}
