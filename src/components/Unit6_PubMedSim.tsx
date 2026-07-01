import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import Section from './Section';

interface Unit6Props {
  onComplete: (isFinished: boolean) => void;
  isCompleted: boolean;
}

export default function Unit6_PubMedSim({ onComplete, isCompleted }: Unit6Props) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [currentStrategy, setCurrentStrategy] = useState<'p_only' | 'i_only' | 'both' | null>(null);

  const searchPresets = {
    p_only: {
      query: '(Dysmenorrhea OR Menstrual Pain)',
      title: '僅疾病同義詞群 (P)',
      desc: '只選用痛經/生理痛同義字，缺乏對策限縮。',
      count: '5,382 篇臨床文獻',
      efficiency: '範圍太寬 ⚠️',
      borderColor: 'border-blue-200',
      hoverBorderColor: 'hover:border-blue-300 hover:bg-blue-50/30',
      bgColor: 'bg-white',
      selectedBg: 'ring-2 ring-blue-500 border-blue-500 bg-blue-50/40 text-blue-900',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
      insight: '搜尋結果非常廣泛，包含了全世界各種治療經痛的研究（西藥、暖包、手術、精神療法等），但因為缺「生薑」這一介入限制，醫師仍然需要在五千多篇文獻裡海底撈針。',
      articles: [
        {
          title: '1. Prevalence, impact, and management of primary dysmenorrhea among young women',
          journal: "International Journal of Women's Health. 2012.",
          tag: 'Review Article',
          pmid: 'PMID: 22876543'
        },
        {
          title: '2. Non-pharmacological interventions for menstrual pain: A systematic review',
          journal: 'Journal of Clinical Nursing. 2018.',
          tag: 'Systematic Review',
          pmid: 'PMID: 30112233'
        }
      ]
    },
    i_only: {
      query: '(Ginger OR Zingiber)',
      title: '僅介入措施群 (I)',
      desc: '只用生薑學名與萃取物，缺乏疾病限縮。',
      count: '3,124 篇臨床文獻',
      efficiency: '主題偏移 ⚠️',
      borderColor: 'border-emerald-200',
      hoverBorderColor: 'hover:border-emerald-300 hover:bg-emerald-50/30',
      bgColor: 'bg-white',
      selectedBg: 'ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50/40 text-emerald-900',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
      insight: '搜尋結果全都是跟生薑、薑科植物有關的研究（比如農業栽植、抗消化不良止吐、抗關節發炎等），但因缺少 P (痛經) 字眼，導致高達 99% 的文獻皆與婦產科臨床毫無關聯。',
      articles: [
        {
          title: '1. Ginger (Zingiber officinale Roscoe) as an effective antiemetic and digestive aid: A comprehensive review',
          journal: 'Phytochemistry Reviews. 2015.',
          tag: 'Review article',
          pmid: 'PMID: 25987654'
        },
        {
          title: '2. Antioxidant and anti-inflammatory properties of Zingiber officinale in chronic inflammatory disease models',
          journal: 'Food & Function. 2019.',
          tag: 'Research Paper',
          pmid: 'PMID: 31211098'
        }
      ]
    },
    both: {
      query: '(Dysmenorrhea OR Menstrual Pain) AND (Ginger OR Zingiber)',
      title: 'PICO 完整交集策略 (P AND I)',
      desc: '運用 AND 交集兩個同義詞群組，完美鎖定對策。',
      count: '45 篇對症文獻',
      efficiency: '精準鎖定 🌟',
      borderColor: 'border-indigo-200',
      hoverBorderColor: 'hover:border-indigo-300 hover:bg-indigo-50/30',
      bgColor: 'bg-white',
      selectedBg: 'ring-2 ring-indigo-505 border-indigo-500 bg-indigo-50/40 text-indigo-900',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      insight: '完美的 PICO 概念交集！PubMed 成功剔除所有跟「痛經無關的日常生薑文獻」與「跟生薑無關的常規經痛藥物文獻」，篩選出 45 篇高度對症的頂級臨床研究，實證價值極高！',
      articles: [
        {
          title: '1. Efficacy of Oral Ginger (Zingiber officinale) for Dysmenorrhea: A Systematic Review and Meta-Analysis of Randomized Controlled Trials',
          journal: 'Evidence-Based Complementary and Alternative Medicine. 2016.',
          tag: 'Systematic Review / Meta-Analysis',
          pmid: 'PMID: 27274753'
        },
        {
          title: '2. Comparison of effects of ginger, mefenamic acid, and ibuprofen on pain management in women with primary dysmenorrhea',
          journal: 'Journal of Alternative and Complementary Medicine. 2009.',
          tag: 'Randomized Controlled Trial',
          pmid: 'PMID: 19216660'
        }
      ]
    }
  };

  const selectPreset = (type: 'p_only' | 'i_only' | 'both') => {
    setQuery(searchPresets[type].query);
    setCurrentStrategy(type);
    setIsSearching(true);
    setSearched(false);
    setTimeout(() => {
      setIsSearching(false);
      setSearched(true);
      if (type === 'both') {
        onComplete(true);
      }
    }, 650);
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setSearched(false);
    setTimeout(() => {
      setIsSearching(false);
      setSearched(true);
      const qLower = query.toLowerCase();
      if ((qLower.includes('ginger') || qLower.includes('zingiber')) && (qLower.includes('dysmenorrhea') || qLower.includes('menstrual') || qLower.includes('pain'))) {
        setCurrentStrategy('both');
        onComplete(true);
      } else if (qLower.includes('ginger') || qLower.includes('zingiber')) {
        setCurrentStrategy('i_only');
      } else {
        setCurrentStrategy('p_only');
      }
    }, 650);
  };

  return (
    <Section id="unit6" unit="第七單元" title="PubMed 搜尋模擬" bg="bg-slate-50">
      <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
        現在，讓我們體驗不同的布林邏輯組合在醫學資料庫 (PubMed) 中的真實檢索威力。請點擊下方<strong>任一個檢索策略方框</strong>，觀察其如何投入搜尋框並轉換出不同的臨床文獻篇數吧！
      </p>

      {/* 1. 三個選項方框 */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-5 mb-8 animate-fadeIn">
        {(Object.keys(searchPresets) as Array<'p_only' | 'i_only' | 'both'>).map(key => {
          const preset = searchPresets[key];
          const isSelected = currentStrategy === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => selectPreset(key)}
              className={`text-left p-3 sm:p-4 md:p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between shadow-sm hover:shadow active:scale-98 cursor-pointer ${
                isSelected ? preset.selectedBg : `${preset.borderColor} ${preset.bgColor} ${preset.hoverBorderColor}`
              }`}
            >
              <div className="w-full">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide opacity-75 text-[#3B6991]">
                    {key === 'both' ? '🎯 最佳方案' : ''}
                  </span>
                  <span className={`text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded border self-start sm:self-auto ${preset.badgeColor}`}>
                    {preset.efficiency}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm md:text-lg font-black mb-1 sm:mb-1.5 text-gray-900 leading-snug">{preset.title}</h4>
                <p className="text-[10px] sm:text-xs text-gray-500 mb-2 sm:mb-4 leading-relaxed hidden md:block">{preset.desc}</p>
              </div>
              
              <div className="mt-2 sm:mt-3.5 w-full">
                <div className={`p-1.5 sm:p-2.5 rounded-xl border transition-colors duration-150 ${
                  isSelected ? 'bg-white/90 border-indigo-200' : 'bg-slate-50 border-gray-200/60'
                }`}>
                  <code className={`text-[9px] sm:text-xs md:text-sm font-mono font-black block whitespace-normal break-words leading-relaxed text-left ${
                    isSelected ? 'text-[#1a365d]' : 'text-[#3B6991]'
                  }`}>
                    {preset.query}
                  </code>
                </div>
                <div className="text-[9px] sm:text-xs font-black text-right mt-1.5">
                  <span className={isSelected ? 'text-[#1a365d]' : 'text-[#3B6991]'}>{preset.count}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md">
        {/* PubMed Header banner */}
        <div className="bg-[#1a365d] px-6 py-4 border-b border-blue-800 flex items-center justify-between">
          <h3 className="font-extrabold text-white text-base md:text-lg flex items-center font-serif tracking-tight">
            Pub<span className="font-light text-blue-200">Med</span><span className="text-xs ml-1.5 px-2 py-0.5 bg-yellow-500 text-slate-900 rounded font-bold font-sans">Sim</span>
          </h3>
          <span className="text-[10px] text-blue-200 font-mono hidden sm:inline-block">official medical search service index</span>
        </div>
        
        <div className="p-5 md:p-6">
          {/* Query Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={query} 
                onChange={e => setQuery(e.target.value)} 
                placeholder="請點按上方檢索方框，或手動輸入檢索字串..."
                className="w-full p-3.5 pl-10 border-2 border-slate-200 rounded-xl focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] outline-none text-xs md:text-sm font-mono bg-white text-gray-850" 
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-4.5" />
            </div>
            <button 
              type="button"
              onClick={handleSearch} 
              disabled={isSearching}
              className="bg-[#3B6991] hover:bg-blue-800 active:scale-97 text-white px-8 py-3.5 rounded-xl text-xs md:text-sm font-bold shadow-md transition-all flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin text-white" /> Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" /> Search
                </>
              )}
            </button>
          </div>

          <div className="flex border-t border-gray-100 pt-6 mt-4">
            {/* Left Hand Filter Sidebar (Static & Interactive) */}
            <div className="w-1/4 pr-6 hidden md:block border-r border-gray-150 text-left">
              <h4 className="text-[10px] font-extrabold text-gray-400 mb-4 uppercase tracking-wider">
                Article types Filter
              </h4>
              <div className="space-y-3 text-xs text-gray-650 font-semibold">
                <label className="flex items-center cursor-pointer hover:text-[#3B6991]">
                  <input type="checkbox" defaultChecked className="mr-2.5 rounded text-[#3B6991] focus:ring-[#3B6991] w-4 h-4" /> 
                  Clinical Trial
                </label>
                <label className="flex items-center cursor-pointer hover:text-[#3B6991]">
                  <input type="checkbox" defaultChecked className="mr-2.5 rounded text-[#3B6991] focus:ring-[#3B6991] w-4 h-4" /> 
                  Randomized Controlled
                </label>
                <label className="flex items-center cursor-pointer hover:text-[#3B6991]">
                  <input type="checkbox" defaultChecked className="mr-2.5 rounded text-[#3B6991] focus:ring-[#3B6991] w-4 h-4" /> 
                  Systematic Review
                </label>
                <label className="flex items-center cursor-pointer hover:text-[#3B6991]">
                  <input type="checkbox" className="mr-2.5 rounded text-[#3B6991] focus:ring-[#3B6991] w-4 h-4" /> 
                  Meta-Analysis
                </label>
              </div>
              
              <h4 className="text-[10px] font-extrabold text-gray-400 mt-6 mb-3 uppercase tracking-wider">
                Publication dates
              </h4>
              <div className="text-xs space-y-2 text-gray-550">
                <p className="cursor-pointer hover:underline text-[#3B6991] font-semibold">Last 5 years</p>
                <p className="cursor-pointer hover:underline font-semibold">Last 10 years</p>
              </div>
            </div>

            {/* Right Hand Dynamic Search Results List */}
            <div className="flex-1 md:pl-6 relative min-h-[220px]">
              {isSearching ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 z-20 rounded-2xl">
                  <Loader2 className="w-10 h-10 animate-spin text-[#3B6991] mb-3" />
                  <span className="text-gray-600 font-bold text-xs md:text-sm">正在即時檢索 NLM (美國國家醫學圖書館) 資料庫...</span>
                </div>
              ) : searched && currentStrategy ? (
                <div className="animate-fadeIn space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                    <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">
                      Search results
                    </h4>
                    <span className={`text-xs font-black px-3.5 py-1.5 rounded-full border text-center ${searchPresets[currentStrategy].badgeColor}`}>
                      符合條件共有 {searchPresets[currentStrategy].count}
                    </span>
                  </div>
                  
                  {/* Explanatory feedback */}
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs md:text-sm text-gray-700 leading-relaxed text-left">
                    <span className="font-bold text-[#1a365d] block mb-1">🔍 檢索分析：</span>
                    {searchPresets[currentStrategy].insight}
                  </div>

                  {/* List of articles */}
                  <div className="space-y-4">
                    {searchPresets[currentStrategy].articles.map((art, index) => (
                      <div key={index} className="hover:bg-slate-50/50 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-all text-left">
                        <h5 className="text-sm md:text-base font-extrabold text-[#3B6991] leading-snug cursor-pointer hover:underline">
                          {art.title}
                        </h5>
                        <p className="text-xs text-gray-500 mt-1.5 font-medium">
                          {art.journal}
                        </p>
                        <div className="flex items-center gap-2.5 mt-2">
                          <span className="bg-[#428E8E]/10 text-[#428E8E] text-[10px] font-black px-2 py-0.5 rounded border border-[#428E8E]/25">
                            {art.tag}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono font-bold">{art.pmid}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400 italic text-xs md:text-sm text-center">
                  <Search className="w-10 h-10 text-gray-200 mb-2.5 stroke-[1.5]" />
                  <span>💡 請先點按上方的「三個檢索選項方框」，</span>
                  <span>觀察不同的布林公式如何自動填入搜尋欄並影響搜尋篇數喔！</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
