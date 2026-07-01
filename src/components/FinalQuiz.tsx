import { useState, useEffect } from 'react';
import { Award, PlayCircle, RotateCcw, Mail, Send, Check, X, ChevronRight } from 'lucide-react';
import Section from './Section';

interface FinalQuizProps {
  onComplete: (score: number) => void;
  isCompleted: boolean;
  preTestScore: number;
  postTestScore: number;
  userName: string;
  setUserName: (val: string) => void;
  userProfession: string;
  setUserProfession: (val: string) => void;
  userEmail: string;
  setUserEmail: (val: string) => void;
  isSendingEmail: boolean;
  emailSentStatus: string | null;
  sendEmail: () => void;
  onRestart?: () => void;
}

interface Question {
  q: string;
  options: string[];
  ans: number;
}

export default function FinalQuiz({ 
  onComplete, 
  isCompleted, 
  preTestScore, 
  postTestScore, 
  userName,
  setUserName,
  userProfession,
  setUserProfession,
  userEmail,
  setUserEmail,
  isSendingEmail,
  emailSentStatus,
  sendEmail,
  onRestart 
}: FinalQuizProps) {
  const questions: Question[] = [
    { 
      q: "在林爺爺的情境中（80歲林爺爺髖部骨折，家屬擔心打嗎啡會引起「術後譫妄」，想了解褪黑激素、神經阻斷術 FICB 是否能預防），最精確的「P (病人特徵)」是？", 
      options: [
        "(A) 80歲男性", 
        "(B) 髖部骨折的老年人",
        "(C) 使用嗎啡的人",
        "(D) 髖部骨折的80歲男性"
      ], 
      ans: 3 
    },
    { 
      q: "家屬想比較「神經阻斷術 (FICB)」與「嗎啡 (Opioids)」，「嗎啡」屬於哪一個元素？", 
      options: [
        "(A) Intervention (介入)", 
        "(B) Comparison (比較)",
        "(C) Outcome (結果)"
      ], 
      ans: 1 
    },
    { 
      q: "家屬最擔心的「術後譫妄 (Delirium)」，屬於哪一個元素？", 
      options: [
        "(A) P (病人特徵)", 
        "(B) I (介入措施)",
        "(C) O (臨床結果)"
      ], 
      ans: 2 
    },
    { 
      q: "若要搜尋「褪黑激素 (Melatonin)」及其其他藥物同義詞，同義詞間應使用什麼邏輯？", 
      options: [
        "(A) AND", 
        "(B) OR",
        "(C) NOT"
      ], 
      ans: 1 
    },
    { 
      q: "當你把「髖部骨折」群組與「譫妄」群組組合時，應使用哪種邏輯來精準縮小範圍？", 
      options: [
        "(A) AND", 
        "(B) OR",
        "(C) NOT"
      ], 
      ans: 0 
    },
    { 
      q: "為了讓文獻找得既精準又完整，最佳的搜尋策略是？", 
      options: [
        "(A) 只用 MeSH (醫學主題詞)", 
        "(B) 只用自由詞彙",
        "(C) 將 MeSH 與自由詞彙用 OR 合併使用"
      ], 
      ans: 2 
    },
    { 
      q: "譫妄英文是 Delirium。若想用切截字找 Delirium, Delirious，下列哪種打法在 PubMed 中有效？", 
      options: [
        "(A) Del*", 
        "(B) Deli*",
        "(C) De*",
        "(D) Deliri*"
      ], 
      ans: 3 
    },
    { 
      q: "如果搜尋「譫妄 AND 止痛藥」找出數萬篇文獻，如何最有效地「縮小」結果？", 
      options: [
        "(A) 把 AND 換成 OR", 
        "(B) 再加一個 AND 條件，如「AND 髖部骨折」",
        "(C) 全改用自由詞彙"
      ], 
      ans: 1 
    },
    { 
      q: "搜尋出四篇文獻，依據實證金字塔，哪一篇證據等級最高？", 
      options: [
        "(A) 系統性回顧 (Systematic Review)", 
        "(B) 單一隨機對照試驗 (RCT)",
        "(C) 個案報告 (Case Report)",
        "(D) SR-MA of RCT"
      ], 
      ans: 3 
    },
    { 
      q: "若搜尋不到文獻，下列哪一個調整方式最「不合理」？", 
      options: [
        "(A) 檢查是否拼錯字", 
        "(B) 把 P、I、O 群組之間的 AND 全部改成 OR",
        "(C) 減少 AND 的條件 (例如先拿掉 O)"
      ], 
      ans: 1 
    }
  ];

  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [calculatedScore, setCalculatedScore] = useState(0);

  const handleAnswer = (index: number) => {
    const updatedAnswers = { ...answers, [currentQ]: index };
    setAnswers(updatedAnswers);
    
    let nextCorrect = correctCount;
    if (index === questions[currentQ].ans) {
      nextCorrect = correctCount + 1;
      setCorrectCount(nextCorrect);
    }
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      let correct = 0;
      questions.forEach((q, qIdx) => {
        if (updatedAnswers[qIdx] === q.ans) {
          correct++;
        }
      });
      const finalScore = Math.round((correct / questions.length) * 100);
      setCalculatedScore(finalScore);
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setCorrectCount(0);
    setFinished(false);
    setStarted(false);
    setAnswers({});
    setShowResults(false);
    setCalculatedScore(0);
    if (onRestart) {
      onRestart();
    }
  };

  // State 2.5: Detailed Results Review (just like Pre-Test)
  if (showResults && !finished && !isCompleted) {
    return (
      <Section id="final-test" unit="最終挑戰" title="課後測驗成績評估" bg="bg-slate-50">
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-gray-200 max-w-4xl mx-auto">
          
          <div className="bg-green-50/90 border-2 border-green-200 rounded-3xl p-6 text-center shadow-lg animate-fadeIn mb-8">
            <h3 className="text-xl sm:text-2xl font-black text-green-800 mb-2 flex items-center justify-center gap-2">
              🎉 課後測驗完成！您的分數為：{calculatedScore} 分！
            </h3>
            <p className="text-xs sm:text-sm text-green-700 font-bold mb-4">
              系統已為您詳細標註每題的正確答案與您當時的作答。請點擊最下方的「確認成績，領取證書」解鎖您的專屬結業證書！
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

          <div className="space-y-6 mt-8">
            {questions.map((q, idx) => {
              const selectedOptIdx = answers[idx];
              const isUserCorrect = selectedOptIdx === q.ans;
              
              return (
                <div 
                  key={idx} 
                  className={`p-5 sm:p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                    isUserCorrect
                      ? 'border-green-200 bg-green-50/20'
                      : 'border-red-200 bg-red-50/15'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <span className={`flex items-center justify-center font-mono font-black rounded-full text-xs w-6 h-6 shrink-0 mt-0.5 shadow-sm transition-colors duration-300 ${
                      isUserCorrect ? 'bg-green-600 text-white' : 'bg-red-500 text-white'
                    }`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-sm sm:text-base font-black text-gray-900 leading-snug">
                        {q.q}
                      </h3>
                      <span className={`inline-block text-xs font-black mt-1.5 px-2.5 py-0.5 rounded-full ${
                        isUserCorrect 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-red-100 text-red-700 border border-red-200'
                      }`}>
                        {isUserCorrect ? '✓ 答對了' : `✗ 答錯了 (正確答案為: ${q.options[q.ans]})`}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selectedOptIdx === oIdx;
                      const isCorrect = q.ans === oIdx;
                      
                      let btnStyle = '';
                      let circleStyle = '';
                      let iconNode = null;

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

                      return (
                        <div
                          key={oIdx}
                          className={`p-3.5 rounded-xl border-2 transition-all duration-150 flex items-center gap-3 text-left ${btnStyle}`}
                        >
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition shrink-0 ${circleStyle}`}>
                            {iconNode}
                          </div>
                          <span className="text-xs sm:text-sm font-semibold leading-tight">{opt}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-slate-150 mt-8">
            <button
              type="button"
              onClick={() => {
                setFinished(true);
                onComplete(calculatedScore);
              }}
              className="w-full py-4 rounded-2xl font-black text-sm sm:text-base tracking-wider shadow-lg bg-green-600 hover:bg-green-700 text-white hover:shadow-xl active:scale-98 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              確認成績，領取證書 <ChevronRight className="w-5 h-5" />
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-3 font-semibold">
              * 點擊確認後將保存後測分數（每題 10 分，滿分 100），並立即簽發您的結業證書。
            </p>
          </div>

        </div>
      </Section>
    );
  }

  // State 3: Certificate display
  if (finished || isCompleted) {
    return (
      <Section id="final-test" unit="結業" title="學習完成度" bg="bg-[#1a365d]">
        <div className="bg-[#FFFDF5] p-8 md:p-12 rounded-2xl shadow-2xl border-[6px] border-double border-[#EAD5A1] text-center relative overflow-hidden max-w-2xl mx-auto animate-fadeIn">
          {/* Decorative watermark */}
          <div className="absolute top-0 right-0 p-4 opacity-5 text-[#8B6B22] pointer-events-none">
            <Award className="w-56 h-56" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#8B6B22] mb-2 font-serif tracking-tight">
            結業證書
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mb-6 uppercase tracking-widest font-extrabold">
            Certificate of Completion
          </p>

          {userName && (
            <p className="text-lg md:text-xl font-bold text-[#1a365d] border-b border-[#EAD5A1]/40 pb-2 mb-6 max-w-xs mx-auto">
              學員：{userName} {userProfession && `(${userProfession})`}
            </p>
          )}
          
          <p className="text-base md:text-lg mb-8 text-gray-755 font-medium">
            恭喜您圓滿完成了 <strong>實證醫學 (EBM) 臨床檢索基礎課程</strong>！
          </p>
          
          {/* Double numerical cards display (side-by-side) */}
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8 text-left">
            {/* Pre-test card */}
            <div className="bg-[#3B6991]/10 border border-[#3B6991]/25 rounded-2xl p-4 text-center shadow-sm">
              <div className="text-[10px] sm:text-xs text-[#3B6991] font-black tracking-wider uppercase mb-1">
                PRE-TEST SCORE
              </div>
              <div className="text-xs font-bold text-[#5c8eb8] mb-2">課前測驗成績</div>
              <div className="text-2xl sm:text-4xl font-black text-[#1a365d] font-mono">
                {preTestScore} <span className="text-xs sm:text-sm font-extrabold text-[#3B6991]">分</span>
              </div>
            </div>

            {/* Post-test card */}
            <div className="bg-[#428E8E]/10 border border-[#428E8E]/25 rounded-2xl p-4 text-center shadow-sm">
              <div className="text-[10px] sm:text-xs text-[#428E8E] font-black tracking-wider uppercase mb-1">
                POST-TEST SCORE
              </div>
              <div className="text-xs font-bold text-[#428E8E] mb-2">課後測驗成績</div>
              <div className="text-2xl sm:text-4xl font-black text-[#1a365d] font-mono">
                {postTestScore} <span className="text-xs sm:text-sm font-extrabold text-[#428E8E]">分</span>
              </div>
            </div>
          </div>

          {/* EmailJS & Google Sheets Dual-Submission Form Block */}
          <div className="bg-[#3B6991]/5 border border-[#3B6991]/15 rounded-2xl p-6 mb-8 text-left max-w-md mx-auto shadow-inner space-y-4">
            <h4 className="text-sm font-black text-[#1a365d] mb-0.5 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-[#3B6991]" /> 寄送成績單
            </h4>
            <p className="text-[11px] text-gray-500 font-bold leading-relaxed">
              請輸入您的姓名、職類與 Email，我們將透過 EmailJS 寄送成績單至您的信箱，並登錄至 Google Sheet 學習紀錄。
            </p>

            {emailSentStatus === 'success' ? (
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-xs font-bold flex items-center gap-2 animate-fadeIn">
                <span className="text-lg">✅</span>
                <span>成績已成功登錄並寄送至您的信箱！</span>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-black text-gray-500 mb-1">學員姓名</label>
                  <input 
                    type="text"
                    placeholder="請輸入您的姓名"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-white border-2 border-gray-200 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-800 transition-all outline-none"
                    disabled={isSendingEmail}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-500 mb-1">專業職類</label>
                  <input 
                    type="text"
                    placeholder="請輸入您的職類 (如: 醫師、護理師)"
                    value={userProfession}
                    onChange={(e) => setUserProfession(e.target.value)}
                    className="w-full bg-white border-2 border-gray-200 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-800 transition-all outline-none"
                    disabled={isSendingEmail}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-500 mb-1">電子信箱 (Email)</label>
                  <input 
                    type="email"
                    placeholder="請輸入 Email 以接收成績單"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full bg-white border-2 border-gray-200 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-800 transition-all outline-none"
                    disabled={isSendingEmail}
                  />
                </div>

                <button
                  type="button"
                  onClick={sendEmail}
                  disabled={isSendingEmail}
                  className={`w-full py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer ${
                    !isSendingEmail
                      ? 'bg-[#3B6991] hover:bg-blue-800 text-white hover:shadow-lg active:scale-98'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  {isSendingEmail ? '處理中...' : '寄送成績單'}
                </button>

                {emailSentStatus === 'error' && (
                  <p className="text-red-500 text-[10px] font-bold animate-pulse text-center">
                    ❌ 處理失敗，請稍後再試。
                  </p>
                )}

                {userEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail.trim()) && (
                  <p className="text-red-500 text-[10px] font-bold text-center">
                    ⚠️ 請輸入正確的信箱格式。
                  </p>
                )}
              </div>
            )}
          </div>

          {postTestScore >= 80 ? (
            <p className="text-green-700 font-extrabold text-sm md:text-base mb-6 bg-green-50 border border-green-200 py-3.5 px-5 rounded-xl inline-block max-w-lg mx-auto">
              🎉 表現極為優異！您已具備為林爺爺制定臨床 PICO 與 PubMed 實證布林策略的卓越能力。
            </p>
          ) : (
            <p className="text-orange-600 font-extrabold text-sm md:text-base mb-6 bg-orange-50 border border-orange-200 py-3.5 px-5 rounded-xl inline-block max-w-lg mx-auto">
              💪 還有一點進步空間！建議回頭複習 PICO 元素、布林邏輯與證據金字塔等單元，再次挑戰喔！
            </p>
          )}

          <div className="mt-4 flex justify-center">
            <button 
              type="button"
              onClick={resetQuiz} 
              className="text-[#3B6991] font-bold text-sm flex items-center justify-center gap-1.5 hover:text-blue-800 transition py-2 px-4 rounded-lg hover:bg-gray-100 cursor-pointer animate-pulse"
            >
              <RotateCcw className="w-4 h-4" /> 重新前後測
            </button>
          </div>
        </div>
      </Section>
    );
  }

  // State 2: Quiz active question
  if (started) {
    return (
      <Section id="final-test" unit="最終挑戰" title="結業測驗" bg="bg-[#F4F7FB]">
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-gray-200">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <span className="text-gray-400 font-bold text-xs uppercase tracking-wider text-left">
              後測：臨床實戰題 {currentQ + 1} / {questions.length}
            </span>
            <div className="flex gap-1.5">
              {questions.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                    i === currentQ 
                      ? 'bg-[#3B6991] scale-125' 
                      : i < currentQ 
                        ? 'bg-[#428E8E]' 
                        : 'bg-gray-200'
                  }`}
                ></div>
              ))}
            </div>
          </div>
          
          <h3 className="text-xl md:text-2xl font-black text-[#1a365d] mb-8 leading-snug text-left">
            {questions[currentQ].q}
          </h3>
          
          <div className="space-y-4">
            {questions[currentQ].options.map((opt, i) => (
              <button 
                key={i} 
                type="button"
                onClick={() => handleAnswer(i)}
                className="block w-full text-left p-4.5 rounded-xl border-2 border-gray-150 bg-white hover:bg-blue-50/40 hover:border-[#3B6991] active:scale-99 transition-all text-sm md:text-base font-semibold text-gray-700 shadow-sm cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </Section>
    );
  }

  // State 1: Introductory Screen
  return (
    <Section id="final-test" unit="最終挑戰" title="結業測驗" bg="bg-[#F4F7FB]">
      <div className="flex flex-col md:flex-row items-center gap-10 py-8 px-4">
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1a365d] mb-4">
            準備好開箱您的學習成果了嗎？
          </h3>
          <p className="text-base text-gray-650 mb-8 leading-relaxed">
            完成了前八個單元，您已具備建置高品質 PubMed 檢索與臨床實證分析的能力。現在，我們為您設計了全新情境「林爺爺譫妄」的 10 題臨床後測試題，來完美驗收您的實戰成長！
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <button 
              type="button"
              onClick={() => setStarted(true)} 
              className="inline-flex bg-[#F4D03F] text-[#8B6B22] border border-[#EAD5A1] hover:bg-[#F1C40F] active:scale-95 px-8 py-3.5 rounded-xl font-extrabold text-base md:text-lg shadow-lg transition-all items-center hover:shadow-xl cursor-pointer"
            >
              <PlayCircle className="w-5 h-5 mr-2" /> 開始課後測驗 (共 10 題)
            </button>
            <button 
              type="button"
              onClick={() => {
                const target = document.getElementById('unit1');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="text-gray-500 hover:text-[#3B6991] hover:bg-slate-100 text-sm font-bold transition py-2 px-4 rounded-xl cursor-pointer"
            >
              我還想再複習一下前面單元
            </button>
          </div>
        </div>
        
        <div className="w-40 h-40 md:w-44 md:h-44 rounded-full border-[10px] border-white flex items-center justify-center bg-gray-50 shadow-xl shrink-0">
          <Award className="w-20 h-20 text-[#428E8E] animate-bounce" />
        </div>
      </div>
    </Section>
  );
}
