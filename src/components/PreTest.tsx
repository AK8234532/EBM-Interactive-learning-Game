import { useState } from 'react';
import { Sparkles, Check, ChevronRight, X, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PreTestProps {
  onComplete: (score: number, email: string, name: string, role: string) => void;
}

interface Question {
  id: number;
  q: string;
  options: { label: string; value: string }[];
  ans: string; // 'A', 'B', or 'C'
}

export default function PreTest({ onComplete }: PreTestProps) {
  const questions: Question[] = [
    {
      id: 1,
      q: "在陳小姐的情境中（25歲陳小姐，原發性經痛，想了解生薑膠囊、物理治療是否能替代傳統消炎藥 NSAIDs），PICO 的「P (病人/問題)」最精確的設定是？",
      options: [
        { label: "(A) 25歲女性", value: "A" },
        { label: "(B) 原發性經痛", value: "B" },
        { label: "(C) 胃炎患者", value: "C" },
        { label: "(D) 25歲原發性經痛女性", value: "D" }
      ],
      ans: "D"
    },
    {
      id: 2,
      q: "若想探討「生薑膠囊」是否有效，它屬於 PICO 的哪一個元素？",
      options: [
        { label: "(A) Intervention (介入)", value: "A" },
        { label: "(B) Comparison (比較)", value: "B" },
        { label: "(C) Outcome (結果)", value: "C" }
      ],
      ans: "A"
    },
    {
      id: 3,
      q: "陳小姐問「痛的時候吃生薑膠囊真的有用嗎？」這屬於哪一種臨床問題？",
      options: [
        { label: "(A) 背景問題 (Background)", value: "A" },
        { label: "(B) 前景問題 (Foreground)", value: "B" }
      ],
      ans: "B"
    },
    {
      id: 4,
      q: "若想同時尋找「經痛」與「生薑」的交集文獻，應使用哪一個布林邏輯？",
      options: [
        { label: "(A) AND", value: "A" },
        { label: "(B) OR", value: "B" },
        { label: "(C) NOT", value: "C" }
      ],
      ans: "A"
    },
    {
      id: 5,
      q: "為了不漏掉文獻，想同時搜尋 Physiotherapy 與 Physical therapy (物理治療的同義詞)，該用什麼邏輯？",
      options: [
        { label: "(A) AND", value: "A" },
        { label: "(B) OR", value: "B" },
        { label: "(C) NOT", value: "C" }
      ],
      ans: "B"
    },
    {
      id: 6,
      q: "關於 MeSH (醫學主題詞)，下列敘述何者正確？",
      options: [
        { label: "(A) 專門用來找最新發表的文章", value: "A" },
        { label: "(B) 能將不同俗名收攏在同一個官方標籤下", value: "B" },
         { label: "(C) 只能用來搜尋藥物", value: "C" },
        { label: "(D) 是由美國國家醫學圖書館 (NLM) 建立與維護的標準化控制語彙表。它作為生物醫學文獻的索引典", value: "D" }
      ],
      ans: "D"
    },
    {
      id: 7,
      q: "PubMed 的切截字 (星號 *) 規定，字根至少需要幾個字母才能作用？",
      options: [
        { label: "(A) 3個", value: "A" },
        { label: "(B) 4個", value: "B" },
        { label: "(C) 5個", value: "C" }
      ],
      ans: "B"
    },
    {
      id: 8,
      q: "若想排除「手術」相關文獻，實證醫學通常建議「謹慎」使用 NOT，原因是？",
      options: [
        { label: "(A) 會讓系統當機", value: "A" },
        { label: "(B) 容易誤刪除同時討論手術與非手術的優質文獻", value: "B" },
        { label: "(C) PubMed 禁用 NOT", value: "C" }
      ],
      ans: "B"
    },
    {
      id: 9,
      q: "若要確認「生薑」的療效，下列哪種文獻的證據等級最高？",
      options: [
        { label: "(A) 專家意見", value: "A" },
        { label: "(B) 觀察性研究", value: "B" },
        { label: "(C) 隨機對照試驗 (RCT)", value: "C" },
        { label: "(D) SR-MA of RCT", value: "D" }
      ],
      ans: "D"
    },
    {
      id: 10,
      q: "最標準且完整的檢索策略寫法通常是？",
      options: [
        { label: "(A) P AND I AND C AND O", value: "A" },
        { label: "(B) P OR I OR C OR O", value: "B" },
        { label: "(C) (P的同義詞聯集) AND (I的同義詞聯集)", value: "C" }
      ],
      ans: "C"
    }
  ];

  // State to track user's selected answers
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [calculatedScore, setCalculatedScore] = useState(0);

  const handleSelect = (questionId: number, value: string) => {
    if (showResults) return;
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const isValidEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const allAnswered = questions.every(q => answers[q.id] !== undefined) && isValidEmail(email) && name.trim().length > 0 && role.trim().length > 0;

  const handleSubmit = () => {
    if (!allAnswered) return;
    setIsSubmitting(true);

    // Calculate score
    let correctCount = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.ans) {
        correctCount += 1;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    setCalculatedScore(score);

    // Add a slight delayed transition for premium feel
    setTimeout(() => {
      setIsSubmitting(false);
      setShowResults(true);
      // Smoothly scroll to top to see score overview
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#1a365d] flex flex-col items-center justify-start py-12 px-4 sm:px-6 lg:px-8 relative overflow-y-auto">
      {/* Dynamic ambient backgrounds */}
      <div 
        className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(circle at 80% 20%, #D8E4F0 0%, transparent 50%), radial-gradient(circle at 20% 80%, #E2EEF8 0%, transparent 50%)' 
        }}
      ></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl w-full space-y-8 bg-white/95 backdrop-blur-md p-6 sm:p-10 rounded-3xl shadow-2xl border border-white/20 relative z-10 my-4"
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#3B6991]/15 text-[#3b6991] text-xs font-black tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#3b6991]" /> 課前測驗
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-[#1a365d] tracking-tight mb-3">
            實證醫學 (EBM) 課前評估
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed font-semibold">
            歡迎來到本互動學習平台！為評估您的實證檢索起點並精準量化進步，請先回答以下 10 題陳小姐痛經情境基礎問答。完成後將立即為您解鎖完整核心教學。
          </p>
        </div>

        {showResults && (
          <div className="bg-green-50/90 border-2 border-green-200 rounded-3xl p-6 text-center shadow-lg animate-fadeIn my-4">
            <h3 className="text-xl sm:text-2xl font-black text-green-800 mb-2 flex items-center justify-center gap-2">
              🎉 課前評估完成！您的分數為：{calculatedScore} 分！
            </h3>
            <p className="text-xs sm:text-sm text-green-700 font-bold mb-4">
              系統已為您詳細標註每題的正確答案。請點擊最下方的「確認成績，開始上課」按鈕解鎖全部教學單元！
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center text-[11px] text-gray-600 font-extrabold">
              <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full border border-green-200">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
                🟢 綠色：正確解答
              </span>
              <span className="flex items-center gap-1.5 bg-red-100 text-red-700 px-3 py-1 rounded-full border border-red-200">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                🔴 紅色：選錯的答案
              </span>
            </div>
          </div>
        )}

        {/* Email and Name Input Fields above pre-test questions */}
        <div className="bg-[#3B6991]/5 border border-[#3B6991]/15 rounded-2xl p-5 sm:p-6 text-left my-4 space-y-4">
          <div className="border-b border-gray-200/50 pb-3 mb-1">
            <h3 className="text-base font-black text-[#1a365d] flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#3B6991] rounded-full inline-block"></span>
              填寫學員基本資料
            </h3>
            <p className="text-xs text-gray-500 font-semibold mt-1">
              請在此輸入您的姓名、職類與常用 Email，完成學習後可在後測結業畫面「一鍵寄送課程前後測成績報告」給自己。
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-black text-gray-700 mb-1.5">
                  學員姓名 <span className="text-red-500 font-bold">*</span>
                </label>
                <input 
                  type="text"
                  id="name"
                  placeholder="請輸入您的姓名 (例如: 王小明)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={showResults}
                  className={`w-full bg-white border-2 border-gray-200 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800 transition-all outline-none ${
                    showResults ? 'opacity-70 bg-gray-50 cursor-not-allowed' : ''
                  }`}
                  required
                />
              </div>

              <div>
                <label htmlFor="role" className="block text-xs font-black text-gray-700 mb-1.5">
                  職類 <span className="text-red-500 font-bold">*</span>
                </label>
                <input 
                  type="text"
                  id="role"
                  placeholder="請輸入您的職類 (例如: 醫師、護理師、藥師)"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={showResults}
                  className={`w-full bg-white border-2 border-gray-200 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800 transition-all outline-none ${
                    showResults ? 'opacity-70 bg-gray-50 cursor-not-allowed' : ''
                  }`}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-black text-gray-700 mb-1.5">
                電子信箱 (Email) <span className="text-red-500 font-bold">*</span>
              </label>
              <input 
                type="email"
                id="email"
                placeholder="請輸入您的 Email (例如: user@example.com)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={showResults}
                className={`w-full bg-white border-2 border-gray-200 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800 transition-all outline-none ${
                  showResults ? 'opacity-70 bg-gray-50 cursor-not-allowed' : ''
                }`}
                required
              />
              {email && !isValidEmail(email) && (
                <p className="text-red-500 text-[11px] font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                  ⚠️ 請輸入正確格式的電子信箱！
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 mt-8">
          {questions.map((q, idx) => {
            const isQuestionSelected = answers[q.id] !== undefined;
            const isUserCorrect = answers[q.id] === q.ans;
            
            return (
              <div 
                key={q.id} 
                className={`p-5 rounded-2xl border-2 transition-all duration-200 text-left ${
                  showResults
                    ? isUserCorrect
                      ? 'border-green-200 bg-green-50/20'
                      : 'border-red-200 bg-red-50/15'
                    : isQuestionSelected 
                      ? 'border-[#3B6991]/40 bg-slate-50/50' 
                      : 'border-slate-100 bg-white'
                }`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className={`flex items-center justify-center font-mono font-black rounded-full text-xs w-6 h-6 shrink-0 mt-0.5 shadow-sm transition-colors duration-300 ${
                    showResults
                      ? isUserCorrect
                        ? 'bg-green-600 text-white'
                        : 'bg-red-500 text-white'
                      : 'bg-[#3B6991] text-white'
                  }`}>
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-sm sm:text-base font-black text-gray-900 leading-snug">
                      {q.q}
                    </h3>
                    {showResults && (
                      <span className={`inline-block text-xs font-black mt-1.5 px-2.5 py-0.5 rounded-full ${
                        isUserCorrect 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-red-100 text-red-700 border border-red-200'
                      }`}>
                        {isUserCorrect ? '✓ 答對了' : `✗ 答錯了 (正確答案為: (${q.ans}))`}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {q.options.map(opt => {
                    const isSelected = answers[q.id] === opt.value;
                    const isCorrect = q.ans === opt.value;
                    
                    let btnStyle = '';
                    let circleStyle = '';
                    let iconNode = null;

                    if (showResults) {
                      if (isCorrect) {
                        btnStyle = 'border-green-500 bg-green-50/60 font-bold text-green-900 shadow-sm';
                        circleStyle = 'bg-green-600 border-green-600 text-white';
                        iconNode = <Check className="w-3 h-3 stroke-[3]" />;
                      } else if (isSelected) {
                        btnStyle = 'border-red-500 bg-red-50/60 font-bold text-red-900 shadow-sm';
                        circleStyle = 'bg-red-500 border-red-500 text-white';
                        iconNode = <X className="w-3 h-3 stroke-[3]" />;
                      } else {
                        btnStyle = 'border-gray-200/50 bg-gray-50/10 text-gray-400 opacity-60';
                        circleStyle = 'border-gray-200 bg-gray-50';
                      }
                    } else {
                      if (isSelected) {
                        btnStyle = 'border-[#3B6991] bg-white shadow-sm font-bold text-[#1a365d]';
                        circleStyle = 'bg-[#3B6991] border-[#3B6991] text-white';
                        iconNode = <Check className="w-3 h-3 stroke-[3]" />;
                      } else {
                        btnStyle = 'border-gray-200/60 bg-gray-50/30 hover:bg-gray-100/50 text-gray-700';
                        circleStyle = 'border-gray-300 bg-white';
                      }
                    }

                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={showResults}
                        onClick={() => handleSelect(q.id, opt.value)}
                        className={`p-3.5 rounded-xl border-2 transition-all duration-150 flex items-center gap-3 text-left ${
                          showResults ? 'cursor-default' : 'cursor-pointer active:scale-98'
                        } ${btnStyle}`}
                      >
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition shrink-0 ${circleStyle}`}>
                          {iconNode}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold leading-tight">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-100">
          {showResults ? (
            <button
              type="button"
              onClick={() => onComplete(calculatedScore, email.trim(), name.trim(), role.trim())}
              className="w-full py-4 rounded-2xl font-black text-sm sm:text-base tracking-wider shadow-lg bg-green-600 hover:bg-green-700 text-white hover:shadow-xl active:scale-98 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              確認成績，開始上課 <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allAnswered || isSubmitting}
              onClick={handleSubmit}
              className={`w-full py-4 rounded-2xl font-black text-sm sm:text-base tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                allAnswered && !isSubmitting
                  ? 'bg-[#3B6991] text-white hover:bg-blue-800 hover:shadow-xl active:scale-98'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  正在分析答案並生成檢測評估...
                </span>
              ) : (
                <>
                  送出前測並確認成績 ({Object.keys(answers).length}/10) <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          )}

          <p className="text-[10px] text-gray-400 text-center mt-3 font-semibold">
            {showResults 
              ? '* 已儲存前測成績。點擊按鈕後將立即為您解鎖所有 8 個學習單元。'
              : '* 答案送出後將永久儲存前測成績（每題 10 分，滿分 100），並立即顯示答題詳情與正確答案。'}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
