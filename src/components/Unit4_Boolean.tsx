import { useState } from 'react';
import { Edit3 } from 'lucide-react';
import Section from './Section';

interface Unit4Props {
  onComplete: (isFinished: boolean) => void;
  isCompleted: boolean;
}

export default function Unit4_Boolean({ onComplete, isCompleted }: Unit4Props) {
  const [activeTab, setActiveTab] = useState<'AND' | 'OR' | 'NOT'>('AND');
  
  // Requirement: Task 2 checkboxes start as false (not checked)
  const [selectedTerms, setSelectedTerms] = useState({ t1: false, t2: false, t3: false });
  
  const [logicAns, setLogicAns] = useState<string | null>(null);
  const [step1Passed, setStep1Passed] = useState(false);

  const handleLogicAns = (ans: string) => {
    setLogicAns(ans);
    if (ans === 'AND') {
      setStep1Passed(true);
      // If task 1 and task 2 terms are already checked, triggers finish.
      if (selectedTerms.t1 && selectedTerms.t2 && selectedTerms.t3) {
        onComplete(true);
      }
    } else {
      setStep1Passed(false);
    }
  };

  const handleTermChange = (key: 't1' | 't2' | 't3', checked: boolean) => {
    const updated = { ...selectedTerms, [key]: checked };
    setSelectedTerms(updated);
    if (step1Passed && updated.t1 && updated.t2 && updated.t3) {
      onComplete(true);
    }
  };

  return (
    <Section id="unit4" unit="第五單元" title="Boolean Logic (布林邏輯)" bg="bg-slate-50">
      <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
        <strong>布林邏輯 (Boolean Logic)</strong> 是資料庫檢索系統的靈魂。<strong>OR</strong> 用於涵蓋同義詞（擴大範圍）；<strong>AND</strong> 用於串接不同 PICO 概念（縮小範圍）；<strong>NOT</strong> 用於精準排除干擾雜訊。
      </p>
      
      <div className="space-y-6 animate-fadeIn">
        {/* 1. AND、OR、NOT 理解概念 (放置於上方) */}
        <div className="flex flex-col border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          <div className="flex border-b bg-gray-50">
            {(['AND', 'OR', 'NOT'] as const).map(tab => (
              <button 
                key={tab} 
                type="button"
                onClick={() => setActiveTab(tab)} 
                className={`flex-1 py-3 text-xs md:text-sm font-bold text-center border-b-4 transition-all ${
                  activeTab === tab 
                    ? 'border-[#3B6991] text-[#3B6991] bg-white font-black' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            <div className="w-full md:w-[55%] text-center md:text-left space-y-2">
              <h4 className="text-base md:text-lg font-black text-[#1a365d] uppercase tracking-wider">
                概念理解
              </h4>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed min-h-[48px]">
                {activeTab === 'AND' 
                  ? 'AND：概念交集。兩者條件必須同時包含，用作不同性質概念之串接與聚焦。代表縮小資料庫搜尋範圍，以求文獻同時符合兩個維度的精準聚焦。' 
                  : activeTab === 'OR' 
                    ? 'OR：概念聯集。滿足一項即可檢出，主要用作同義詞、近義詞或相關詞的擴充與全包。代表擴大檢索範圍，避免任何遺珠之憾。' 
                    : 'NOT：包含排除。過濾非必要概念，從檢索中剔除不相涉的雜訊。在實務上宜謹慎使用，避免過度排除相關研究。'}
              </p>
              <div className="pt-2 hidden md:block">
                <span className="text-[11px] font-bold text-[#3B6991] bg-blue-50 px-3 py-1.5 rounded-full inline-block">
                  語法範例：Dysmenorrhea <strong className="mx-1">{activeTab}</strong> Ginger extract
                </span>
              </div>
            </div>
            
            {/* SVG Interactive Venn Diagram */}
            <div className="flex flex-col items-center shrink-0 w-full md:w-[40%]">
              <svg viewBox="0 0 300 180" className="w-full max-w-[240px] md:max-w-[280px] h-auto drop-shadow-sm my-1 transition-all duration-300">
                <defs>
                  <clipPath id="circle-clip">
                    <circle cx="110" cy="90" r="65" />
                  </clipPath>
                </defs>

                {activeTab === 'AND' && (
                  <g className="animate-fadeIn">
                    <circle cx="110" cy="90" r="65" fill="#EEF2F6" />
                    <circle cx="190" cy="90" r="65" fill="#EEF2F6" />
                    <circle cx="190" cy="90" r="65" fill="#10B981" clipPath="url(#circle-clip)" />
                    <circle cx="110" cy="90" r="65" fill="none" stroke="#CBD5E1" strokeWidth="3" />
                    <circle cx="190" cy="90" r="65" fill="none" stroke="#CBD5E1" strokeWidth="3" />
                    <text x="75" y="98" fontSize="22" fontWeight="bold" fill="#94A3B8" textAnchor="middle">P</text>
                    <text x="225" y="98" fontSize="22" fontWeight="bold" fill="#94A3B8" textAnchor="middle">I</text>
                    <text x="150" y="95" fontSize="13" fontWeight="900" fill="#FFFFFF" textAnchor="middle">AND</text>
                  </g>
                )}

                {activeTab === 'OR' && (
                  <g className="animate-fadeIn">
                    <circle cx="110" cy="90" r="65" fill="#BFDBFE" opacity="0.8" />
                    <circle cx="190" cy="90" r="65" fill="#BFDBFE" opacity="0.8" />
                    <circle cx="110" cy="90" r="65" fill="none" stroke="#3B82F6" strokeWidth="3" />
                    <circle cx="190" cy="90" r="65" fill="none" stroke="#3B82F6" strokeWidth="3" />
                    <text x="75" y="98" fontSize="22" fontWeight="bold" fill="#1E3A8A" textAnchor="middle">P₁</text>
                    <text x="225" y="98" fontSize="22" fontWeight="bold" fill="#1E3A8A" textAnchor="middle">P₂</text>
                    <text x="150" y="95" fontSize="14" fontWeight="900" fill="#1E3A8A" textAnchor="middle">OR</text>
                  </g>
                )}

                {activeTab === 'NOT' && (
                  <g className="animate-fadeIn">
                    <circle cx="110" cy="90" r="65" fill="#F87171" />
                    <circle cx="190" cy="90" r="65" fill="#FFFFFF" />
                    <circle cx="110" cy="90" r="65" fill="none" stroke="#DC2626" strokeWidth="3" />
                    <circle cx="190" cy="90" r="65" fill="none" stroke="#CBD5E1" strokeWidth="3" />
                    <text x="75" y="98" fontSize="22" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">P</text>
                    <text x="225" y="98" fontSize="22" fontWeight="bold" fill="#94A3B8" textAnchor="middle">I</text>
                  </g>
                )}
              </svg>
              <div className="md:hidden mt-2">
                <span className="text-[10px] font-bold text-[#3B6991] bg-blue-50 px-3 py-1.5 rounded-full inline-block">
                  語法範例：Dysmenorrhea <strong className="mx-1">{activeTab}</strong> Ginger extract
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 任務一 與 任務二 組配 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* 2. 任務一：連結不同維度概念 */}
          <div className="flex flex-col bg-white p-5 rounded-2xl border border-gray-200 shadow-sm justify-between">
          <div>
            <h4 className="text-sm font-extrabold text-[#1a365d] mb-3.5 flex items-center border-b pb-2 tracking-wider">
              <span className="bg-[#3B6991] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 font-mono">2</span>
              任務一：不同概念串接
            </h4>
            <p className="text-xs text-gray-650 mb-4 leading-relaxed">
              為查明陳小姐的「生薑萃取」是否真能治療「經痛」，我們需要在 PubMed 中尋找<strong>同時存在</strong>生薑跟經痛概念的文獻。請問應使用哪一個布林組配邏輯？
            </p>
            <div className="flex gap-2">
              {['AND', 'OR', 'NOT'].map(op => (
                <button 
                  key={op} 
                  type="button"
                  onClick={() => handleLogicAns(op)}
                  className={`flex-1 py-2 text-xs md:text-sm font-bold rounded-lg border-2 transition-all ${
                    logicAns === op 
                      ? (op === 'AND' ? 'bg-green-100 border-green-500 text-green-700 font-extrabold scale-102' : 'bg-red-50 border-red-300 text-red-650') 
                      : 'bg-white border-gray-250 text-gray-650 hover:bg-gray-50'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
            {logicAns && (
              <div className={`text-xs font-bold p-2.5 mt-3 rounded-lg border animate-fadeIn ${
                logicAns === 'AND' 
                  ? 'text-green-700 bg-green-50 border-green-200' 
                  : 'text-red-650 bg-red-50 border-red-220'
              }`}>
                {logicAns === 'AND' 
                  ? '✅ 賓果！利用 AND 交集「不同性質」之群組（如經痛 AND 生薑）。' 
                  : '❌ 與目標概念不合喔，請選能鎖定「兩者皆有」的連結邏輯關係。'}
              </div>
            )}
          </div>
          
          <div className="bg-gray-50 p-2.5 rounded-xl text-[10px] text-gray-400 font-medium leading-relaxed mt-4">
            💡 提示：連結不同概念是為了「縮小範圍取得兩者都有交集」。
          </div>
        </div>

        {/* 3. 任務二：同義詞 OR 串聯 */}
        <div className="flex flex-col bg-white p-5 rounded-2xl border border-gray-200 shadow-sm justify-between">
          <div>
            <div className={`transition-all duration-300 ${step1Passed ? 'opacity-100' : 'opacity-35 pointer-events-none grayscale'}`}>
              <h4 className="text-sm font-extrabold text-[#1a365d] mb-3 flex items-center border-b pb-2 tracking-wider">
                <span className="bg-[#3B6991] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 font-mono">3</span>
                任務二：擴充同義詞
              </h4>
              <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                研究世界名詞萬千，有些文獻講 Dysmenorrhea，由的用 Menstrual Pain，請勾選合適代表「經痛」的同義字以防漏網之魚：
              </p>
              
              <div className="space-y-1.5 mb-3">
                {[
                  { id: 't1', term: 'Dysmenorrhea (醫學常規)' }, 
                  { id: 't2', term: 'Menstrual Pain (常見俗名)' }, 
                  { id: 't3', term: 'Period Pain (日常口語)' }
                ].map((item) => {
                  const key = item.id as 't1' | 't2' | 't3';
                  return (
                    <label 
                      key={item.id} 
                      className={`flex items-center space-x-2 text-xs cursor-pointer p-2 rounded-xl border-2 transition-all ${
                        selectedTerms[key] 
                          ? 'border-[#3B6991] bg-blue-50/50 text-[#1a365d] font-bold' 
                          : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={selectedTerms[key]} 
                        onChange={e => handleTermChange(key, e.target.checked)} 
                        className="w-3.5 h-3.5 rounded text-[#3B6991] focus:ring-[#3B6991]" 
                        disabled={!step1Passed} 
                      />
                      <span className="truncate">{item.term}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
          
          <div className={`transition-all duration-300 ${step1Passed ? 'opacity-100' : 'opacity-40'}`}>
            <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-wider">
              系統自動生成的同義 OR 串聯：
            </p>
            <div className="bg-gray-950 text-[#60b0b0] border border-gray-850 p-2.5 rounded-xl text-[10px] font-mono min-h-[46px] flex items-center break-all shadow-inner">
              ({[
                selectedTerms.t1 && 'Dysmenorrhea', 
                selectedTerms.t2 && 'Menstrual Pain', 
                selectedTerms.t3 && 'Period Pain'
              ].filter(Boolean).join(' OR ') || '請先勾選上方代表同義字選項'})
            </div>
          </div>
        </div>
      </div>
      </div>
    </Section>
  );
}
