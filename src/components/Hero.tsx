import { Sparkles } from 'lucide-react';

interface HeroProps {
  completedCount: number;
  totalCount: number;
  onContinue: () => void;
}

export default function Hero({ completedCount, totalCount, onContinue }: HeroProps) {
  return (
    <div className="relative pt-16 pb-20 px-6 md:px-12 bg-gradient-to-br from-[#EBF2F7] via-[#E1ECF4] to-[#F5F8FC] overflow-hidden border-b border-gray-200/80">
      {/* Absolute rich background decorations with grids, waves, nodes, and blueprints */}
      <div 
        className="absolute top-0 right-0 w-full h-full opacity-70 pointer-events-none z-0" 
        style={{ 
          backgroundImage: `
            radial-gradient(circle at 80% 20%, rgba(216, 228, 240, 0.85) 0%, transparent 60%), 
            radial-gradient(circle at 15% 80%, rgba(226, 238, 248, 0.9) 0%, transparent 55%),
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.75) 0%, transparent 70%)
          ` 
        }}
      ></div>

      {/* Decorative Blueprint Grid background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06] z-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3B6991" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Rich curved wave elements in background */}
      <svg className="absolute bottom-0 inset-x-0 w-full h-40 pointer-events-none opacity-40 z-0" viewBox="0 0 1440 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,96 C240,112 480,128 720,112 C960,96 1200,48 1440,32 L1440,160 L0,160 Z" fill="url(#wave-gradient-1)" />
        <path d="M0,48 C280,96 560,32 840,64 C1120,96 1280,64 1440,48 L1440,160 L0,160 Z" fill="url(#wave-gradient-2)" opacity="0.5" />
        <defs>
          <linearGradient id="wave-gradient-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DFECF5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#D5E4F0" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="wave-gradient-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6EEF4" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#DDEAF3" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Background connecting node networks to make background complex and evidence-driven */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-55 z-0" xmlns="http://www.w3.org/2000/svg">
        {/* Connection lines */}
        <line x1="8%" y1="15%" x2="22%" y2="25%" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="22%" y1="25%" x2="14%" y2="55%" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="14%" y1="55%" x2="5%" y2="75%" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="88%" y1="20%" x2="94%" y2="60%" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="94%" y1="60%" x2="80%" y2="85%" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3,3" />
        
        {/* Glow Nodes */}
        <circle cx="8%" cy="15%" r="5" fill="#5C8EB8" opacity="0.3" />
        <circle cx="22%" cy="25%" r="7" fill="#3B6991" opacity="0.2" />
        <circle cx="14%" cy="55%" r="6" fill="#5C8EB8" opacity="0.25" />
        <circle cx="5%" cy="75%" r="4" fill="#94A3B8" opacity="0.2" />
        <circle cx="88%" cy="20%" r="6" fill="#3B6991" opacity="0.25" />
        <circle cx="94%" cy="60%" r="5" fill="#5C8EB8" opacity="0.3" />
        <circle cx="80%" cy="85%" r="8" fill="#3B6991" opacity="0.15" />
      </svg>
      
      {/* Left bottom floating paper from the uploaded image */}
      <div className="absolute left-10 bottom-6 opacity-35 hidden lg:block pointer-events-none transform -rotate-12 z-10 transition-transform duration-500 hover:rotate-0">
        <svg width="70" height="92" viewBox="0 0 65 85" fill="none">
          <rect width="65" height="85" rx="5" fill="white" stroke="#CBD5E1" strokeWidth="1.5" className="shadow-md" />
          <line x1="12" y1="18" x2="40" y2="18" stroke="#5C8EB8" strokeWidth="3" strokeLinecap="round" />
          <line x1="12" y1="28" x2="53" y2="28" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="36" x2="48" y2="36" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="44" x2="53" y2="44" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="52" x2="35" y2="52" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="60" x2="45" y2="60" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <rect x="38" y="14" width="15" height="10" rx="1" fill="#E2E8F0" />
        </svg>
      </div>

      {/* Mid-left floating paper from the uploaded image */}
      <div className="absolute left-48 bottom-16 opacity-40 hidden lg:block pointer-events-none transform rotate-6 z-10 transition-transform duration-500 hover:rotate-12">
        <svg width="60" height="78" viewBox="0 0 55 72" fill="none">
          <rect width="55" height="72" rx="5" fill="white" stroke="#CBD5E1" strokeWidth="1.5" className="shadow-md" />
          <line x1="10" y1="15" x2="28" y2="15" stroke="#3B6991" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="10" y1="24" x2="45" y2="24" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="31" x2="40" y2="31" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="38" x2="45" y2="38" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="45" x2="30" y2="45" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="52" x2="38" y2="52" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Responsive, centered and tighter container to avoid middle blank spaces */}
      <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 lg:gap-14">
        {/* Left Column - Perfectly aligned, centered a bit more inward */}
        <div className="flex-1 text-left select-none md:max-w-lg">
          <div className="mb-2">
            <span className="text-gray-600 font-extrabold text-sm md:text-base tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" /> 
              歡迎來到
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1a365d] mb-4 tracking-tight leading-tight">
            實證醫學互動學習平台
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 font-semibold mb-8 leading-relaxed">
            透過實際案例與沉浸式互動工具，從零開始輕鬆掌握 <strong>EBM (Evidence-Based Medicine)</strong> 核心精髓與文獻檢索技能！
          </p>
          
          <button 
            type="button"
            onClick={onContinue}
            className="bg-[#3B6991] hover:bg-[#2C4E6D] active:scale-95 text-white font-extrabold py-3.5 px-9 rounded-full shadow-lg shadow-blue-900/10 hover:shadow-xl transition-all text-center text-sm md:text-base tracking-widest cursor-pointer border border-[#4E7FA5]"
          >
            立即開始測驗
          </button>
        </div>
        
        {/* Right Column - Hand-crafted stunning high-definition SVG replication of the uploaded design */}
        <div className="w-full md:w-[460px] h-[280px] flex items-center justify-center shrink-0 relative">
          <svg width="100%" height="100%" viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
            {/* Soft background glow circles under the scene */}
            <circle cx="280" cy="140" r="100" fill="#E8F4FC" opacity="0.5" />
            
            {/* The Wooden Work Table Surface from the image (warm beige oval) */}
            <ellipse cx="260" cy="225" rx="190" ry="32" fill="#F4E8D7" stroke="#E6D3B8" strokeWidth="1.5" />
            <ellipse cx="260" cy="228" rx="180" ry="24" fill="#EEDCC5" opacity="0.9" />

            {/* Dotted connection network between floating elements */}
            <line x1="335" y1="50" x2="415" y2="70" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="335" y1="50" x2="370" y2="120" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="415" y1="70" x2="370" y2="120" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="280" y1="130" x2="335" y2="50" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="280" y1="130" x2="415" y2="70" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="280" y1="130" x2="370" y2="120" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,3" />

            {/* FLOATING NODE 1: Document node (Top-Center-Right) */}
            <g className="transform hover:scale-105 transition-all duration-300">
              <circle cx="335" cy="50" r="18" fill="white" stroke="#CBD5E1" strokeWidth="1.5" className="shadow-sm" />
              {/* Mini document icon */}
              <rect x="328" y="42" width="14" height="17" rx="1" fill="#E2E8F0" />
              <rect x="331" y="45" width="8" height="1" fill="#94A3B8" />
              <rect x="331" y="48" width="8" height="1" fill="#94A3B8" />
              <rect x="331" y="51" width="5" height="1" fill="#94A3B8" />
              <rect x="331" y="54" width="8" height="1" fill="#94A3B8" />
            </g>

            {/* FLOATING NODE 2: Statistics Chart node (Top-Right) */}
            <g className="transform hover:scale-105 transition-all duration-300">
              <circle cx="415" cy="70" r="18" fill="white" stroke="#CBD5E1" strokeWidth="1.5" className="shadow-sm" />
              {/* Mini chart card */}
              <rect x="407" y="62" width="16" height="16" rx="2" fill="#E2E8F0" />
              <path d="M410 74 L413 70 L416 72 L420 66" stroke="#5C8EB8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="410" cy="74" r="1" fill="#5C8EB8" />
              <circle cx="413" cy="70" r="1" fill="#5C8EB8" />
              <circle cx="416" cy="72" r="1" fill="#5C8EB8" />
              <circle cx="420" cy="66" r="1" fill="#5C8EB8" />
            </g>

            {/* FLOATING NODE 3: Speech Bubble / Message node (Right-Center) */}
            <g className="transform hover:scale-105 transition-all duration-300">
              <circle cx="370" cy="120" r="18" fill="white" stroke="#CBD5E1" strokeWidth="1.5" className="shadow-sm" />
              {/* Speech bubble icon */}
              <rect x="362" y="112" width="16" height="12" rx="2" fill="#CBD5E1" />
              <path d="M366 124 L368 127 L371 124" fill="#CBD5E1" />
              <circle cx="366" cy="118" r="1" fill="white" />
              <circle cx="370" cy="118" r="1" fill="white" />
              <circle cx="374" cy="118" r="1" fill="white" />
            </g>

            {/* TEXTBOOK STACK on the left side of table (one blue, one brown) */}
            <g className="transform hover:-translate-y-1 transition-transform duration-350">
              {/* Bottom Book: Brown cover */}
              <path d="M205 186 L280 186 L278 198 L203 198 Z" fill="#9F785C" />
              <path d="M205 186 L280 186 L281 189 L206 189 Z" fill="#B38D71" />
              {/* White pages details */}
              <rect x="207" y="189" width="71" height="8" fill="#F8FAFC" />
              <line x1="210" y1="191" x2="275" y2="191" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="210" y1="193" x2="275" y2="193" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="210" y1="195" x2="275" y2="195" stroke="#E2E8F0" strokeWidth="1" />
              {/* Book Spine shadow/corner */}
              <path d="M203 198 C205 198 206 195 205 186 L203 186 Z" fill="#805E44" />

              {/* Top Book: Blue cover */}
              <path d="M200 172 L275 172 L273 184 L198 184 Z" fill="#427299" />
              <path d="M200 172 L275 172 L276 175 L201 175 Z" fill="#5D8EB8" />
              {/* White pages details */}
              <rect x="202" y="175" width="71" height="8" fill="#F8FAFC" />
              <line x1="205" y1="177" x2="270" y2="177" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="205" y1="179" x2="270" y2="179" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="205" y1="181" x2="270" y2="181" stroke="#E2E8F0" strokeWidth="1" />
              {/* Spine */}
              <path d="M198 184 C200 184 201 181 200 172 L198 172 Z" fill="#2E5373" />
            </g>

            {/* COFFEE MUG sitting near laptop */}
            <g className="transform hover:-translate-y-0.5 transition-transform duration-300">
              {/* Mug shadow */}
              <ellipse cx="295" cy="192" rx="10" ry="3" fill="#D6C4AD" />
              {/* Mug body */}
              <path d="M286 174 L304 174 L302 192 L288 192 Z" fill="#F1F5F9" />
              <ellipse cx="295" cy="174" rx="9" ry="2.5" fill="#E2E8F0" />
              <ellipse cx="295" cy="174" rx="7" ry="1.8" fill="#D4AF37" opacity="0.15" /> {/* coffee hint */}
              {/* Mug handle */}
              <path d="M302 178 C308 178 308 188 302 188" fill="none" stroke="#F1F5F9" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* MAIN LAPTOP - Centerpiece of the work table */}
            <g className="transform hover:-translate-y-1.5 transition-all duration-300">
              {/* Laptop base shadow */}
              <ellipse cx="360" cy="205" rx="55" ry="8" fill="#D6C4AD" />
              
              {/* Screen outer frame (blue laptop from image) */}
              <rect x="312" y="112" width="76" height="52" rx="4" fill="#2D4D6B" stroke="#1E3245" strokeWidth="1.5" />
              
              {/* Inner screen (vibrant light blue) */}
              <rect x="316" y="116" width="68" height="44" rx="2" fill="#E0EFFB" />
              
              {/* SEARCH MAGNIFYING GLASS centered on screen as shown in uploaded design */}
              <g>
                {/* White circle background inside magnifying glass */}
                <circle cx="350" cy="136" r="12" fill="white" stroke="#3B6991" strokeWidth="1.5" />
                {/* Blue lens handle */}
                <path d="M358 144 L365 151" stroke="#1E3245" strokeWidth="3" strokeLinecap="round" />
                {/* Highlight dot on the glass */}
                <circle cx="347" cy="133" r="2" fill="#A5C4E0" />
              </g>

              {/* Laptop hinge and keyboard base (trapezoid in image) */}
              <path d="M340 164 H360 V166 H340 Z" fill="#1E3245" />
              <path d="M302 165 L398 165 L412 182 L288 182 Z" fill="#3B6991" stroke="#2D4D6B" strokeWidth="1.5" strokeLinejoin="round" />
              
              {/* Keyboard keys texture */}
              <path d="M312 169 H388 M308 173 H392 M304 177 H396" stroke="#2D4D6B" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
              {/* Trackpad */}
              <rect x="340" y="178" width="20" height="3" rx="1" fill="#1E3245" opacity="0.4" />
            </g>

            {/* POTTED HOUSEPLANT on the far right of table (potted plant with custom vector leaves) */}
            <g className="transform hover:scale-103 transition-transform duration-300">
              {/* Pot shadow */}
              <ellipse cx="420" cy="198" rx="14" ry="4" fill="#D6C4AD" />
              {/* Potted grey pot */}
              <polygon points="410,164 430,164 427,196 413,196" fill="#64748B" stroke="#475569" strokeWidth="1" strokeLinejoin="round" />
              <ellipse cx="420" cy="164" rx="10" ry="2" fill="#475569" />
              {/* Plant Leaves pointing upwards gracefully, styled exactly like the uploaded image */}
              {/* Leaf 1 (Center) */}
              <path d="M420 164 C412 135 400 110 400 86 C412 110 420 135 420 164 Z" fill="#15803D" />
              {/* Leaf 2 (Right) */}
              <path d="M420 164 C434 138 444 116 444 94 C432 116 422 138 420 164 Z" fill="#16A34A" />
              {/* Leaf 3 (Left-leaning) */}
              <path d="M420 164 C414 142 405 125 385 116 C398 130 408 146 420 164 Z" fill="#14532D" />
              {/* Leaf 4 (Right-leaning) */}
              <path d="M420 164 C425 142 431 125 451 116 C438 130 428 146 420 164 Z" fill="#22C55E" />
              {/* Leaf 5 (Small center leaf) */}
              <path d="M420 164 C417 148 412 132 414 110 C419 130 421 146 420 164 Z" fill="#166534" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

