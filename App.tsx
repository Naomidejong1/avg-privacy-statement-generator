
import React, { useState } from 'react';
import Questionnaire from './components/Questionnaire';
import PrivacyStatement from './components/PrivacyStatement';
import { QuestionnaireData, Step } from './types';
import { generatePrivacyStatement } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('questionnaire');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: QuestionnaireData) => {
    setStep('generating');
    setError(null);
    try {
      const statement = await generatePrivacyStatement(data);
      setResult(statement);
      setStep('result');
    } catch (err) {
      setError('Er ging iets mis bij het genereren van de verklaring. Probeer het opnieuw.');
      setStep('questionnaire');
    }
  };

  const handleReset = () => {
    setResult('');
    setStep('questionnaire');
  };

  return (
    <div className="min-h-screen">
      {step === 'questionnaire' && (
        <Questionnaire onSubmit={handleFormSubmit} />
      )}

      {step === 'generating' && (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Statement wordt opgesteld...</h2>
          <p className="text-slate-500 animate-pulse">Onze juridische copywriter zet de puntjes op de i.</p>
        </div>
      )}

      {step === 'result' && (
        <PrivacyStatement content={result} onReset={handleReset} />
      )}

      {error && (
        <div className="fixed top-4 right-4 bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-lg shadow-lg z-50 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
          {error}
          <button onClick={() => setError(null)} className="ml-4 font-bold">&times;</button>
        </div>
      )}

      <footer className="py-8 text-center text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} AVG Privacy Statement Generator &bull; Uw partner in digitale privacy
      </footer>
    </div>
  );
};

export default App;
