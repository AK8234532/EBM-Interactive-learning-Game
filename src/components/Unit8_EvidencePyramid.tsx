import { useState } from 'react';
import Section from './Section';

interface LevelInfo {
  id: string;
  englishName: string;
  chineseName: string;
  color: string;
  widthClass: string;
  desc: string;
  strength: string;
}

export default function Unit8_EvidencePyramid() {
  const [selectedLevel, setSelectedLevel] = useState<LevelInfo | null>(null);

  const levels: LevelInfo[] = [
    { 
      id: '1', 
      englishName: 'Meta-analysis / Systematic Review',
      chineseName: '系統性回顧與統合分析', 
      color: 'bg-[#1a365d]',
      widthClass: 'w-full',
      strength: '第 1 級 — 金字塔最頂端最優質證據力',
      desc: '彙整當前全世界已發表的複數 Randomized Controlled Trials (RCTs)，利用科學統計模型進行綜合運算，得到不受單一中心偏誤干擾的最佳客觀實證答案。'
    },
    { 
      id: '2', 
      englishName: 'Randomized Controlled Trial (RCT)',
      chineseName: '隨機分配對照臨床試驗', 
      color: 'bg-[#3B6991]',
      widthClass: 'w-[85%]',
      strength: '第 2 級 — 臨床治療性干預的研究首選黃金標準',
      desc: '將病患完全隨機分成試驗組與對照組（一組吃生薑萃取物、一組吃安慰劑），以排除個人先天體質或安慰因素干擾，實證因果效應最強大。'
    },
    { 
      id: '3', 
      englishName: 'Cohort Study',
      chineseName: '世代前瞻追蹤研究', 
      color: 'bg-[#428E8E]',
      widthClass: 'w-[70%]',
      strength: '第 3 級 — 觀察性研究中推論因果關係最強者',
      desc: '追蹤特定健康人群（例如一組日常高吃薑的族群與少吃薑族群）在多年後的經痛盛行狀況，多屬前瞻觀察，能得出相對危險度。'
    },
    { 
      id: '4', 
      englishName: 'Case-Control Study',
      chineseName: '病例對照回溯研究', 
      color: 'bg-[#67B8B8]',
      widthClass: 'w-[55%]',
      strength: '第 4 級 — 多為回溯性分析，效益中等',
      desc: '找出已有嚴重經痛的病人（病例組）和健康人（對照組），回溯調查他們过去的生活習慣或藥物服用史，易受回憶偏誤干擾。'
    },
    { 
      id: '5', 
      englishName: 'Case Report / Case Series',
      chineseName: '個別病患隨筆病歷報告', 
      color: 'bg-[#98D2D2]',
      widthClass: 'w-[40%]',
      strength: '第 5 級 — 證據力相對最薄弱',
      desc: '僅描述極少數（如一至兩位）服用生薑後肚子不痛的神奇個案。雖然富啟發性，但缺乏客觀對照，無法排除是病人自我感覺良好或體質特殊導致。'
    }
  ];

  return (
    <Section id="unit8" unit="第八單元" title="證據等級" bg="bg-slate-50">
      <p className="text-base md:text-lg text-gray-700 mb-6 leading-relaxed text-left">
        文獻結論是不容同等看待的！實證醫藥學家依據各項研究方案的因果推論抗偏誤能力，將其由高至低排列成一個知名的<strong>證據金字塔 (Evidence Pyramid)</strong>。
      </p>
      
      <p className="text-xs text-gray-500 mb-8 text-left bg-blue-50/50 p-2.5 rounded-lg border border-blue-150 inline-block">
        💡 <strong>互動技巧：</strong>點擊金字塔各級別區塊，即可在下方展開詳細的醫學研究設計與效力解釋！
      </p>

      <div className="bg-white py-12 px-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center gap-8">
        
        {/* Pyramid graphics */}
        <div className="flex flex-col items-center gap-3.5 w-full max-w-xl">
          {levels.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setSelectedLevel(l)}
              className={`${l.color} ${l.widthClass} text-white font-bold py-4 px-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 rounded-xl shadow-md transition-all hover:scale-[1.03] active:scale-98 relative hover:brightness-105 text-center cursor-pointer`}
            >
              <div className="bg-white/20 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 font-extrabold shadow-sm">
                {l.id}
              </div>
              <div className="flex flex-col items-center min-w-0">
                <span className="text-sm md:text-base font-black tracking-wide leading-tight text-white text-center">
                  {l.englishName}
                </span>
                <span className="text-xs md:text-sm font-bold opacity-90 mt-1 leading-tight text-white/95 text-center">
                  {l.chineseName}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Tier Description Block */}
        <div className="w-full max-w-xl bg-gray-50 p-5 rounded-2xl border border-gray-150 min-h-[140px] text-left">
          {selectedLevel ? (
            <div className="animate-fadeIn">
              <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest text-[#428E8E] block mb-1.5">
                {selectedLevel.strength}
              </span>
              <h4 className="text-lg md:text-xl font-black text-[#1a365d] mb-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 text-left">
                <span className="font-extrabold">{selectedLevel.englishName}</span>
                <span className="text-sm md:text-base text-gray-500 font-bold">({selectedLevel.chineseName})</span>
              </h4>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium text-left">
                {selectedLevel.desc}
              </p>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center py-6 text-gray-400 italic text-sm">
              請點擊上方金字塔的任一證據層級，了解該文獻設計的科學内涵。
            </div>
          )}
        </div>

      </div>
    </Section>
  );
}
