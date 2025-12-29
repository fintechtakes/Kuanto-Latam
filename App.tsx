
import React, { useState, useEffect, useCallback } from 'react';
import { ComparisonSearch, Quote, Locale } from './types';
import { TRANSLATIONS, COUNTRIES, PROVIDERS } from './constants';
import { fetchRealTimeQuotes } from './services/geminiService';
import { Layout } from './components/Layout';
import { SearchBox } from './components/SearchBox';
import { QuoteCard } from './components/QuoteCard';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'results' | 'redirect'>('home');
  const [locale, setLocale] = useState<Locale>('en');
  const [search, setSearch] = useState<ComparisonSearch | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  const t = TRANSLATIONS[locale];

  const handleSearch = useCallback(async (params: ComparisonSearch) => {
    setSearch(params);
    setLoading(true);
    setView('results');
    
    const results = await fetchRealTimeQuotes(params.origin, params.destination, params.amount);
    
    const sorted = results.sort((a, b) => {
      const diff = b.recipientAmount - a.recipientAmount;
      if (Math.abs(diff) > 0.01) {
         return diff;
      }
      const speeds = { 'instant': 0, 'same-day': 1, '1-3 days': 2, '3-5 days': 3 };
      return (speeds[a.speedCategory] || 0) - (speeds[b.speedCategory] || 0);
    });

    setQuotes(sorted);
    setLoading(false);
  }, []);

  const handleSend = (quote: Quote) => {
    window.scrollTo(0, 0);
    setSelectedQuote(quote);
    setView('redirect');
  };

  const renderHome = () => (
    <div className="relative bg-white">
      {/* Hero Section */}
      <div className="bg-white pt-20 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-[1.1]">
            {locale === 'en' ? 'Smart, secure money transfers' : 'Transferencias inteligentes y seguras'}
          </h1>
          <p className="text-xl sm:text-2xl text-slate-500 max-w-2xl mx-auto font-medium mb-12">
            {t.heroSubtitle}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-24">
        {/* Search Engine Overlay */}
        <div className="relative -mt-4 mb-32">
          <SearchBox onSearch={handleSearch} locale={locale} />
        </div>

        {/* Feature Categories Grid */}
        <div className="mb-32">
          <h2 className="text-3xl font-black text-slate-900 mb-12 text-center">
            {locale === 'en' ? 'Flexible comparison for your transfers' : 'Comparación flexible para tus envíos'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                title: locale === 'en' ? 'Compare Bank Deposits' : 'Compara Depósitos Bancarios', 
                desc: locale === 'en' ? 'Find the best rates for direct bank transfers across all providers.' : 'Encuentra las mejores tasas para transferencias bancarias directas.',
                icon: '🏦'
              },
              { 
                title: locale === 'en' ? 'Mobile Wallet Options' : 'Opciones de Billetera Móvil', 
                desc: locale === 'en' ? 'We track the fastest routes to mobile apps and digital wallets in Latin America.' : 'Rastreamos las rutas más rápidas a apps y billeteras en Latinoamérica.',
                icon: '📱'
              },
              { 
                title: locale === 'en' ? 'Cash Pickup Intelligence' : 'Inteligencia de Retiro en Efectivo', 
                desc: locale === 'en' ? 'Compare thousands of pickup locations for the best local cash value.' : 'Compara miles de puntos de retiro para obtener el mejor valor en efectivo.',
                icon: '💵'
              }
            ].map((item, i) => (
              <div key={i} className="group bg-slate-50 rounded-3xl p-8 hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200 cursor-default">
                <div className="text-4xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 mb-6 leading-relaxed">{item.desc}</p>
                <div className="flex items-center text-blue-600 font-bold gap-2 group-hover:gap-3 transition-all">
                  {locale === 'en' ? 'Learn more' : 'Saber más'}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Value Section 1: Transparency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-8 tracking-tight">
              {locale === 'en' ? 'Up-front fees and rates' : 'Comisiones y tasas transparentes'}
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              {locale === 'en' 
                ? 'When sending money to friends and family, every cent counts. We show you the exact total and the amount they\'ll receive before you hit send. No hidden spreads, just pure data.'
                : 'Al enviar dinero a amigos y familiares, cada centavo cuenta. Te mostramos el total exacto y el monto que recibirán antes de enviar. Sin cargos ocultos, solo datos puros.'}
            </p>
            <button className="px-8 py-3 border-2 border-slate-900 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all">
              {locale === 'en' ? 'See our method' : 'Ver nuestro método'}
            </button>
          </div>
          <div className="order-1 md:order-2 bg-slate-100 rounded-[3rem] aspect-square flex items-center justify-center p-12 overflow-hidden">
             <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-sm rotate-3">
                <div className="flex justify-between mb-6">
                  <span className="font-bold text-slate-400">Wise</span>
                  <span className="font-bold text-green-600">Best Rate</span>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                  <div className="h-8 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                </div>
             </div>
          </div>
        </div>

        {/* Value Section 2: Confidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="bg-blue-600 rounded-[3rem] aspect-square flex items-center justify-center p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 flex items-center justify-center">
               <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/></svg>
            </div>
            <div className="relative z-10 text-center text-white">
               <p className="text-5xl font-black mb-2">100%</p>
               <p className="font-bold uppercase tracking-widest text-blue-200">{locale === 'en' ? 'Accuracy' : 'Precisión'}</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-8 tracking-tight">
              {locale === 'en' ? 'Compare with confidence' : 'Compara con confianza'}
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              {locale === 'en' 
                ? 'Our price-intelligence engine is unbiased and neutral. We don\'t prioritize providers based on anything but the value they provide to YOU. Security, speed, and cost are the only metrics that matter.'
                : 'Nuestro motor de inteligencia de precios es imparcial y neutral. No priorizamos a los proveedores por nada que no sea el valor que TE brindan. Seguridad, velocidad y costo son las únicas métricas que importan.'}
            </p>
            <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              {locale === 'en' ? 'Compare Now' : 'Comparar Ahora'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResults = () => {
    const destinationCountry = COUNTRIES.find(c => c.code === search?.destination);
    
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-12">
          <SearchBox onSearch={handleSearch} initialValues={search!} locale={locale} />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-6"></div>
            <p className="text-slate-500 font-medium">{t.wait}</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-slate-900">
                {quotes.length} Options Found
              </h2>
              <div className="text-sm text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full">
                Ranked by Recipient Amount
              </div>
            </div>

            {quotes.length > 0 ? (
              quotes.map((quote, idx) => (
                <QuoteCard 
                  key={quote.providerId} 
                  quote={quote} 
                  locale={locale} 
                  isBestValue={idx === 0}
                  onSend={handleSend}
                  currency={destinationCountry?.currency || ''}
                />
              ))
            ) : (
              <div className="py-20 text-center text-slate-400">
                No rates available for this corridor at the moment.
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderRedirect = () => {
    const provider = PROVIDERS.find(p => p.id === selectedQuote?.providerId);
    const dest = COUNTRIES.find(c => c.code === search?.destination);
    
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="bg-white rounded-[3rem] shadow-2xl p-8 sm:p-16 border border-slate-100">
          <div className="inline-flex p-4 rounded-full bg-blue-50 text-blue-600 mb-8 animate-pulse">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">
            {locale === 'en' ? 'Redirecting to ' : 'Redirigiendo a '}{provider?.name}
          </h2>
          <p className="text-lg text-slate-500 mb-10">
            {locale === 'en' 
              ? 'You are moving to a third-party platform to complete your transfer securely.' 
              : 'Estás pasando a una plataforma de terceros para completar tu transferencia de forma segura.'}
          </p>
          
          <div className="flex flex-col items-center gap-6 py-8 px-10 bg-slate-50 rounded-3xl border border-slate-200 mb-10">
             <div className="flex items-center gap-6">
               <div className="text-2xl font-black text-blue-600 tracking-tighter">KUANTO</div>
               <div className="h-8 w-px bg-slate-300"></div>
               <img src={provider?.logo} className="h-10 object-contain" alt={provider?.name} />
             </div>
             <div className="text-lg font-bold text-slate-800">
               {locale === 'en' ? `Sending ${search?.amount} USD to ${dest?.name}` : `Enviando ${search?.amount} USD a ${dest?.name}`}
             </div>
          </div>

          <div className="flex flex-col gap-6">
            <a 
              href={provider?.affiliateUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-6 bg-blue-600 text-white font-bold rounded-2xl text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95 text-center flex items-center justify-center gap-3"
            >
              {locale === 'en' ? 'Continue to ' : 'Continuar a '}{provider?.name}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
            <button 
              onClick={() => setView('results')}
              className="w-full py-4 text-slate-400 font-bold hover:text-slate-900 transition-colors"
            >
              {locale === 'en' ? 'Go back to results' : 'Volver a resultados'}
            </button>
          </div>
          
          <div className="mt-16 pt-8 border-t border-slate-100">
            <p className="text-xs text-slate-400 leading-relaxed uppercase font-bold tracking-widest">
              {t.disclaimer}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Layout locale={locale} setLocale={setLocale} onHomeClick={() => setView('home')}>
      {view === 'home' && renderHome()}
      {view === 'results' && renderResults()}
      {view === 'redirect' && renderRedirect()}
    </Layout>
  );
};

export default App;
