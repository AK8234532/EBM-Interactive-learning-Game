import { useState, useEffect } from 'react';
import { Check, Code, Search, Database, Plus, ChevronRight, HelpCircle, Terminal, RefreshCw } from 'lucide-react';
import Section from './Section';

interface MockMeshEntry {
  id: string;
  heading: string;
  chinese: string;
  scopeNote: string;
  entryTerms: string[];
  treePath: string[];
}

const mockMeshDb: Record<string, MockMeshEntry> = {
  dysmenorrhea: {
    id: 'D004412',
    heading: 'Dysmenorrhea',
    chinese: '經痛 / 子宮痙攣',
    scopeNote: 'Painful menstruation in women, often associated with uterine contractions and prostaglandins.',
    entryTerms: ['Menstrual Pain', 'Period Pain', 'Menstrual Cramps', 'Dysmenorrheas'],
    treePath: ['Diseases Category', 'Urogenital Diseases', 'Female Urogenital Diseases', 'Dysmenorrhea']
  },
  aspirin: {
    id: 'D001241',
    heading: 'Aspirin',
    chinese: '阿斯匹靈 / 乙醯柳酸',
    scopeNote: 'An anti-inflammatory and antiplatelet agent used to reduce pain, fever, and inflammation, as well as to prevent blood clots.',
    entryTerms: ['Acetylsalicylic Acid', 'ASA', 'Bayer Aspirin', 'Polopiryna'],
    treePath: ['Chemicals and Drugs Category', 'Organic Chemicals', 'Salicylic Acids', 'Aspirin']
  },
  acupuncture: {
    id: 'D015670',
    heading: 'Acupuncture Therapy',
    chinese: '針灸療法',
    scopeNote: 'The treatment of disease, pain, or other conditions by inserting special needles into specific body points.',
    entryTerms: ['Acupuncture', 'Needle Acupuncture', 'Electroacupuncture', 'Pharmacupuncture'],
    treePath: ['Analytical, Diagnostic and Therapeutic Techniques', 'Therapeutics', 'Complementary Therapies', 'Acupuncture Therapy']
  },
  cancer: {
    id: 'D009369',
    heading: 'Neoplasms',
    chinese: '腫瘤 / 癌症',
    scopeNote: 'New abnormal growth of tissue. Malignant neoplasms are commonly called cancers, having the potential to metastasize.',
    entryTerms: ['Cancer', 'Tumors', 'Benign Neoplasms', 'Malignant Neoplasms', 'Oncology'],
    treePath: ['Diseases Category', 'Neoplasms', 'Tumors']
  },
  covid19: {
    id: 'D000086382',
    heading: 'COVID-19',
    chinese: '新冠肺炎 / 新型冠狀病毒疾病',
    scopeNote: 'A viral respiratory disease caused by SARS-CoV-2. It was first identified in December 2019.',
    entryTerms: ['SARS-CoV-2 Infection', 'COVID-19 Pandemic', '2019-nCoV Disease', 'Novel Coronavirus'],
    treePath: ['Diseases Category', 'Infections', 'Viral Diseases', 'Coronavirus Infections', 'COVID-19']
  }
};

export default function Unit7_MeSH() {
  // 假設這是學員勾選的關鍵字狀態
  const [selectedTerms, setSelectedTerms] = useState({
    mesh: false,           // 學員勾選了 MeSH
    freeText1: false,      // 學員勾選了 Menstrual Pain
    freeText2: false      // 學員沒勾 Period Cramps
  });

  // MeSH 查詢模擬器狀態
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDbEntry, setSelectedDbEntry] = useState<MockMeshEntry | null>(mockMeshDb.dysmenorrhea);
  const [pubmedBuilderText, setPubmedBuilderText] = useState<string>('');

  const toggleTerm = (key: 'mesh' | 'freeText1' | 'freeText2') => {
    setSelectedTerms(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // 動態產生字串的函數
  function generateSearchString() {
    let searchArray = [];
    
    if (selectedTerms.mesh) {
      searchArray.push('"Dysmenorrhea"[Mesh]');
    }
    if (selectedTerms.freeText1) {
      searchArray.push('"Menstrual Pain"');
    }
    if (selectedTerms.freeText2) {
      searchArray.push('"Period Cramps"');
    }

    if (searchArray.length === 0) return '(請勾選左側至少一個檢索詞組)';

    // 用 OR 把陣列裡的字串組合起來，並加上括號
    let finalString = "(" + searchArray.join(" OR ") + ")";
    return finalString;
  }

  // 處理模擬器搜尋
  const handleDbSearch = (val: string) => {
    setSearchQuery(val);
    const cleanVal = val.toLowerCase().trim();
    if (!cleanVal) return;

    // 搜尋匹配 heading, chinese 或者是 entry terms
    const matchedKey = Object.keys(mockMeshDb).find(key => {
      const item = mockMeshDb[key];
      return item.heading.toLowerCase().includes(cleanVal) ||
             item.chinese.toLowerCase().includes(cleanVal) ||
             item.entryTerms.some(term => term.toLowerCase().includes(cleanVal)) ||
             item.id.toLowerCase() === cleanVal;
    });

    if (matchedKey) {
      setSelectedDbEntry(mockMeshDb[matchedKey]);
    } else {
      setSelectedDbEntry(null);
    }
  };

  // 將詞彙加入 Builder
  const handleAddToBuilder = (meshTerm: string) => {
    const formatted = `"${meshTerm}"[Mesh]`;
    if (!pubmedBuilderText) {
      setPubmedBuilderText(formatted);
    } else {
      setPubmedBuilderText(prev => `${prev} AND ${formatted}`);
    }
  };

  return (
    <Section id="unit7" unit="第四單元" title="MeSH 是什麼？" bg="bg-white">
      <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
        <strong>MeSH (Medical Subject Headings)</strong> 是美國國家醫學圖書館 (NLM) 的官方醫學控制詞彙字典系統。它就像一個圖書館主管，負責把不同作者對同一個病症的各式俗稱與學名通通歸納在同一個「主題標籤」下。
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* Left Interactive Selection Card */}
        <div className="flex flex-col bg-slate-50 p-6 rounded-2xl border border-gray-200 justify-between text-left">
          <div>
            <h4 className="text-sm font-extrabold text-[#1a365d] mb-4 uppercase tracking-wider flex items-center">
              <span className="w-2 h-2 rounded-full bg-[#3B6991] mr-2"></span>
              請勾選您想放入 OR 概念群組中的字詞：
            </h4>
            
            <div className="space-y-3.5">
              {/* Term 1: MeSH */}
              <button
                type="button"
                onClick={() => toggleTerm('mesh')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-3 cursor-pointer text-left ${
                  selectedTerms.mesh 
                    ? 'border-[#3B6991] bg-white shadow-sm' 
                    : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100/50'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border-2 transition ${
                  selectedTerms.mesh ? 'bg-[#3B6991] border-[#3B6991] text-white' : 'border-gray-300 bg-white'
                }`}>
                  {selectedTerms.mesh && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex flex-col items-start gap-1.5 mb-2">
                    <span className="text-[10px] font-bold bg-[#3B6991]/15 text-[#3B6991] px-2 py-0.5 rounded border border-[#3B6991]/20 whitespace-nowrap">
                      MeSH 官方標籤 (推薦)
                    </span>
                    <span className="font-mono text-base font-black text-gray-900 truncate w-full">"Dysmenorrhea"[Mesh]</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    精準鎖定痛經主題，包含所有子分類。
                  </p>
                </div>
              </button>

              {/* Term 2: Free Text 1 */}
              <button
                type="button"
                onClick={() => toggleTerm('freeText1')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-3 cursor-pointer text-left ${
                  selectedTerms.freeText1 
                    ? 'border-[#428E8E] bg-white shadow-sm' 
                    : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100/50'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border-2 transition ${
                  selectedTerms.freeText1 ? 'bg-[#428E8E] border-[#428E8E] text-white' : 'border-gray-300 bg-white'
                }`}>
                  {selectedTerms.freeText1 && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex flex-col items-start gap-1.5 mb-2">
                    <span className="text-[10px] font-bold bg-[#428E8E]/15 text-[#428E8E] px-2 py-0.5 rounded border border-[#428E8E]/20 whitespace-nowrap">
                      自由字
                    </span>
                    <span className="font-mono text-base font-black text-gray-900 truncate w-full">"Menstrual Pain"</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    搜尋論文中含有此精確俗稱字詞的研究。
                  </p>
                </div>
              </button>

              {/* Term 3: Free Text 2 */}
              <button
                type="button"
                onClick={() => toggleTerm('freeText2')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-3 cursor-pointer text-left ${
                  selectedTerms.freeText2 
                    ? 'border-emerald-600 bg-white shadow-sm' 
                    : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100/50'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border-2 transition ${
                  selectedTerms.freeText2 ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-300 bg-white'
                }`}>
                  {selectedTerms.freeText2 && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex flex-col items-start gap-1.5 mb-2">
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 whitespace-nowrap">
                      自由字
                    </span>
                    <span className="font-mono text-base font-black text-gray-900 truncate w-full">"Period Cramps"</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    搜尋日常最常使用的俚俗字眼，可增加微量補充。
                  </p>
                </div>
              </button>
            </div>
          </div>
          
          <p className="text-[10px] text-gray-400 mt-4 italic font-semibold">
            * 勾選項目將藉由布林 OR 自動編排成正規的檢索語法片段。
          </p>
        </div>
        
        {/* Right Output Preview & Benefit Card */}
        <div className="flex flex-col justify-between border-2 border-slate-200 rounded-2xl p-6 relative overflow-hidden bg-white text-left shadow-sm">
          {/* Output String Terminal */}
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
              <Code className="w-4 h-4 text-[#3B6991]" />
              動態產生的檢索字串 (Search String)：
            </div>
            <div className="bg-gray-950 text-[#60b0b0] border border-gray-900 p-4 rounded-xl text-xs md:text-sm font-mono min-h-[64px] flex items-center break-all shadow-inner select-all leading-relaxed">
              {generateSearchString()}
            </div>
          </div>
          
          {/* Benefit Box */}
          <div className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-200 mt-6">
            <p className="text-xs md:text-sm font-extrabold text-[#166534] flex items-center mb-1">
              💡 運用 MeSH 作為檢索核心的好處
            </p>
            <p className="text-xs text-[#14532D] leading-relaxed">
              只要在 PubMed 語法尾端加上 <code>[Mesh]</code>（例如 <code>"Dysmenorrhea"[Mesh]</code>），資料庫便會強大到<strong>自動對應</strong>包含 Menstrual Pain, Period Pain, Cramps 甚至中文病名或德文譯名的文獻，避免發生研究遺漏！
            </p>
          </div>
        </div>
      </div>

      {/* 🚀 MeSH Database Query Simulator Block */}
      <div className="mt-10 bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-sm text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-[#3B6991]/10 p-2 rounded-xl border border-[#3B6991]/20">
              <Database className="w-5 h-5 text-[#3B6991]" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-[#1a365d]">
                MeSH Database 醫學主題詞查詢模擬器
              </h4>
              <p className="text-xs text-gray-500 font-bold">
                探索 NLM 官方數據庫是如何對應詞彙的
              </p>
            </div>
          </div>
          
          {/* Quick Hot Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">推薦探索:</span>
            {Object.keys(mockMeshDb).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedDbEntry(mockMeshDb[key]);
                  setSearchQuery(mockMeshDb[key].heading);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer border ${
                  selectedDbEntry?.heading === mockMeshDb[key].heading
                    ? 'bg-[#3B6991] text-white border-[#3B6991] shadow-sm'
                    : 'bg-white hover:bg-gray-100 text-gray-600 border-gray-200'
                }`}
              >
                {mockMeshDb[key].heading}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar Input */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4.5 h-4.5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleDbSearch(e.target.value)}
            placeholder="請輸入欲檢索的醫學字彙（如: Aspirin, 經痛, Acupuncture, Cancer, 新冠肺炎...）"
            className="w-full bg-white border-2 border-slate-250 focus:border-[#3B6991] focus:ring-1 focus:ring-[#3B6991] rounded-2xl py-3 pl-11 pr-4 text-xs md:text-sm font-semibold text-gray-800 transition-all outline-none shadow-sm"
          />
        </div>

        {/* Database Search Details Output */}
        {selectedDbEntry ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-inner grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
            {/* Left: Term Card */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black bg-[#3B6991]/10 text-[#3B6991] px-2 py-0.5 rounded border border-[#3B6991]/15 font-mono">
                    {selectedDbEntry.id}
                  </span>
                  <h5 className="font-mono text-lg font-black text-gray-900 leading-none">
                    {selectedDbEntry.heading}
                  </h5>
                </div>
                <span className="text-xs font-extrabold text-[#3B6991] bg-[#3B6991]/5 px-2.5 py-0.5 rounded-full border border-[#3B6991]/10">
                  {selectedDbEntry.chinese}
                </span>
              </div>

              {/* Scope Note */}
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Scope Note (學術詞彙定義說明)
                </span>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                  {selectedDbEntry.scopeNote}
                </p>
              </div>

              {/* Entry Terms Mapping */}
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  🔗 Entry Terms (系統能自動匹配、彙總對應的所有同義字/俚俗俗名)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDbEntry.entryTerms.map((term, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200"
                    >
                      {term}
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-gray-400 italic">
                  * 醫學檢索優勢：不論文獻中寫的是以上的哪一個 Entry Term，只要檢索 {selectedDbEntry.heading}[Mesh] 都會自動精準收錄！
                </p>
              </div>
            </div>

            {/* Right: Actions and PubMed builder */}
            <div className="border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-6 flex flex-col justify-between space-y-4">
              {/* Hierarchy Tree Visualizer */}
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  🌲 NLM MeSH Tree Hierarchy (醫學樹狀結構)
                </span>
                <div className="space-y-1 font-mono text-[11px] font-bold text-gray-500 max-h-[120px] overflow-y-auto bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  {selectedDbEntry.treePath.map((node, index) => (
                    <div key={index} style={{ paddingLeft: `${index * 8}px` }} className="flex items-center gap-1">
                      {index > 0 && <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />}
                      <span className={index === selectedDbEntry.treePath.length - 1 ? 'text-[#3B6991] font-black' : ''}>
                        {node}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add to builder block */}
              <button
                type="button"
                onClick={() => handleAddToBuilder(selectedDbEntry.heading)}
                className="w-full bg-[#3B6991] hover:bg-blue-800 text-white font-extrabold text-xs py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>加到下方 PubMed 建立器</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-slate-250 rounded-2xl p-10 text-center text-gray-400 animate-fadeIn">
            <Database className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-xs md:text-sm font-bold text-slate-500">
              無符合 "{searchQuery}" 的 MeSH 字彙
            </p>
            <p className="text-[11px] text-gray-400 mt-1">
              試著點選上方的「推薦探索」按鈕來一鍵檢視！
            </p>
          </div>
        )}

        {/* Bottom Simulated PubMed Builder Box */}
        <div className="mt-5 bg-gray-950 rounded-2xl p-4 border border-gray-900 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-[#60b0b0] font-mono flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              PUBMED SEARCH BUILDER TERMINAL
            </span>
            {pubmedBuilderText && (
              <button
                type="button"
                onClick={() => setPubmedBuilderText('')}
                className="text-[10px] text-gray-400 hover:text-white flex items-center gap-1 transition-all cursor-pointer font-bold"
              >
                <RefreshCw className="w-3 h-3" />
                <span>重設建立器</span>
              </button>
            )}
          </div>
          <div className="min-h-[48px] bg-black/50 border border-gray-900 p-3.5 rounded-xl font-mono text-xs md:text-sm text-[#EAD5A1] flex items-center break-all">
            {pubmedBuilderText || (
              <span className="text-gray-500 italic">
                * 當您在模擬器中點擊「加到下方 PubMed 建立器」時，語法將自動在此組裝...
              </span>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
