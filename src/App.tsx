import { useState } from 'react';
import Hero from './components/Hero';
import Unit1_EBM from './components/Unit1_EBM';
import Unit2_FiveSteps from './components/Unit2_FiveSteps';
import Unit3_PICO from './components/Unit3_PICO';
import Unit4_Boolean from './components/Unit4_Boolean';
import Unit5_SearchStrategy from './components/Unit5_SearchStrategy';
import Unit6_PubMedSim from './components/Unit6_PubMedSim';
import Unit7_MeSH from './components/Unit7_MeSH';
import Unit8_EvidencePyramid from './components/Unit8_EvidencePyramid';
import FinalQuiz from './components/FinalQuiz';
import PreTest from './components/PreTest';
import { UnitProgress } from './types';
import emailjs from '@emailjs/browser';

// Initialize EmailJS with the provided public key before React execution
emailjs.init("8WEqhDCPAXD6PCZiv");

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyPf4hXeAuqJ7ongwERGNVeBsh5uAh_E_lrnifDSKnd_gf2_shsP7zcVbFyZoglzvTUhA/exec"; // 請保留這行，讓我可以自行替換網址

export default function App() {
  // Global states for pre-test / post-test mechanics
  const [isPreTestCompleted, setIsPreTestCompleted] = useState(false);
  const [preTestScore, setPreTestScore] = useState(0);
  const [postTestScore, setPostTestScore] = useState(0);

  // EmailJS & Google Sheets dual-submission states
  const [userName, setUserName] = useState('');
  const [userProfession, setUserProfession] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailSentStatus, setEmailSentStatus] = useState<string | null>(null);

  // Default EBM units progress
  const [progress, setProgress] = useState<UnitProgress>({
    unit1: true,
    unit2: false, // interactive slot puzzle starts incomplete
    unit3: true,
    unit4: false, // interactive checkbox synonyms starts incomplete
    unit5: true,
    unit6: true,
    unit7: true,
    unit8: true,
    finalQuiz: false
  });

  // Calculate completed count based on the 8 modules
  const totalUnits = 8;
  const completedCount = [
    progress.unit1,
    progress.unit2,
    progress.unit3,
    progress.unit4,
    progress.unit5,
    progress.unit6,
    progress.unit7,
    progress.unit8
  ].filter(Boolean).length;

  const handleCompleteUnit = (key: keyof UnitProgress, isDone: boolean) => {
    setProgress(prev => ({
      ...prev,
      [key]: isDone
    }));
  };

  const handlePreTestComplete = (score: number, userEmailVal: string, userNameVal: string, userRole: string) => {
    setPreTestScore(score);
    setUserName(userNameVal);
    setUserProfession(userRole);
    setUserEmail(userEmailVal);
    setIsPreTestCompleted(true);
    // Smoothly scroll to top on unlock
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setIsPreTestCompleted(false);
    setPreTestScore(0);
    setPostTestScore(0);
    setUserName('');
    setUserProfession('');
    setUserEmail('');
    setIsSendingEmail(false);
    setEmailSentStatus(null);
    setProgress({
      unit1: true,
      unit2: false, // interactive slot puzzle starts incomplete
      unit3: true,
      unit4: false, // interactive checkbox synonyms starts incomplete
      unit5: true,
      unit6: true,
      unit7: true,
      unit8: true,
      finalQuiz: false
    });
    // Smoothly scroll to top on restart
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendEmail = () => {
    if (!userName.trim() || !userProfession.trim() || !userEmail.trim()) {
      alert("請完整填寫姓名、職類與信箱！");
      return;
    }
    setIsSendingEmail(true);

    const sheetTask = fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // 避免 CORS 錯誤
      body: JSON.stringify({
        email: userEmail.trim(),
        name: userName.trim(),
        profession: userProfession.trim(),
        preTestScore: preTestScore,
        postTestScore: postTestScore
      })
    });

    const emailTask = emailjs.send('service_gbqh0yl', 'template_3zhwe2k', {
      user_email: userEmail.trim(),
      user_name: userName.trim(),
      pre_test_score: preTestScore,
      post_test_score: postTestScore,
    });

    Promise.all([sheetTask, emailTask])
      .then(() => {
        setEmailSentStatus('success');
      })
      .catch((error) => {
        setEmailSentStatus('error');
        console.error("EmailJS or Google Sheet Error:", error);
      })
      .finally(() => {
        setIsSendingEmail(false);
      });
  };

  // Scroll directly to the final quiz
  const handleScrollToQuiz = () => {
    const targetElement = document.getElementById('final-test');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // If pre-test is not completed, block the core teaching screen with PreTest UI
  if (!isPreTestCompleted) {
    return <PreTest onComplete={handlePreTestComplete} />;
  }

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-blue-100 selection:text-[#1a365d] animate-fadeIn">
      
      {/* Hero Header */}
      <Hero 
        completedCount={completedCount} 
        totalCount={totalUnits} 
        onContinue={handleScrollToQuiz} 
      />

      {/* Segment 1 */}
      <Unit1_EBM 
        isCompleted={progress.unit1} 
        onComplete={(done) => handleCompleteUnit('unit1', done)} 
      />

      {/* Segment 2 */}
      <Unit2_FiveSteps 
        isCompleted={progress.unit2} 
        onComplete={(done) => handleCompleteUnit('unit2', done)} 
      />

      {/* Segment 3 */}
      <Unit3_PICO 
        isCompleted={progress.unit3} 
        onComplete={(done) => handleCompleteUnit('unit3', done)} 
      />

      {/* Segment 7 */}
      <Unit7_MeSH />

      {/* Segment 4 */}
      <Unit4_Boolean 
        isCompleted={progress.unit4} 
        onComplete={(done) => handleCompleteUnit('unit4', done)} 
      />

      {/* Segment 5 */}
      <Unit5_SearchStrategy />

      {/* Segment 6 */}
      <Unit6_PubMedSim 
        isCompleted={progress.unit6} 
        onComplete={(done) => handleCompleteUnit('unit6', done)} 
      />

      {/* Segment 8 */}
      <Unit8_EvidencePyramid />

      {/* Segment 9: Final Quiz */}
      <FinalQuiz 
        isCompleted={progress.finalQuiz} 
        preTestScore={preTestScore}
        postTestScore={postTestScore}
        userName={userName}
        setUserName={setUserName}
        userProfession={userProfession}
        setUserProfession={setUserProfession}
        userEmail={userEmail}
        setUserEmail={setUserEmail}
        isSendingEmail={isSendingEmail}
        emailSentStatus={emailSentStatus}
        sendEmail={sendEmail}
        onComplete={(score) => {
          setPostTestScore(score);
          handleCompleteUnit('finalQuiz', true);
        }} 
        onRestart={handleRestart}
      />

      {/* Universal Footer */}
      <footer className="text-center py-12 text-gray-400 text-xs md:text-sm bg-[#fafbfe] border-t border-gray-150 smooth-transition">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-extrabold text-[#1a365d] mb-1">© 2026 實證醫學互動學習平台</p>
          <p className="text-gray-500 font-medium">Designed with precision for EBM clinical query beginners.</p>
          <p className="text-gray-400 text-[10px] mt-4 font-mono">
            Powered by modern React, Vite & Tailwind CSS v4
          </p>
        </div>
      </footer>
    </div>
  );
}
