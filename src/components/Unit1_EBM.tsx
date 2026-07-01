import { useState } from 'react';
import { FileText, Stethoscope, Users, HelpCircle } from 'lucide-react';
import Section from './Section';

interface Unit1Props {
  onComplete: (isFinished: boolean) => void;
  isCompleted: boolean;
}

export default function Unit1_EBM({ onComplete, isCompleted }: Unit1Props) {
  const [quizAns, setQuizAns] = useState<string | null>(null);

  const handleSelectQuiz = (opt: string) => {
    setQuizAns(opt);
    if (opt.includes('B. 網路偏方')) {
      onComplete(true);
    }
  };

  return (
    <Section id="unit1" unit="第一單元" title="EBM是什麼？" bg="bg-white">
      <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
        實證醫學 (Evidence-Based Medicine, EBM) 是將<strong>「最佳研究證據 (Best Evidence)」</strong>、<strong>「臨床專業經驗 (Clinical Expertise)」</strong>與<strong>「病人價值與期望 (Patient Values)」</strong>三者整合，為病人做出最合適醫療決策的系統化科學過程。
      </p>

      <h3 className="font-extrabold text-lg md:text-xl text-[#1a365d] text-center mb-8">
        EBM 決策的核心：三大核心支柱
      </h3>
      
      {/* Venn Diagram Stack */}
      <div className="relative h-64 mx-auto mb-12 max-w-sm">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 md:w-36 md:h-36 rounded-full bg-blue-50 border-2 border-blue-200 flex flex-col items-center justify-start pt-6 font-bold text-blue-800 z-10 shadow-sm transition-all hover:scale-105">
          <FileText className="w-6 h-6 mb-1 text-blue-600 opacity-80" />
          <span className="text-sm">最佳證據</span>
          <span className="text-[10px] font-normal text-blue-500">Best Evidence</span>
        </div>
        
        <div className="absolute bottom-4 left-0 w-32 h-32 md:w-36 md:h-36 rounded-full bg-green-50 border-2 border-green-200 flex flex-col items-center justify-end pb-6 font-bold text-green-800 z-10 shadow-sm transition-all hover:scale-105">
          <Stethoscope className="w-6 h-6 mb-1 text-green-600 opacity-80" />
          <span className="text-sm">臨床經驗</span>
          <span className="text-[10px] font-normal text-green-600">Clinical Expertise</span>
        </div>
        
        <div className="absolute bottom-4 right-0 w-32 h-32 md:w-36 md:h-36 rounded-full bg-orange-50 border-2 border-orange-200 flex flex-col items-center justify-end pb-6 font-bold text-orange-800 z-10 shadow-sm transition-all hover:scale-105">
          <Users className="w-6 h-6 mb-1 text-orange-600 opacity-80" />
          <span className="text-sm">病人價值</span>
          <span className="text-[10px] font-normal text-orange-600">Patient Values</span>
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-black text-xl z-20 text-[#1a365d] bg-white/95 backdrop-blur rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg border-4 border-white transition-all hover:scale-110">
          <span className="text-[#3B6991] font-bold text-lg tracking-wider">EBM</span>
        </div>
      </div>
      
      {/* Mini Quiz block */}
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h4 className="font-extrabold text-base md:text-lg mb-4 flex items-center text-[#1a365d]">
          <HelpCircle className="w-5 h-5 mr-2 text-blue-500" />
          小測驗：自我觀念檢測
        </h4>
        <p className="text-sm md:text-base mb-4 text-gray-700 font-medium">
          根據實證醫學 (EBM) 的定義，下列何者「不屬於」科學決策的組成三大要素？
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {[
            'A. 最佳研究科學證據', 
            'B. 網路論壇口碑偏方', 
            'C. 病人的個人意願與價值', 
            'D. 臨床醫護人員實務經驗'
          ].map((opt) => (
            <button 
              key={opt} 
              type="button"
              onClick={() => handleSelectQuiz(opt)}
              className={`text-left p-3.5 rounded-xl border-2 transition-all ${
                quizAns === opt 
                  ? 'border-[#3B6991] bg-blue-50 text-[#3B6991] font-bold shadow-sm' 
                  : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        
        {quizAns && (
          <div className={`mt-4 p-4 rounded-xl text-sm font-semibold text-center animate-fadeIn ${
            quizAns.includes('偏方') 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-600 border border-red-200'
          }`}>
            {quizAns.includes('偏方') 
              ? '✅ 答對了！實證醫療決策必須仰望科學事實與客觀臨床效益，不應採信缺乏根據的坊間或網路偏方。' 
              : '❌ 答錯了，再試一下！提醒：臨床經驗、科學證據與病患偏好皆是核心成分。'}
          </div>
        )}
      </div>
    </Section>
  );
}
