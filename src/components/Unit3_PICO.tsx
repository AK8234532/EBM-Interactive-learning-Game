import { useState } from 'react';
import { Stethoscope, Check, X, Lock, Sparkles } from 'lucide-react';
import Section from './Section';

interface Unit3Props {
  onComplete: (isFinished: boolean) => void;
  isCompleted: boolean;
}

interface Option {
  label: string;
  english: string;
}

interface PicoDimension {
  key: 'p' | 'i' | 'c' | 'o';
  title: string;
  question: string;
  options: Option[];
}

export default function Unit3_PICO({ onComplete }: Unit3Props) {
  const dimensions: PicoDimension[] = [
    {
      key: 'p',
      title: 'P (病人 / 問題)',
      question: '請問陳小姐每個月主要想解決的臨床困擾是？',
      options: [
        { label: '嚴重胃炎', english: 'severe gastritis' },
        { label: '原發性經痛', english: 'primary dysmenorrhea' },
        { label: '工作壓力大', english: 'high stress' },
      ],
    },
    {
      key: 'i',
      title: 'I (介入措施)',
      question: '她這次想嘗試、詢問醫療團隊的新方法是？',
      options: [
        { label: '生薑膠囊', english: 'ginger extract' },
        { label: '物理治療', english: 'physical therapy' },
        { label: '繼續吃西藥', english: 'continue NSAIDs' },
      ],
    },
    {
      key: 'c',
      title: 'C (比較基準)',
      question: '用來與新方法做比較的『常規/傳統療法』是？',
      options: [
        { label: '瑜珈', english: 'yoga' },
        { label: '芳香療法', english: 'aromatherapy' },
        { label: '西藥 (NSAIDs)', english: 'NSAIDs' },
      ],
    },
    {
      key: 'o',
      title: 'O (期望結果)',
      question: '她希望這項介入能達到什麼最終目的？',
      options: [
        { label: '完全斷根', english: 'complete cure' },
        { label: '緩解疼痛', english: 'pain relief' },
        { label: '促進血液循環', english: 'increase circulation' },
      ],
    },
  ];

  // Track currently selected correct options
  const [selectedOption, setSelectedOption] = useState<Record<'p' | 'i' | 'c' | 'o', string | null>>({
    p: null,
    i: null,
    c: null,
    o: null,
  });

  // Track transient wrong selection for visual feedback (flashing red)
  const [transientWrong, setTransientWrong] = useState<Record<'p' | 'i' | 'c' | 'o', string | null>>({
    p: null,
    i: null,
    c: null,
    o: null,
  });

  const isCorrect = (key: 'p' | 'i' | 'c' | 'o', optionLabel: string) => {
    if (key === 'p') return optionLabel === '原發性經痛';
    if (key === 'i') return optionLabel === '生薑膠囊';
    if (key === 'c') return optionLabel === '西藥 (NSAIDs)';
    if (key === 'o') return optionLabel === '緩解疼痛';
    return false;
  };

  const handleSelectOption = (key: 'p' | 'i' | 'c' | 'o', optionLabel: string) => {
    if (isCorrect(key, optionLabel)) {
      // Correct! Update state
      setSelectedOption((prev) => {
        const updated = { ...prev, [key]: optionLabel };
        const pOk = updated.p === '原發性經痛';
        const iOk = updated.i === '生薑膠囊';
        const cOk = updated.c === '西藥 (NSAIDs)';
        const oOk = updated.o === '緩解疼痛';
        
        if (pOk && iOk && cOk && oOk) {
          onComplete(true);
        } else {
          onComplete(false);
        }
        return updated;
      });
      // Clear any previous transient wrong highlight
      setTransientWrong((prev) => ({ ...prev, [key]: null }));
    } else {
      // Incorrect! Trigger transient red flash
      setTransientWrong((prev) => ({ ...prev, [key]: optionLabel }));
      // Clear correct selection on this card if they click a wrong one
      setSelectedOption((prev) => {
        const updated = { ...prev, [key]: null };
        onComplete(false);
        return updated;
      });

      // Clear the red flash after 1 second so they can choose again
      setTimeout(() => {
        setTransientWrong((prev) => {
          if (prev[key] === optionLabel) {
            return { ...prev, [key]: null };
          }
          return prev;
        });
      }, 1000);
    }
  };

  const allCorrect = 
    selectedOption.p === '原發性經痛' &&
    selectedOption.i === '生薑膠囊' &&
    selectedOption.c === '西藥 (NSAIDs)' &&
    selectedOption.o === '緩解疼痛';

  return (
    <Section id="unit3" unit="第三單元" title="PICO 問題建立" bg="bg-slate-50">
      <p className="text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
        將多元模糊的臨床情境拆解成可以運算的精準結構：<strong>P</strong> (Patient/Problem)、<strong>I</strong> (Intervention)、<strong>C</strong> (Comparison)、<strong>O</strong> (Outcome)。
      </p>
      
      {/* Clinical Scenario Box */}
      <div className="bg-white border border-gray-200 p-5 mb-8 rounded-2xl shadow-sm">
        <h4 className="font-extrabold text-[#1a365d] mb-2.5 flex items-center text-base md:text-lg">
          <Stethoscope className="w-5 h-5 mr-2 text-[#3B6991]" /> 
          臨床實戰案例：陳小姐的護月計畫
        </h4>
        <p className="text-gray-700 leading-relaxed text-sm md:text-base">
          25 歲的陳小姐是一位行銷企劃，每個月都要忍受嚴重的<strong>「原發性經痛 (Primary Dysmenorrhea)」</strong>。以往她藉由吞服<strong>「消炎止痛藥 (NSAIDs)」</strong>度過，最近卻因此胃黏膜受損罹患嚴重急性胃炎。同事推薦她服用天然有植物性多酚的<strong>「生薑萃取膠囊 (Ginger Extract)」</strong>，宣稱暖宮也能止痛。你想引導她尋求實證證據：生薑膠囊真能<strong>「緩解疼痛 (Pain Relief)」</strong>且不像西藥那般刺激胃部嗎？
        </p>
      </div>

      {/* Guided MCQ Extraction Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {dimensions.map((dim) => {
          const selected = selectedOption[dim.key];
          const wrongClicked = transientWrong[dim.key];
          const isSolved = selected !== null;

          return (
            <div 
              key={dim.key} 
              className={`border rounded-2xl p-5 bg-white transition-all duration-300 shadow-sm hover:border-gray-300`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-3.5">
                <span className="px-2.5 py-1 rounded-full text-xs font-extrabold border border-slate-200 bg-slate-50 text-slate-700 uppercase tracking-wider">
                  {dim.title}
                </span>
                {isSolved ? (
                  <span className="flex items-center gap-1 text-xs font-extrabold text-green-600 bg-green-50 border border-green-150 px-2.5 py-0.5 rounded-full animate-fadeIn">
                    <Check className="w-3.5 h-3.5 stroke-[3]" /> 已答對
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-extrabold text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-0.5 rounded-full">
                    <Lock className="w-3 h-3" /> 待完成
                  </span>
                )}
              </div>

              {/* Question */}
              <div className="mb-4">
                <span className="text-[10px] font-black tracking-wider text-slate-400 block mb-1">📋 問題敘述</span>
                <p className="text-[#1a365d] font-bold text-sm leading-relaxed">
                  {dim.question}
                </p>
              </div>

              {/* Option Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {dim.options.map((option, idx) => {
                  const isThisCorrect = isCorrect(dim.key, option.label);
                  const isCurrentSelection = selected === option.label;
                  const isThisWrongClicked = wrongClicked === option.label;

                  let btnStyle = 'border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 active:scale-98 font-bold';
                  
                  if (isCurrentSelection) {
                    btnStyle = 'border-green-500 bg-green-50 text-green-800 font-extrabold';
                  } else if (isThisWrongClicked) {
                    btnStyle = 'border-red-400 bg-red-50 text-red-700 font-extrabold animate-shake';
                  }

                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => handleSelectOption(dim.key, option.label)}
                      className={`w-full text-center p-3 rounded-xl text-xs md:text-sm transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${btnStyle}`}
                    >
                      <span>{option.label}</span>
                      {isCurrentSelection && (
                        <Check className="w-4 h-4 text-green-600 stroke-[3] shrink-0 animate-scaleIn" />
                      )}
                      {isThisWrongClicked && (
                        <X className="w-4 h-4 text-red-500 stroke-[3] shrink-0 animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Final Unlock Result Panel */}
      <div className={`border rounded-2xl p-6 transition-all duration-500 text-center shadow-md ${
        allCorrect 
          ? 'bg-white border-green-200 shadow-sm' 
          : 'bg-white border-gray-200 border-dashed shadow-inner'
      }`}>
        {allCorrect ? (
          <div className="space-y-4 animate-fadeIn">
            <div className="inline-flex items-center justify-center bg-green-50 border border-green-200 text-green-700 font-black text-xs px-3.5 py-1.5 rounded-full gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>🎉 拆解成功！已解鎖標準提問</span>
            </div>
            
            <h4 className="text-xs font-black uppercase tracking-widest text-[#1a365d]">
              系統產生的 PICO 結構化提問：
            </h4>

            <div className="bg-slate-50 border border-gray-200 p-5 rounded-2xl inline-block max-w-3xl text-left shadow-inner">
              <p className="text-sm md:text-base lg:text-lg font-black text-slate-800 leading-relaxed font-mono">
                In patients with{' '}
                <span className="text-blue-600 font-black px-1.5 py-0.5 bg-blue-50 rounded border border-blue-100 inline-block my-0.5">
                  primary dysmenorrhea
                </span>
                , does{' '}
                <span className="text-emerald-600 font-black px-1.5 py-0.5 bg-emerald-50 rounded border border-emerald-100 inline-block my-0.5">
                  ginger extract
                </span>{' '}
                compared with{' '}
                <span className="text-amber-600 font-black px-1.5 py-0.5 bg-amber-50 rounded border border-amber-100 inline-block my-0.5">
                  NSAIDs
                </span>{' '}
                improve{' '}
                <span className="text-purple-600 font-black px-1.5 py-0.5 bg-purple-50 rounded border border-purple-100 inline-block my-0.5">
                  pain relief
                </span>
                ?
              </p>
            </div>
            
            <p className="text-xs font-bold text-gray-500 leading-relaxed max-w-md mx-auto">
              太棒了！您已經將原本模糊的陳小姐情境，精準地拆解成四個標準實證元件，並合成了標準的英文 PICO 醫學提問！
            </p>
          </div>
        ) : (
          <div className="py-6 flex flex-col items-center justify-center space-y-2">
            <Lock className="w-6 h-6 text-gray-400 mb-1" />
            <p className="text-xs md:text-sm text-gray-400 font-black tracking-wider uppercase">
              🔒 請先完成上方 4 個拆解任務，即可解鎖標準 PICO 提問
            </p>
          </div>
        )}
      </div>
    </Section>
  );
}
