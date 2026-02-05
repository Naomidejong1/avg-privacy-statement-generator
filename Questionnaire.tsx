
import React, { useState } from 'react';
import { QuestionnaireData } from '../types';

interface QuestionnaireProps {
  onSubmit: (data: QuestionnaireData) => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<QuestionnaireData>({
    company: { name: '', kvk: '', address: '', email: '', phone: '', websiteUrl: '' },
    personalDataTypes: [],
    purposes: [],
    legalBasis: [],
    retentionPeriods: '',
    thirdParties: { shared: false, categories: [] },
    cookies: { functional: true, analytical: false, marketing: false, googleAnalytics: false, marketingPixels: false },
    securityMeasures: '',
    rightsConfirmed: true,
    minorsTargeted: false,
    changesCommunication: 'Via een update op onze website.',
  });

  const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      company: { ...prev.company, [name]: value }
    }));
  };

  const handleCheckboxGroup = (listName: 'personalDataTypes' | 'purposes' | 'legalBasis', value: string) => {
    setFormData(prev => {
      const current = prev[listName];
      const updated = current.includes(value) 
        ? current.filter(item => item !== value) 
        : [...current, value];
      return { ...prev, [listName]: updated };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const sectionClasses = "bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8";
  const labelClasses = "block text-sm font-semibold text-slate-700 mb-1";
  const inputClasses = "w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none";
  const checkboxLabelClasses = "flex items-center space-x-3 cursor-pointer p-2 hover:bg-slate-50 rounded-lg transition-colors";

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto py-10 px-4">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Statement Generator</h1>
        <p className="text-slate-600">Vul de onderstaande vragenlijst in om een AVG-proof privacyverklaring te genereren.</p>
      </header>

      {/* 1. Bedrijfsgegevens */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
          Bedrijfsgegevens
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Bedrijfsnaam</label>
            <input type="text" name="name" value={formData.company.name} onChange={handleCompanyChange} required className={inputClasses} placeholder="Bijv. Janssen Webdesign" />
          </div>
          <div>
            <label className={labelClasses}>KvK-nummer</label>
            <input type="text" name="kvk" value={formData.company.kvk} onChange={handleCompanyChange} required className={inputClasses} placeholder="12345678" />
          </div>
          <div className="md:col-span-2">
            <label className={labelClasses}>Vestigingsadres</label>
            <input type="text" name="address" value={formData.company.address} onChange={handleCompanyChange} required className={inputClasses} placeholder="Straatnaam 1, 1234 AB Plaats" />
          </div>
          <div>
            <label className={labelClasses}>E-mailadres</label>
            <input type="email" name="email" value={formData.company.email} onChange={handleCompanyChange} required className={inputClasses} placeholder="info@bedrijf.nl" />
          </div>
          <div>
            <label className={labelClasses}>Telefoonnummer</label>
            <input type="tel" name="phone" value={formData.company.phone} onChange={handleCompanyChange} required className={inputClasses} placeholder="06-12345678" />
          </div>
          <div className="md:col-span-2">
            <label className={labelClasses}>Website URL</label>
            <input type="url" name="websiteUrl" value={formData.company.websiteUrl} onChange={handleCompanyChange} required className={inputClasses} placeholder="https://www.bedrijf.nl" />
          </div>
        </div>
      </section>

      {/* 2. Persoonsgegevens */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
          Welke persoonsgegevens verzamel je?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {['Voor- en achternaam', 'E-mailadres', 'Telefoonnummer', 'Adresgegevens', 'IP-adres', 'Geboortedatum', 'Betaalgegevens', 'Locatiegegevens', 'Gegevens over jouw surfgedrag'].map(item => (
            <label key={item} className={checkboxLabelClasses}>
              <input 
                type="checkbox" 
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                checked={formData.personalDataTypes.includes(item)}
                onChange={() => handleCheckboxGroup('personalDataTypes', item)}
              />
              <span className="text-slate-700">{item}</span>
            </label>
          ))}
        </div>
      </section>

      {/* 3. Doeleinden */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">3</span>
          Doeleinden van verwerking
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {['Contact opnemen', 'Offertes uitbrengen', 'Dienstverlening uitvoeren', 'Nieuwsbrieven versturen', 'Betalingen afhandelen', 'Marketing doeleinden', 'Analyseren van surfgedrag', 'Wettelijke verplichtingen'].map(item => (
            <label key={item} className={checkboxLabelClasses}>
              <input 
                type="checkbox" 
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                checked={formData.purposes.includes(item)}
                onChange={() => handleCheckboxGroup('purposes', item)}
              />
              <span className="text-slate-700">{item}</span>
            </label>
          ))}
        </div>
      </section>

      {/* 4. Grondslagen */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">4</span>
          Wettelijke grondslagen
        </h2>
        <div className="space-y-2">
          {['Toestemming', 'Uitvoering van een overeenkomst', 'Wettelijke verplichting', 'Gerechtvaardigd belang'].map(item => (
            <label key={item} className={checkboxLabelClasses}>
              <input 
                type="checkbox" 
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                checked={formData.legalBasis.includes(item)}
                onChange={() => handleCheckboxGroup('legalBasis', item)}
              />
              <span className="text-slate-700">{item}</span>
            </label>
          ))}
        </div>
      </section>

      {/* 5. Bewaartermijnen */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">5</span>
          Bewaartermijnen
        </h2>
        <textarea 
          value={formData.retentionPeriods}
          onChange={(e) => setFormData({...formData, retentionPeriods: e.target.value})}
          className={`${inputClasses} h-24`}
          placeholder="Bijv.: Wij bewaren klantgegevens 7 jaar vanwege belastingwetgeving. Contactgegevens worden verwijderd na 1 jaar inactiviteit."
        ></textarea>
      </section>

      {/* 6. Derden */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">6</span>
          Delen met derden
        </h2>
        <div className="space-y-4">
          <label className={checkboxLabelClasses}>
            <input 
              type="checkbox" 
              checked={formData.thirdParties.shared}
              onChange={(e) => setFormData({...formData, thirdParties: {...formData.thirdParties, shared: e.target.checked}})}
            />
            <span className="font-medium">Ik deel gegevens met externe partijen</span>
          </label>
          {formData.thirdParties.shared && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-8 border-l-2 border-indigo-100">
              {['Hostingpartij', 'Boekhouder', 'Nieuwsbriefsoftware', 'Analytics providers', 'Betaalproviders', 'CRM-systeem', 'Bezorgdiensten'].map(item => (
                <label key={item} className={checkboxLabelClasses}>
                  <input 
                    type="checkbox" 
                    checked={formData.thirdParties.categories.includes(item)}
                    onChange={() => {
                      const current = formData.thirdParties.categories;
                      const updated = current.includes(item) ? current.filter(i => i !== item) : [...current, item];
                      setFormData({...formData, thirdParties: {...formData.thirdParties, categories: updated}});
                    }}
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Cookies */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">7</span>
          Cookies & Tracking
        </h2>
        <div className="space-y-2">
          <label className={checkboxLabelClasses}>
            <input type="checkbox" checked={formData.cookies.functional} readOnly className="opacity-50" />
            <span>Functionele cookies (Altijd noodzakelijk)</span>
          </label>
          <label className={checkboxLabelClasses}>
            <input type="checkbox" checked={formData.cookies.analytical} onChange={(e) => setFormData({...formData, cookies: {...formData.cookies, analytical: e.target.checked}})} />
            <span>Analytische cookies</span>
          </label>
          <label className={checkboxLabelClasses}>
            <input type="checkbox" checked={formData.cookies.marketing} onChange={(e) => setFormData({...formData, cookies: {...formData.cookies, marketing: e.target.checked}})} />
            <span>Marketing cookies</span>
          </label>
          <div className="pt-4 border-t border-slate-100 mt-2">
            <label className={checkboxLabelClasses}>
              <input type="checkbox" checked={formData.cookies.googleAnalytics} onChange={(e) => setFormData({...formData, cookies: {...formData.cookies, googleAnalytics: e.target.checked}})} />
              <span>Gebruik je Google Analytics?</span>
            </label>
            <label className={checkboxLabelClasses}>
              <input type="checkbox" checked={formData.cookies.marketingPixels} onChange={(e) => setFormData({...formData, cookies: {...formData.cookies, marketingPixels: e.target.checked}})} />
              <span>Gebruik je marketing pixels (bijv. Facebook)?</span>
            </label>
          </div>
        </div>
      </section>

      {/* 8. Beveiliging */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">8</span>
          Beveiligingsmaatregelen
        </h2>
        <textarea 
          value={formData.securityMeasures}
          onChange={(e) => setFormData({...formData, securityMeasures: e.target.value})}
          className={`${inputClasses} h-24`}
          placeholder="Bijv.: Wij maken gebruik van SSL-certificaten, firewalls en strikte toegangscontrole."
        ></textarea>
      </section>

      {/* 9-12. Overig */}
      <section className={sectionClasses}>
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">9-12</span>
          Afronding
        </h2>
        <div className="space-y-4">
          <label className={checkboxLabelClasses}>
            <input type="checkbox" checked={formData.rightsConfirmed} onChange={(e) => setFormData({...formData, rightsConfirmed: e.target.checked})} />
            <span className="text-sm">Ik bevestig dat betrokkenen recht hebben op inzage, correctie, verwijdering, dataportabiliteit en bezwaar.</span>
          </label>
          
          <div>
            <label className={labelClasses}>Is de website specifiek gericht op minderjarigen?</label>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-2">
                <input type="radio" name="minors" checked={formData.minorsTargeted} onChange={() => setFormData({...formData, minorsTargeted: true})} />
                <span>Ja</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name="minors" checked={!formData.minorsTargeted} onChange={() => setFormData({...formData, minorsTargeted: false})} />
                <span>Nee</span>
              </label>
            </div>
          </div>

          <div>
            <label className={labelClasses}>Hoe worden wijzigingen gecommuniceerd?</label>
            <input type="text" value={formData.changesCommunication} onChange={(e) => setFormData({...formData, changesCommunication: e.target.value})} className={inputClasses} />
          </div>
        </div>
      </section>

      <div className="sticky bottom-6 flex justify-center mt-12">
        <button 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center space-x-2 text-lg"
        >
          <span>Privacy Statement Genereren</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </form>
  );
};

export default Questionnaire;
