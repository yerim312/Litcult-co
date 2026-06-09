import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Sparkles, 
  TrendingUp, 
  Layers, 
  ArrowRight, 
  Tv, 
  Gamepad2, 
  Heart, 
  GitFork, 
  Flame, 
  Briefcase, 
  Mail, 
  ExternalLink,
  X,
  Send,
  Check,
  Award,
  Users
} from 'lucide-react';

// Design system colors in code:
// Main: #0F172A (Deep Charcoal)
// Sub: #1E3A8A (Classic Navy)
// Accent/CTA: #7C3AED (Electric Violet)
// Background: #F8FAFC (Soft Warm Ivory)

export default function App() {
  const [activeMediaTab, setActiveMediaTab] = useState<'novel' | 'webtoon' | 'drama' | 'game'>('novel');
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<{
    id: string;
    category: string;
    title: string;
    description: string;
    details: {
      intro: string;
      sections: { subtitle: string; text: string }[];
      keywords: string[];
      stats: { label: string; val: string }[];
    };
  } | null>(null);

  // Newsletter signup state variables
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Guestbook state variables with realistic seed messages from peers and senior specialists
  const [commentName, setCommentName] = useState('');
  const [commentAffiliation, setCommentAffiliation] = useState('');
  const [commentText, setCommentText] = useState('');
  const [guestbookList, setGuestbookList] = useState([
    {
      id: 1,
      name: "이지연",
      affiliation: "CJ ENM 미디어사업기획팀",
      message: "OSMU 기획서에 분석된 미디어 믹스 어댑팅 모델(Native Adapting)이 아주 구체적이고 현업 입장에서도 큰 통찰을 줍니다! 멋진 분석력을 가진 기획자이십니다.",
      date: "2026.06.05"
    },
    {
      id: 3,
      name: "권태호",
      affiliation: "넷마블 IP 개발실 대리",
      message: "명탐정 코난 오프라인 공간 기획서에서 첩자 게임 기믹(Spy Mode)과 심야 서치라이트/암전을 통한 시간적 연출 설계가 매력적입니다. 실제 오프라인 라이선싱 경험 설계에 당장 제안하고 싶네요.",
      date: "2026.05.28"
    }
  ]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) {
      alert("이름과 메세지를 입력해주세요.");
      return;
    }
    const newComment = {
      id: Date.now(),
      name: commentName,
      affiliation: commentAffiliation.trim() ? commentAffiliation : "문화 기획 동료",
      message: commentText,
      date: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').slice(0, -1)
    };
    setGuestbookList([newComment, ...guestbookList]);
    setCommentName('');
    setCommentAffiliation('');
    setCommentText('');
    alert("소중한 의견이 등록되었습니다. 방명록 목록에 즉시 추가되었습니다!");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !emailInput.includes('@')) {
      alert("올바른 이메일 주소를 입력해 주십시오.");
      return;
    }
    setIsSubscribed(true);
    alert(`${emailInput} 주소로 Lit-Cult & Co.의 트렌드 레터 신청이 성공적으로 완료되었습니다. 매주 월요일 알찬 소식을 전송해 드립니다!`);
  };

  // OSMU flow configuration for interactive visualization
  const osmuSteps = {
    novel: {
      title: "1단계: 원작 웹소설/도서 (Humanities Foundation)",
      desc: "시대적 결핍과 인간 본성을 탐구하는 철학적 서사. 모든 흥행 콘텐츠의 뿌리가 되는 탄탄한 인문학적 설정을 구축합니다.",
      badge: "인문학적 근간 & 서사 설계",
      worth: "Value: 1.0x (IP 탄생)",
      visualColor: "bg-amber-100 border-amber-300 text-amber-800",
      accentBg: "from-amber-400 to-orange-500",
      stats: { readerMatch: "대중적 결핍 충족", keyConcept: "Archetype(원형)" }
    },
    webtoon: {
      title: "2단계: 비주얼 스토리텔링 및 웹툰화",
      desc: "글씨 중심의 원작을 직관적인 컷툰 형식으로 가공하여 스낵컬처 소비자층을 확보하고, 시각적 캐릭터 팬덤을 형성하는 중추적 단계입니다.",
      badge: "스낵컬처 최적화 & 트렌디 비주얼",
      worth: "Value: 3.5x (글로벌 독자 확장)",
      visualColor: "bg-emerald-100 border-emerald-300 text-emerald-800",
      accentBg: "from-emerald-400 to-teal-500",
      stats: { readerMatch: "몰입도 높은 컷 분할", keyConcept: "Visual DNA" }
    },
    drama: {
      title: "3단계: 영상 미디어 확장 (K-Drama / OTT)",
      desc: "배우의 연기와 시청각 연출을 극대화하여 대중적 신드롬을 발생시킵니다. 트렌디한 '필코노미(Feel-conomy)' 감정 가치가 폭발하는 순간입니다.",
      badge: "필코노미 폭발 & 주류 대중화",
      worth: "Value: 12.0x (글로벌 신드롬)",
      visualColor: "bg-purple-100 border-purple-300 text-purple-800",
      accentBg: "from-purple-500 via-violet-600 to-indigo-600",
      stats: { readerMatch: "감정 소비 극대화", keyConcept: "Feel-conomy" }
    },
    game: {
      title: "4단계: 상호작용적 몰입 및 게임화",
      desc: "유저가 직접 스토리에 개입하는 양방향 비즈니스. 팬덤을 장기 소유형 고객으로 전환시키고 유저 참여형 생태계를 구축하여 IP 수명을 연장합니다.",
      badge: "양방향 몰입 & 팬덤 락인(Lock-in)",
      worth: "Value: 25.0x+ (지속가능 비즈니스)",
      visualColor: "bg-rose-100 border-rose-300 text-rose-800",
      accentBg: "from-rose-500 to-pink-600",
      stats: { readerMatch: "아바타적 몰입감", keyConcept: "Interactive IP" }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-[#7C3AED]/20 selection:text-[#7C3AED] overflow-x-hidden">
      
      {/* Welcome Intro/Splash Section */}
      <section className="relative w-full min-h-screen bg-gradient-to-br from-[#001A33] via-[#0F172A] to-[#111827] flex flex-col justify-between items-center text-white overflow-hidden px-6 py-12 md:py-16 select-none">
        {/* Soft elegant background glows */}
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-[#C9A05E]/5 rounded-full blur-[100px] md:blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] md:w-[600px] md:h-[600px] bg-[#7C3AED]/5 rounded-full blur-[110px] md:blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

        {/* Top spacer for layout balance */}
        <div className="flex-1 min-h-[30px]" />

        {/* Center Branding Content */}
        <div className="relative z-10 flex flex-col items-center justify-center max-w-3xl mx-auto text-center my-auto py-8">
          {/* Logo Mark: Combined emblem (open book + recursive L&C monogram) */}
          <div className="mb-8 md:mb-10 transform hover:scale-105 transition-transform duration-500">
            <svg className="w-24 h-24 md:w-32 md:h-32 text-[#C9A05E]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Surrounding gold ring */}
              <circle cx="50" cy="50" r="46" stroke="#C9A05E" strokeWidth="0.75" strokeDasharray="4 4" className="opacity-60" />
              <circle cx="50" cy="50" r="41" stroke="#C9A05E" strokeWidth="0.5" className="opacity-30" />
              
              {/* Outer Book Outline */}
              <path d="M50 80C38 73 20 73 8 78V22C20 17 38 17 50 24C62 17 80 17 92 22V78C80 73 62 73 50 80Z" stroke="#C9A05E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Center spine */}
              <path d="M50 24V80" stroke="#C9A05E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Inner soft lines representing pages */}
              <path d="M14 28C24 24 38 24 46 29" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-60" />
              <path d="M86 28C76 24 62 24 54 29" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-60" />
              <path d="M14 34C24 30 38 30 46 35" stroke="#C9A05E" strokeWidth="0.75" strokeLinecap="round" className="opacity-40" />
              <path d="M86 34C76 30 62 30 54 35" stroke="#C9A05E" strokeWidth="0.75" strokeLinecap="round" className="opacity-40" />
              <path d="M14 70C24 66 38 66 46 71" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-60" />
              <path d="M86 70C76 66 62 66 54 71" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-60" />

              {/* Monogram Calligraphy Letters overlapping: "L & C" */}
              {/* Elegant Cursive 'L' on the left page */}
              <path d="M38 34 C38 30, 28 30, 26 36 C24 42, 25 57, 36 57 C40 57, 42 53, 42 49" stroke="#C9A05E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Elegant Cursive 'C' on the right page */}
              <path d="M74 36 C74 30, 64 30, 60 36 C56 42, 56 57, 68 57 C74 57, 76 53, 76 49" stroke="#C9A05E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Overlaying Elegant Ampersand '&' in the center spine */}
              <path d="M52 51 C54 48, 55 45, 52 41 C49 37, 45 39, 47 43 C49 47, 56 49, 58 45" stroke="#C9A05E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Brand Typography */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.25em] mb-6 md:mb-8 text-[#C9A05E] font-serif uppercase selection:bg-white/15">
            Lit-Cult & Co.
          </h1>

          {/* Brand Meaning Explanation Text (Simple & Editorial) */}
          <div className="flex flex-col items-center">
            <p className="text-[14px] md:text-[16px] text-[#E0E0E0] tracking-[2px] font-light font-sans uppercase mb-6 md:mb-8">
              Literature, Culture, and Contents Company.
            </p>
            <p className="text-[13px] md:text-[14px] text-[#A0A0B0] leading-[1.8] max-w-[620px] mx-auto font-sans font-light px-4 md:px-0">
              우리가 사랑하는 콘텐츠의 이면을 탐색합니다. 인문학적 비평(Literature)과 대중문화 트렌드(Culture)를 비즈니스적 가치로 연결하는 콘텐츠 기획자(Contents Company)로서의 시선을 담은 공간입니다.
            </p>
          </div>
        </div>

        {/* Pure CSS Minimal Bottom Scroll Guide Component */}
        <div 
          onClick={() => {
            document.getElementById('about-header')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="relative z-10 flex flex-col items-center cursor-pointer group mt-auto pt-6 pb-2"
        >
          <span className="text-[10px] md:text-[11px] text-[#C9A05E] tracking-[0.25em] font-light uppercase transition-all duration-300 group-hover:text-white/95">
            SCROLL DOWN
          </span>
          <div className="w-[1px] h-[50px] bg-gradient-to-b from-[#C9A05E]/60 to-transparent mt-4 relative overflow-hidden">
            {/* Elegant falling dash animation using standard keyframes style inside tailwind */}
            <div className="absolute top-0 left-0 w-full h-[15px] bg-[#C9A05E] animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
        </div>
      </section>

      {/* Dynamic Magazine Grid Header */}
      <header id="about-header" className="border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1E3A8A] to-[#7C3AED] flex items-center justify-center text-white font-sans text-lg font-bold shadow-sm" style={{ letterSpacing: '1px' }}>
              L
            </span>
            <div>
              <span className="text-[#1E3A8A] text-base md:text-lg block leading-none font-sans font-bold" style={{ letterSpacing: '1px' }}>
                Lit-Cult & Co.
              </span>
              <span className="font-mono text-[9px] text-[#1E3A8A]/70 uppercase tracking-widest block mt-1">
                Literature, Culture & Contents
              </span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="index.html" className="text-sm font-medium text-[#1E3A8A] hover:text-[#7C3AED] transition-colors relative group py-2">
              기획자 소개
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#7C3AED] transition-all group-hover:w-full"></span>
            </a>
            <a href="insights.html" className="text-sm font-medium text-[#1E3A8A] hover:text-[#7C3AED] transition-colors relative group py-2">
              인사이트
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#7C3AED] transition-all group-hover:w-full"></span>
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a 
              href="mailto:yelimyeon54@gmail.com" 
              className="text-xs font-mono text-[#1E3A8A] border border-slate-300 bg-white/50 px-3 py-1.5 rounded-full hover:bg-white hover:border-[#7C3AED]/50 hover:text-[#7C3AED] transition-all flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" /> yelimyeon54@gmail.com
            </a>
          </div>
        </div>
      </header>

      {/* Main Hero & Brand Introduction Section */}
      <main id="about">
        <section className="relative min-h-[calc(100vh-4.5rem)] flex items-center py-16 md:py-24 overflow-hidden">
          
          {/* Ambient Background Graphic Gradients */}
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-tr from-[#1E3A8A]/5 to-[#7C3AED]/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#7C3AED]/5 to-[#1E3A8A]/5 rounded-full blur-3xl translate-x-1/4 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Typography & Action */}
              <div id="hero-left-content" className="lg:col-span-7 flex flex-col justify-center">
                
                {/* Floating Badge */}
                <div className="inline-flex items-center gap-2 bg-[#1E3A8A]/5 border border-[#1E3A8A]/10 text-[#1E3A8A] font-medium text-xs tracking-wider uppercase px-4 py-1.5 rounded-full w-fit mb-6 shadow-xs">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7C3AED] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7C3AED]"></span>
                  </span>
                  Humanities cross Media Planner
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0F172A] tracking-tight leading-tight md:leading-snug mb-6">
                  우리가 사랑하는 콘텐츠의 이면에는 <br className="hidden md:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E3A8A] via-[#7C3AED] to-[#7C3AED] relative">
                    시대를 관통하는 인문학적 코드
                  </span>
                  와 <br />
                  <span className="font-extrabold text-[#0F172A]">치밀한 비즈니스 전략</span>이 숨어 있습니다.
                </h1>

                {/* Subheading */}
                <h2 className="text-lg md:text-xl font-medium text-[#1E3A8A] mb-6 leading-relaxed flex items-center gap-2">
                  <span className="inline-block w-6 h-0.5 bg-[#7C3AED]"></span>
                  'Lit-Cult & Co.'의 시선으로 콘텐츠를 더 깊고 넓게 읽어내세요.
                </h2>

                {/* Brand Introduction Body Text */}
                <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl mb-8 bg-white/70 border border-slate-200/50 backdrop-blur-xs p-5 rounded-2xl shadow-xs">
                  단순한 콘텐츠 소비자를 넘어, 대중문화의 흐름을 분석하고 OSMU 비즈니스 모델의 가치를 설계하는 문화 콘텐츠 기획 및 미디어 분석 전문가의 공간입니다.
                </p>

                {/* CTA Elements */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a 
                    href="#insights"
                    onMouseEnter={() => setIsCtaHovered(true)}
                    onMouseLeave={() => setIsCtaHovered(false)}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] shadow-lg shadow-[#7C3AED]/20 active:scale-98 transition-all duration-300 text-center relative overflow-hidden"
                  >
                    <span>인사이트 탐색하기</span>
                    <motion.span
                      animate={{ x: isCtaHovered ? 4 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </a>

                  <a 
                    href="#contact-modal" 
                    onClick={(e) => {
                      e.preventDefault();
                      alert("문의 및 협업 제안은 yelimyeon54@gmail.com 메일 주소로 편하게 연락주시면 신속하게 답변해 드립니다! 고맙습니다.");
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-[#1E3A8A] bg-white border border-slate-300 hover:border-[#1E3A8A]/50 hover:bg-slate-50 transition-all duration-200 text-center"
                  >
                    <Briefcase className="w-4.5 h-4.5" />
                    <span>기획·칼럼 문의</span>
                  </a>
                </div>

                {/* Quick Academic & Trend Stats */}
                <div className="grid grid-cols-3 gap-4 mt-12 border-t border-slate-200/80 pt-8 max-w-lg">
                  <div>
                    <span className="block text-2xl font-extrabold text-[#0F172A] font-mono">100%</span>
                    <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider block mt-1">인문 서사 분석</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-extrabold text-[#7C3AED] font-mono">OSMU</span>
                    <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider block mt-1">밸류체인 구축</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-extrabold text-[#1E3A8A] font-mono">TREND</span>
                    <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider block mt-1">대중 트렌드 리포트</span>
                  </div>
                </div>

              </div>
              
              {/* Right Column: Sophisticated Graphic Playground (Humanities cross Media) */}
              <div id="hero-right-visual" className="lg:col-span-5 relative flex flex-col justify-center">
                
                {/* Visual frame container */}
                <div className="relative bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xl shadow-slate-200/50 backdrop-blur-md overflow-hidden">
                  
                  {/* Decorative window upper bar */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-400 block" />
                      <span className="w-3 h-3 rounded-full bg-amber-400 block" />
                      <span className="w-3 h-3 rounded-full bg-emerald-400 block" />
                    </div>
                    <span className="font-mono text-2xs text-[#1E3A8A] bg-[#1E3A8A]/5 px-2.5 py-1 rounded-md font-semibold tracking-wider">
                      INTERACTIVE OSMU MAP
                    </span>
                  </div>

                  {/* Graphic Headline inside frame */}
                  <div className="mb-4">
                    <div className="flex items-center gap-1 text-[#7C3AED] text-xs font-semibold mb-1">
                      <Layers className="w-3.5 h-3.5" /> HUMANITIES COLLIDE MEDIA
                    </div>
                    <p className="text-xs text-slate-500">
                      콘텐츠 기획자가 설계하는 2차 원천 IP 사업화 모델 시뮬레이션. 아래 각 미디어 형태를 눌러 가치 증폭(Value Expansion)을 확인해 보세요.
                    </p>
                  </div>

                  {/* Custom Tab UI */}
                  <div className="grid grid-cols-4 gap-1.5 bg-[#F1F5F9] p-1 rounded-xl mb-4">
                    {(['novel', 'webtoon', 'drama', 'game'] as const).map((tab) => {
                      const icons = {
                        novel: <BookOpen className="w-3.5 h-3.5" />,
                        webtoon: <Layers className="w-3.5 h-3.5" />,
                        drama: <Tv className="w-3.5 h-3.5" />,
                        game: <Gamepad2 className="w-3.5 h-3.5" />
                      };
                      const labels = {
                        novel: "원작",
                        webtoon: "웹툰",
                        drama: "OTT/영상",
                        game: "게임"
                      };
                      const isActive = activeMediaTab === tab;
                      return (
                        <button
                          key={tab}
                          onClick={() => setActiveMediaTab(tab)}
                          className={`flex flex-col items-center gap-1 py-2 px-1.5 rounded-lg text-2xs font-semibold transition-all ${
                            isActive 
                              ? 'bg-white text-[#7C3AED] shadow-xs border border-slate-100' 
                              : 'text-slate-600 hover:bg-white/40 hover:text-slate-900'
                          }`}
                        >
                          {icons[tab]}
                          <span>{labels[tab]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Visual Card showing humanistic and marketing insights */}
                  <div className="relative min-h-[220px] bg-slate-50 rounded-2xl border border-slate-150 p-5 flex flex-col justify-between overflow-hidden">
                    
                    {/* Glowing effect inside card */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-[#7C3AED]/10 to-transparent pointer-events-none" />
                    
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeMediaTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col h-full justify-between"
                      >
                        <div>
                          {/* Step Badge */}
                          <div className="flex items-center justify-between mb-3">
                            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${osmuSteps[activeMediaTab].visualColor}`}>
                              {osmuSteps[activeMediaTab].badge}
                            </span>
                            <span className="font-mono text-2xs font-bold text-[#7C3AED]">
                              {osmuSteps[activeMediaTab].worth}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-[#0F172A] mb-1.5 flex items-center gap-1.5">
                            {osmuSteps[activeMediaTab].title}
                          </h3>
                          <p className="text-2xs md:text-xs text-slate-600 leading-relaxed mb-4">
                            {osmuSteps[activeMediaTab].desc}
                          </p>
                        </div>

                        {/* Interactive dynamic sub stats row */}
                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200/60 bg-white/40 -mx-5 -mb-5 px-5 py-4 rounded-b-2xl">
                          <div className="bg-white/80 p-2.5 rounded-lg border border-slate-100 flex items-center gap-2">
                            <Heart className="w-4 h-4 text-rose-500 fill-rose-100 shrink-0" />
                            <div>
                              <span className="block text-[8px] text-slate-400 font-medium">소비 심리 타겟팅</span>
                              <span className="block text-[10px] font-semibold text-slate-700">{osmuSteps[activeMediaTab].stats.readerMatch}</span>
                            </div>
                          </div>
                          <div className="bg-white/80 p-2.5 rounded-lg border border-slate-100 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-[#7C3AED] shrink-0" />
                            <div>
                              <span className="block text-[8px] text-slate-400 font-medium">분석 키워드</span>
                              <span className="block text-[10px] font-semibold text-slate-700">{osmuSteps[activeMediaTab].stats.keyConcept}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Flow Connection Lines Decoration representing Multi Use network */}
                  <div className="mt-4 flex items-center justify-between text-2xs text-slate-400 font-mono border-t border-slate-100 pt-3">
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3 text-[#1E3A8A]" />
                      OSMU 밸류 로드맵
                    </span>
                    <span className="text-slate-300">············</span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3 h-3 text-red-500" />
                      IP 이윤 가치 극대화
                    </span>
                  </div>

                </div>

                {/* Overset premium floating card: "시너지 공식" */}
                <div className="absolute -bottom-6 -left-6 bg-[#0F172A] text-white p-4.5 rounded-2xl border border-slate-800 shadow-xl max-w-xs hidden sm:block">
                  <div className="flex items-start gap-3">
                    <div className="bg-[#7C3AED]/20 p-2 rounded-lg text-[#7C3AED] shrink-0 border border-[#7C3AED]/30">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Cultural Formula</span>
                      <h4 className="text-xs font-bold mb-1 text-slate-100">"인문학 서사 × 현대 트렌드"</h4>
                      <p className="text-[11px] text-slate-300 leading-normal">
                        흥행하는 원작을 2차, 3차 창작물로 폭발시키는 성공 방정식은 변하지 않는 심층 원리와 다변화하는 비즈니스 구조에 있습니다.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Section 2: Insight Portfolio Grid */}
        <section id="insights" className="py-20 bg-white border-t border-b border-slate-200 relative overflow-hidden">
          {/* Subtle geometric dot pattern in background to emphasize professional workspace atmosphere */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: `radial-gradient(#7C3AED 1.5px, transparent 1.5px)`,
            backgroundSize: '24px 24px'
          }} />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 text-[#7C3AED] text-xs font-bold tracking-widest uppercase mb-2 font-mono">
                  <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full" />
                  Insight Portfolio
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                  시선 인사이트 (Insight Portfolio)
                </h2>
                <p className="text-slate-500 text-xs md:text-sm mt-2 max-w-2xl leading-relaxed">
                  인문학적 사유와 데이터 비즈니스 감각의 결합을 통해 도출한 대중문화 크리틱, 트렌드 분석, 공간 기획 콘텐츠를 소개합니다.
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className="text-2xs font-mono text-slate-400 bg-slate-50 border border-slate-150 px-3 py-1 rounded-full font-medium">
                  총 3개의 대표 연구 수록
                </span>
              </div>
            </div>

            {/* Grid Cards Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Card 1: Humanities & Critique */}
              <motion.a
                href="humanities.html"
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-lg hover:border-[#7C3AED]/40 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden text-left"
              >
                {/* Visual Accent Top Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-300 to-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Category Tag */}
                  <span className="inline-block bg-[#7C3AED] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md mb-4 shadow-sm">
                    Humanities & Critique
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0F172A] mb-3 group-hover:text-[#7C3AED] transition-colors leading-snug">
                    소비 트렌드와 감성: 필코노미(Feel-conomy)가 이끄는 현대 콘텐츠 시장
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6">
                    대중문화 현상 뒤에 숨겨진 인문학적 감성과 사회적 맥락을 치밀하게 추적하는 분석 칼럼입니다.
                  </p>
                </div>

                {/* Card Footer interactive elements: "Read Article" Style */}
                <div className="border-t border-slate-100 pt-4 mt-auto flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-[#7C3AED] transition-all group-hover:translate-x-1 duration-200">
                    아티클 읽기 (Read Article) &rarr;
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#7C3AED]/5 flex items-center justify-center border border-[#7C3AED]/10 group-hover:bg-[#7C3AED] group-hover:text-white transition-all duration-200">
                    <BookOpen className="w-4 h-4 text-[#7C3AED] group-hover:text-white transition-all" />
                  </span>
                </div>
              </motion.a>

              {/* Card 2: Media & Business */}
              <motion.a
                href="osmu.html"
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-lg hover:border-[#7C3AED]/40 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden text-left"
              >
                {/* Visual Accent Top Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-300 to-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Category Tag */}
                  <span className="inline-block bg-[#7C3AED] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md mb-4 shadow-sm">
                    Media & Business
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0F172A] mb-3 group-hover:text-[#7C3AED] transition-colors leading-snug">
                    웹툰에서 애니메이션·드라마까지: '유미의 세포들' 고도화된 OSMU 전략과 성공 요인 분석
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6">
                    하나의 강력한 IP가 미디어 경계를 넘나들며 비즈니스 가치를 극대화하는 구조를 파헤친 리포트입니다.
                  </p>
                </div>

                {/* Card Footer interactive elements: "Read Article" Style */}
                <div className="border-t border-slate-100 pt-4 mt-auto flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-[#7C3AED] transition-all group-hover:translate-x-1 duration-200">
                    아티클 읽기 (Read Article) &rarr;
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#7C3AED]/5 flex items-center justify-center border border-[#7C3AED]/10 group-hover:bg-[#7C3AED] group-hover:text-white transition-all duration-200">
                    <TrendingUp className="w-4 h-4 text-[#7C3AED] group-hover:text-white transition-all" />
                  </span>
                </div>
              </motion.a>

              {/* Card 3: Project & Practice */}
              <motion.a
                href="project.html"
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-lg hover:border-[#7C3AED]/40 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden text-left"
              >
                {/* Visual Accent Top Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-300 to-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Category Tag */}
                  <span className="inline-block bg-[#7C3AED] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md mb-4 shadow-sm">
                    Project & Practice
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0F172A] mb-3 group-hover:text-[#7C3AED] transition-colors leading-snug">
                    현실에 구현된 가상 세계관 : 명탐정 코난 IP의 오프라인 공간 서사 연출 프로젝트
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6">
                    애니메이션 IP를 오프라인 타임라인에 완벽하게 이식한 몰입형 경험 설계. 총괄 디렉팅부터 암전·사이렌을 활용한 시각적 공간 연출, 고도화된 첩자 시스템 규칙 설계 전반을 기록한 기획서입니다.
                  </p>
                </div>

                {/* Card Footer interactive elements: "Read Article" Style */}
                <div className="border-t border-slate-100 pt-4 mt-auto flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-[#7C3AED] transition-all group-hover:translate-x-1 duration-200">
                    아티클 읽기 (Read Article) &rarr;
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#7C3AED]/5 flex items-center justify-center border border-[#7C3AED]/10 group-hover:bg-[#7C3AED] group-hover:text-white transition-all duration-200">
                    <Layers className="w-4 h-4 text-[#7C3AED] group-hover:text-white transition-all" />
                  </span>
                </div>
              </motion.a>

            </div>
          </div>
        </section>

        {/* Section 3: About Planner */}
        <section id="about-planner" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Elegant Professional Profile Placeholder */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm">
                  
                  {/* Outer glowing border and background effect */}
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#1E3A8A] via-[#7C3AED] to-rose-400 rounded-3xl blur-md opacity-32" />
                  
                  {/* Profile Card Container */}
                  <div className="relative bg-white border border-slate-200 rounded-3xl p-6.5 shadow-xl">
                    
                    {/* Decorative grid design on background */}
                    <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
                      backgroundImage: `radial-gradient(#1E3A8A 1px, transparent 1px)`,
                      backgroundSize: '16px 16px'
                    }} />

                    {/* Sophisticated Gold Monogram Branding Box in Dark Navy (#001A33) */}
                    <div className="relative aspect-square w-full rounded-2xl bg-[#001A33] flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl p-10 group border border-[#C9A05E]/10">
                      
                      {/* Subtle elegant gold accent inner border */}
                      <div className="absolute inset-3 border border-[#C9A05E]/10 rounded-xl pointer-events-none" />
                      
                      {/* Logo Assembly: centered, icon left, title right */}
                      <div className="flex items-center justify-center gap-5 mb-7 select-none group-hover:scale-103 transition-transform duration-300">
                        <svg className="w-12 h-12 shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Soft surrounding gold glow pattern */}
                          <circle cx="50" cy="50" r="45" stroke="#C9A05E" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-40" />
                          
                          {/* Outer Book Outline */}
                          <path d="M50 80C38 73 20 73 8 78V22C20 17 38 17 50 24C62 17 80 17 92 22V78C80 73 62 73 50 80Z" stroke="#C9A05E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          
                          {/* Center spine */}
                          <path d="M50 24V80" stroke="#C9A05E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          
                          {/* Inner soft lines representing pages */}
                          <path d="M14 28C24 24 38 24 46 29" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-50" />
                          <path d="M86 28C76 24 62 24 54 29" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-50" />
                          <path d="M14 70C24 66 38 66 46 71" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-50" />
                          <path d="M86 70C76 66 62 66 54 71" stroke="#C9A05E" strokeWidth="1" strokeLinecap="round" className="opacity-50" />

                          {/* Monogram Calligraphy Letters overlapping: "L & C" */}
                          {/* Elegant Cursive 'L' on the left page */}
                          <path d="M38 34 C38 30, 28 30, 26 36 C24 42, 25 57, 36 57 C40 57, 42 53, 42 49" stroke="#C9A05E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                          
                          {/* Elegant Cursive 'C' on the right page */}
                          <path d="M74 36 C74 30, 64 30, 60 36 C56 42, 56 57, 68 57 C74 57, 76 53, 76 49" stroke="#C9A05E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                          
                          {/* Overlaying Elegant Ampersand '&' in the center spine */}
                          <path d="M52 51 C54 48, 55 45, 52 41 C49 37, 45 39, 47 43 C49 47, 56 49, 58 45" stroke="#C9A05E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-2xl md:text-3xl font-extrabold font-sans tracking-wide" style={{ color: '#C9A05E', letterSpacing: '1px' }}>
                          Lit-Cult & Co.
                        </span>
                      </div>
                      
                      {/* Subtitle centered below */}
                      <div className="w-full text-center border-t border-[#C9A05E]/20 pt-4.5">
                        <span className="block font-sans uppercase tracking-[2px] font-medium text-[11px]" style={{ color: '#C9A05E' }}>
                          PRIMARY PORTFOLIO ARCHIVE
                        </span>
                      </div>
                    </div>

                    {/* Meta information tags */}
                    <div className="mt-5 space-y-3.5">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <span className="text-2xs text-slate-400 font-mono">AFFILIATION</span>
                        <span className="text-xs font-bold text-[#7C3AED]">문학문화콘텐츠학과</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <span className="text-2xs text-slate-400 font-mono">CORE IDENTITY</span>
                        <span className="text-xs font-bold text-[#7C3AED]">문화 콘텐츠 기획자 (Content Planner)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xs text-slate-400 font-mono">STATUS</span>
                        <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                          제안 수신 가능
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Right Column: Narrative Biography & Skills Badge Grid */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Title badge */}
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-[#7C3AED]/5 border border-[#7C3AED]/10 text-[#7C3AED] font-bold text-2xs tracking-wider uppercase px-3 py-1 rounded-md mb-2">
                    <Award className="w-3.5 h-3.5 text-[#7C3AED]" /> Cult Planner Profile
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                    문화 콘텐츠 기획자 (Cultural Content Planner)
                  </h2>
                </div>

                {/* Profile Name & Short statement */}
                <div className="space-y-3 border-l-3 border-[#7C3AED] pl-5">
                  <h3 className="text-xl md:text-2xl font-extrabold text-[#0F172A]">
                    연예림 <span className="text-xs md:text-sm font-mono text-slate-400 font-normal tracking-wide">(Yeon Ye-rim)</span>
                  </h3>
                  <p className="text-[#7C3AED] text-sm md:text-base font-medium leading-relaxed">
                    “철저한 이야기 비평력은 융복합 미디어 전략의 성공을 예측하는 가장 스마트한 데이터가 됩니다.”
                  </p>
                </div>

                {/* Detailed Biography Text */}
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed text-justify bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                  문학문화콘텐츠학을 전공하며 인문학적 텍스트 비평력과 대중문화 시장을 관통하는 OSMU 트렌드 분석 능력을 융합합니다. 학과 학생회 기획운영국장(국장)으로서 대규모 오프라인 프로젝트의 총괄 연출 및 심리 규칙 설계를 성공적으로 이끌어낸 실전형 콘텐츠 기획자입니다.
                </p>

                {/* Skill Badges Block */}
                <div className="space-y-3">
                  <span className="text-2xs font-mono text-slate-400 block uppercase tracking-wider">SKILL KEYWORDS & CAPABILITIES</span>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {[
                      "#인문학적_텍스트_비평",
                      "#OSMU_콘텐츠_전략",
                      "#트렌드_리서치",
                      "#오프라인_공간_서사_연출"
                    ].map((badge, idx) => (
                      <span 
                        key={idx} 
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#7C3AED]/20 hover:border-[#7C3AED] text-[#7C3AED] font-semibold text-xs rounded-xl shadow-2xs hover:shadow-sm transition-all"
                      >
                        <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full shrink-0" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Engagement / Contact trigger bar */}
                <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4.5 h-4.5 text-slate-400" />
                    <span className="text-2xs text-slate-500">협업 형태: 칼럼 기고, OSMU 비즈니스 컨설팅, 공간 연출 디렉팅</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Section 4: Network & Guestbook (with Newsletter footer) */}
        <section id="network-guestbook" className="py-20 bg-[#0F172A] text-white relative overflow-hidden">
          
          {/* Subtle grid visual effect on dark layout */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: `radial-gradient(white 1.5px, transparent 1.5px)`,
            backgroundSize: '24px 24px'
          }} />

          {/* Glowing element */}
          <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#7C3AED]/10 rounded-full blur-3xl translate-x-1/3 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Left Column: Newsletter subscription */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-block bg-[#7C3AED]/20 text-[#C084FC] border border-[#7C3AED]/30 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md mb-2 bg-indigo-950/40">
                    WEEKLY INSIGHT DELIVERED
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                    트렌드 리포트 구독하기
                  </h3>
                  <p className="text-slate-300 text-xs md:text-sm mt-2 leading-relaxed">
                    치밀한 OSMU 성공 사례 분석과 최신 문화 소비 트렌드 인사이트를 메일함으로 받아보세요.
                  </p>
                </div>

                {/* Interactive Form for Subscription */}
                {!isSubscribed ? (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <div className="relative">
                      <input 
                        type="email" 
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="이메일 주소를 입력하세요" 
                        className="w-full bg-slate-900/80 border border-slate-700/80 focus:border-[#7C3AED] text-sm text-white placeholder-slate-500 rounded-xl px-4.5 py-4 focus:ring-1 focus:ring-[#7C3AED] focus:outline-none transition-all pr-32"
                        required
                      />
                      <button 
                        type="submit"
                        className="absolute right-2 top-2 bottom-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-bold text-white px-5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>구독 신청</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      * 기재하신 메일 정보는 오직 매주 월요일 트렌드 소식지 전송용도로만 활용되며, 언제든 구독 취소가 가능합니다.
                    </p>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-start gap-3.5 text-emerald-300"
                  >
                    <Check className="w-5 h-5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-xs">구독 등록이 완제 처리되었습니다!</h4>
                      <p className="text-[11px] text-slate-300 mt-1">
                        감사합니다. {emailInput} 계정으로 트렌디한 인문·콘텐츠 시선이 격주 정기 발행됩니다.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Sub features banner */}
                <div className="bg-slate-900/50 border border-slate-800 p-4.5 rounded-xl text-2xs space-y-2">
                  <span className="font-bold text-[#C084FC] block">구독 혜택 :</span>
                  <ul className="list-disc list-inside text-slate-400 space-y-1">
                    <li>대중 문화 속 원형 분석(Archetype criticism) 독점 칼럼</li>
                    <li>OSMU 비즈니스 가치 확장 성공 케이스 스터디 슬라이드</li>
                    <li>트렌드 지표 계량화 리포트 PDF 등</li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Guestbook / Comment Form & Feed */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-block bg-[#7C3AED]/20 text-[#C084FC] border border-[#7C3AED]/30 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md mb-2 font-mono bg-indigo-950/40">
                    NEIGHBORHOOD NETWORK
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                    커넥트 & 방명록 (Connect)
                  </h3>
                  <p className="text-slate-300 text-xs md:text-sm mt-2 leading-relaxed">
                    기획자 연예림의 시선과 인사이트에 공감하신 분들의 소중한 한 마디를 기다립니다.
                  </p>
                </div>

                {/* Form to leave a message */}
                <form onSubmit={handleAddComment} className="space-y-3.5 bg-slate-900/40 border border-slate-800 p-5 rounded-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      placeholder="이름 (직함)" 
                      className="bg-slate-950 border border-slate-800 focus:border-[#7C3AED] text-xs text-white placeholder-slate-500 rounded-lg p-3 w-full focus:outline-none transition-all"
                      required
                    />
                    <input 
                      type="text" 
                      value={commentAffiliation}
                      onChange={(e) => setCommentAffiliation(e.target.value)}
                      placeholder="소속 (예: 상호명 또는 학교명)" 
                      className="bg-slate-950 border border-slate-800 focus:border-[#7C3AED] text-xs text-white placeholder-slate-500 rounded-lg p-3 w-full focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <textarea 
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="따뜻한 피드백이나 협업 응원 메시지를 작성해 주세요." 
                      className="bg-slate-950 border border-slate-800 focus:border-[#7C3AED] text-xs text-white placeholder-slate-500 rounded-lg p-3 w-full focus:outline-none transition-all resize-none"
                      required
                    />
                  </div>
                  <div className="flex justify-end">
                    <button 
                      type="submit"
                      className="bg-[#7C3AED] hover:bg-[#6D28D9] font-bold text-xs text-white px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-98 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>메시지 남기기</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>

                {/* Scrolling Feed of Comments */}
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {guestbookList.map((msg) => (
                    <div key={msg.id} className="bg-slate-900/50 border border-slate-800/80 p-4.5 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-2xs text-slate-400">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-200">{msg.name}</span>
                          <span className="text-slate-500">|</span>
                          <span className="text-[#C084FC]">{msg.affiliation}</span>
                        </div>
                        <span className="font-mono text-slate-500">{msg.date}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Footer containing clear brand design system with Deep Charcoal background */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-12 px-6 text-white text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#1E3A8A] to-[#7C3AED] flex items-center justify-center text-white font-sans text-base font-bold" style={{ letterSpacing: '1px' }}>
              L
            </span>
            <span className="text-base font-bold tracking-wider font-sans text-white" style={{ letterSpacing: '1px' }}>Lit-Cult & Co.</span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <a href="mailto:yelimyeon54@gmail.com" className="hover:text-white transition-all flex items-center gap-1.5 border-r border-slate-800 pr-5">
              <Mail className="w-3.5 h-3.5 text-[#7C3AED]" /> yelimyeon54@gmail.com
            </a>
            <a href="#about-planner" className="hover:text-white transition-all border-r border-slate-800 pr-5">
              기획자 소개
            </a>
            <a href="#insights" className="hover:text-white transition-all">
              시선 인사이트
            </a>
          </div>

          <div className="border-t border-slate-800/80 w-full pt-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© 2026 Lit-Cult & Co. All Rights Reserved. Designed for Cultural Content Brilliance.</span>
            <span className="font-mono text-[10px] text-slate-600">LITERATURE & CULTURAL CONTENTS' INSIGHT PORTFOLIO v2.0</span>
          </div>
        </div>
      </footer>

      {/* Interactive Detail Modal / Drawer for Research Portfolio Items */}
      <AnimatePresence>
        {selectedPortfolio && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPortfolio(null)}
              className="absolute inset-0 bg-[#0F172A]/70 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
              className="bg-[#F8FAFC] border border-slate-200 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[90vh] md:max-h-[85vh] text-[#0F172A]"
            >
              
              {/* Headline block */}
              <div className="p-6 md:p-8 bg-[#0F172A] text-white border-b border-slate-700 relative">
                <button
                  onClick={() => setSelectedPortfolio(null)}
                  className="absolute top-6 right-6 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all"
                  aria-label="닫기"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="inline-block bg-[#7C3AED] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md mb-3">
                  {selectedPortfolio.category}
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold tracking-tight pr-10 leading-snug">
                  {selectedPortfolio.title}
                </h3>
              </div>

              {/* Scrollable Main Area */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
                
                {/* Intro Core Summary */}
                <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs">
                  <h4 className="text-xs uppercase tracking-wider text-[#1E3A8A] font-bold mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#7C3AED]" /> 핵심 인사이트 요약
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {selectedPortfolio.details.intro}
                  </p>
                </div>

                {/* Main Articles Sections */}
                <div className="space-y-5">
                  {selectedPortfolio.details.sections.map((section, idx) => (
                    <div key={idx} className="border-l-2 border-[#7C3AED] pl-4 space-y-2">
                      <h5 className="text-sm font-bold text-[#0F172A]">{section.subtitle}</h5>
                      <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{section.text}</p>
                    </div>
                  ))}
                </div>

                {/* Analytical Stats Panel */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {selectedPortfolio.details.stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex flex-col justify-center">
                      <span className="text-[10px] text-slate-400 font-mono tracking-wider block uppercase">{stat.label}</span>
                      <span className="text-lg md:text-xl font-black text-[#1E3A8A] mt-1">{stat.val}</span>
                    </div>
                  ))}
                </div>

                {/* Tags Section */}
                <div className="pt-2">
                  <span className="text-2xs font-mono text-slate-400 block mb-2 uppercase tracking-widest">Key Metrix & Tags</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedPortfolio.details.keywords.map((tag, idx) => (
                      <span key={idx} className="text-2xs font-medium text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/20 px-3 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal Footer actions */}
              <div className="p-6 border-t border-slate-100 bg-white/80 backdrop-blur-md flex items-center justify-between">
                <span className="text-2xs text-slate-400">
                  Lit-Cult & Co. · Research Portfolio
                </span>
                <button
                  onClick={() => setSelectedPortfolio(null)}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs text-[#1E3A8A] hover:text-[#7C3AED] bg-slate-50 border border-slate-200 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/5 transition-all cursor-pointer"
                >
                  리서치 닫기
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
