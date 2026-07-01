import { useState, useEffect } from 'react';
import { Move } from 'lucide-react';
import Section from './Section';

interface Unit2Props {
  onComplete: (isFinished: boolean) => void;
  isCompleted: boolean;
}

const UNIT2_STEPS = [
  "Ask 提出問題", 
  "Acquire 搜尋證據", 
  "Appraise 評讀證據", 
  "Apply 應用證據", 
  "Assess 評估成效"
];

export default function Unit2_FiveSteps({ onComplete, isCompleted }: Unit2Props) {
  // Initialize available steps shuffled
  const [available, setAvailable] = useState<string[]>([]);
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null, null, null]);

  // Shuffle available steps on mounting
  useEffect(() => {
    setAvailable([...UNIT2_STEPS].sort(() => Math.random() - 0.5));
  }, []);

  const handleSelect = (item: string) => {
    const nextEmptyIndex = slots.indexOf(null);
    if (nextEmptyIndex !== -1) {
      const newSlots = [...slots];
      newSlots[nextEmptyIndex] = item;
      setSlots(newSlots);
      setAvailable(available.filter(i => i !== item));
    }
  };

  const handleRemove = (index: number) => {
    const item = slots[index];
    if (item) {
      setAvailable([...available, item]);
      const newSlots = [...slots];
      newSlots[index] = null;
      setSlots(newSlots);
    }
  };

  const isFull = slots.every(s => s !== null);
  const isCorrect = slots.join(',') === UNIT2_STEPS.join(',');

  useEffect(() => {
    if (isFull) {
      if (isCorrect) {
        onComplete(true);
      } else {
        const timer = setTimeout(() => {
          // Reset if full but incorrect
          setSlots([null, null, null, null, null]);
          setAvailable([...UNIT2_STEPS].sort(() => Math.random() - 0.5));
        }, 1200);
        return () => clearTimeout(timer);
      }
    }
  }, [isFull, isCorrect]);

  return (
    <Section id="unit2" unit="第二單元" title="EBM五大步驟" bg="bg-slate-50">
      <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
        實證醫學有標準的五個執行步驟（稱為 <strong>5A 步驟</strong>）。請依照邏輯先後順序，點擊左側的按鈕將其填入右側的正確插槽中。
      </p>

      <div className="flex flex-col md:flex-row gap-8 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-150">
        {/* Available Options Column */}
        <div className="flex-1 flex flex-col gap-3">
          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
            步驟選項（點擊選取）
          </h4>
          {available.map(item => (
            <button 
              key={item} 
              type="button"
              onClick={() => handleSelect(item)} 
              className="px-4 py-3 text-sm md:text-base bg-gray-50 border border-gray-200 text-[#1a365d] rounded-xl hover:bg-blue-50/70 hover:border-blue-300 active:scale-98 transition-all font-semibold shadow-sm flex items-center text-left"
            >
              <div className="bg-[#3B6991] text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 text-xs shrink-0">
                <Move className="w-3.5 h-3.5" />
              </div>
              {item}
            </button>
          ))}
          {available.length === 0 && (
            <div className="text-gray-400 text-sm italic text-center py-8 border-2 border-dashed rounded-xl bg-gray-50">
              所有項目已選入順序中！
            </div>
          )}
        </div>

        {/* Puzzle Placement Slots */}
        <div className="flex-1 space-y-3">
          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
            正確處理流向
          </h4>
          {slots.map((slot, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-8 h-8 shrink-0 rounded-lg bg-[#1a365d] text-white flex justify-center items-center font-bold text-sm">
                {i + 1}
              </div>
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className={`flex-1 p-3.5 rounded-xl border-2 cursor-pointer text-left transition-all text-sm md:text-base ${
                  slot 
                    ? (isCorrect && isFull 
                        ? 'border-green-500 bg-green-50 text-green-800 font-extrabold shadow-sm' 
                        : 'border-[#3B6991] bg-blue-50/40 text-gray-800 font-bold shadow-sm') 
                    : 'border-dashed border-gray-300 bg-gray-50 text-gray-400 h-14 flex items-center font-medium'
                }`}
              >
                {slot || '等待點擊選取...'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {isFull && (
        <div className={`mt-6 p-4 rounded-xl text-sm md:text-base font-bold text-center border-2 animate-fadeIn ${
          isCorrect 
            ? 'bg-green-100 text-green-800 border-green-200' 
            : 'bg-red-50 text-red-650 border-red-200'
        }`}>
          {isCorrect 
            ? '✅ 順序完全正確！(提出問題 Ask -> 搜尋證據 Acquire -> 評讀證據 Appraise -> 應用證據 Apply -> 評估成效 Assess)' 
            : '❌ 排列順序有誤！系統將在 1.2 秒內自動為您重置與洗牌。'}
        </div>
      )}
    </Section>
  );
}
