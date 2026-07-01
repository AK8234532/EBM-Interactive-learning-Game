import { useState } from 'react';
import { Terminal } from 'lucide-react';
import Section from './Section';

export default function Unit5_SearchStrategy() {
  const [operator, setOperator] = useState<'AND' | 'OR' | 'NOT'>('AND');

  const handleToggle = () => {
    if (operator === 'AND') {
      setOperator('OR');
    } else if (operator === 'OR') {
      setOperator('NOT');
    } else {
      setOperator('AND');
    }
  };

  return (
    <Section id="unit5" unit="第六單元" title="搜尋策略設計" bg="bg-white">
      <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
        在實務檢索上，我們會將 P (病患問題詞) 與 I (介入措施詞) 的所有同義詞分別用 <strong>OR</strong> 連結建立群組，最後再將兩大概念群組用 <strong>AND</strong> 串接在一起，達到「同義全包、非同義全扣」的高精準結果。
      </p>
      
      <div className="bg-slate-50 border border-slate-200 p-6 md:p-8 rounded-2xl shadow-sm">
        <div className="flex flex-col md:flex-row items-center mb-8 relative gap-6">
          
          {/* P Group */}
          <div className="flex-1 bg-white border-2 border-blue-100 rounded-xl p-5 shadow-sm w-full animate-fadeIn">
            <h4 className="text-sm font-bold text-blue-900 border-b-2 border-blue-50 pb-2 mb-3">
              P (原發性經痛) 的同義詞群 (OR關係)
            </h4>
            <ul className="text-xs md:text-sm space-y-2 text-gray-600 list-disc pl-5 font-mono">
              <li>Dysmenorrhea</li>
              <li>Menstrual Pain</li>
              <li>Period Pain</li>
            </ul>
          </div>
          
          {/* Joiner */}
          <div className="flex flex-col items-center justify-center shrink-0">
            <button 
              type="button"
              onClick={handleToggle}
              className={`cursor-pointer font-black text-xs md:text-sm px-5 py-3 rounded-xl shadow-md tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 border-4 flex flex-col items-center justify-center gap-1 min-w-[120px] ${
                operator === 'AND' 
                  ? 'bg-emerald-500 border-emerald-300 text-white shadow-emerald-100 hover:bg-emerald-600' 
                  : 'bg-red-500 border-red-300 text-white shadow-red-105 hover:bg-red-600'
              }`}
            >
              <span className="text-lg font-black tracking-widest">{operator}</span>
              <span className="text-[10px] bg-black/15 px-1.5 py-0.5 rounded font-bold text-white/90 select-none">
                點擊切換邏輯
              </span>
            </button>
          </div>
          
          {/* I Group */}
          <div className="flex-1 bg-white border-2 border-blue-100 rounded-xl p-5 shadow-sm w-full animate-fadeIn">
            <h4 className="text-sm font-bold text-emerald-950 border-b-2 border-emerald-50 pb-2 mb-3">
              I (生薑萃取) 的同義詞群 (OR關係)
            </h4>
            <ul className="text-xs md:text-sm space-y-2 text-gray-600 list-disc pl-5 font-mono">
              <li>Ginger</li>
              <li>Zingiber officinale</li>
              <li>Ginger extract</li>
            </ul>
          </div>
          
        </div>
        
        {/* final search code console */}
        <div className="bg-[#1a365d] rounded-2xl p-5 md:p-6 shadow-md text-white">
          <h4 className="text-xs font-bold text-blue-200 mb-3.5 flex items-center uppercase tracking-wider">
            <Terminal className="w-4 h-4 mr-2 text-emerald-400" />
            最終產生的檢索策略 (Ready for database):
          </h4>
          <p className="text-xs md:text-base font-mono leading-relaxed font-bold break-words whitespace-pre-wrap select-all">
            <span className="text-[#98D2D2]">(Dysmenorrhea OR Menstrual Pain OR Period Pain)</span>{" "}
            <span className={`mx-1 md:mx-2 font-black px-2 py-0.5 rounded transition-all duration-300 ${
              operator === 'AND' ? 'text-emerald-400 bg-emerald-950/80 border border-emerald-500' : 'text-red-450 bg-red-950/80 border border-red-500'
            }`}>
              {operator}
            </span>{" "}
            <span className="text-[#98D2D2]">(Ginger OR Zingiber officinale OR Ginger extract)</span>
          </p>
        </div>

        {/* Detailed Explanation feedback */}
        <div className="mt-6 transition-all duration-300">
          {operator === 'AND' && (
            <div className="bg-emerald-50 border-2 border-emerald-250 rounded-2xl p-5 text-gray-700 animate-fadeIn">
              <h5 className="flex items-center text-sm md:text-base font-black text-emerald-800 mb-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-xs mr-2 font-black">✓</span>
                為什麼 AND（交集）是正確答案？
              </h5>
              <p className="text-xs md:text-sm text-emerald-700 leading-relaxed font-medium">
                <strong>「經痛概念群組」AND「生薑概念群組」：</strong>這是經典的跨性質概念交集。資料庫檢索時，會撈出同時符合這兩種特徵的文獻（兩者交集）。這樣能精準過濾掉「只有提經痛但沒講生薑」或者「只有研究生薑但無用於舒緩生理經痛」的大量冗餘文獻。
              </p>
              <div className="mt-3 text-[11px] text-emerald-600 bg-emerald-100/50 p-2.5 rounded-lg border border-emerald-200">
                ⭐ 這是能為陳小姐找到完美對症臨床文獻的唯一合適解法。
              </div>
            </div>
          )}

          {operator === 'OR' && (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 text-gray-700 animate-fadeIn">
              <h5 className="flex items-center text-sm md:text-base font-black text-red-800 mb-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs mr-2 font-black">✗</span>
                為什麼 OR（聯集）是錯誤的？
              </h5>
              <p className="text-xs md:text-sm text-red-700 leading-relaxed font-medium animate-fadeIn">
                <strong>「經痛概念群組」OR「生薑概念群組」：</strong>OR 代表只要符合其中任何一項條件（任一有就包含）就能檢出。如果這樣連接兩大概念，資料庫將搜出「全世界所有關於生理期經痛的研究」（即使裡面隻字沒提生薑）再加上「所有關於生薑的研究」（包含用於烹飪食譜、提神，與婦科無關），這會導致檢索到數十萬筆無關雜訊，完全失去聚焦意義。
              </p>
            </div>
          )}

          {operator === 'NOT' && (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 text-gray-700 animate-fadeIn">
              <h5 className="flex items-center text-sm md:text-base font-black text-red-800 mb-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs mr-2 font-black">✗</span>
                為什麼 NOT（排除）是錯誤的？
              </h5>
              <p className="text-xs md:text-sm text-red-700 leading-relaxed font-medium animate-fadeIn">
                <strong>「經痛概念群組」NOT「生薑概念群組」：</strong>NOT 的含意是從前者的結果中「排除」後者。如果這麼寫，那意思就是：「幫我搜尋所有探討生理期經痛的研究，但只要文章裡有提及生薑萃取的通通刪除排除掉！」這樣做會主動把你最想找、也是對陳小姐最有用的「生薑舒緩經痛」完美研究一刀切除，完全本末顛倒！
              </p>
            </div>
          )}
        </div>

      </div>
    </Section>
  );
}
