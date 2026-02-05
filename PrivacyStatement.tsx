
import React from 'react';

interface PrivacyStatementProps {
  content: string;
  onReset: () => void;
}

const PrivacyStatement: React.FC<PrivacyStatementProps> = ({ content, onReset }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    alert('Privacy statement gekopieerd naar klembord!');
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-100">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Jouw Privacy Statement</h1>
            <p className="text-slate-500">Gereed om geplaatst te worden op je website.</p>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleCopy}
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 font-medium transition-colors flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
              <span>Kopiëren</span>
            </button>
            <button 
              onClick={onReset}
              className="text-slate-500 hover:text-indigo-600 px-5 py-2.5 rounded-lg border border-slate-200 hover:border-indigo-100 font-medium transition-all"
            >
              Opnieuw beginnen
            </button>
          </div>
        </header>

        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-serif">
          {content}
        </div>

        <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-500">
          <p className="font-semibold mb-2 text-slate-700">Let op:</p>
          <p>Deze tekst is gegenereerd op basis van jouw input. Hoewel wij streven naar juridische nauwkeurigheid, is dit geen officieel juridisch advies. Controleer de verklaring altijd op juistheid voor jouw specifieke situatie.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyStatement;
