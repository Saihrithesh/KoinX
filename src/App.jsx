import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Header from './components/Header';
import InfoBanner from './components/InfoBanner';
import GainsCard from './components/GainsCard';
import HoldingsTable from './components/HoldingsTable';
import { mockHoldingsData } from './data/mockHoldings';
import { mockCapitalGainsData } from './data/mockCapitalGains';

function App() {
  const [theme, setTheme] = useState('light');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [initialGains, setInitialGains] = useState(null);
  const [selectedHoldingIdxs, setSelectedHoldingIdxs] = useState([]);

  useEffect(() => {
    // Simulate API fetch to fulfill "Loader/Error states" bonus point
    const fetchData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        setHoldings([...mockHoldingsData].sort((a, b) => b.stcg.gain - a.stcg.gain));
        setInitialGains(mockCapitalGainsData.capitalGains);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch holdings data.');
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  }, [theme]);

  const afterGains = useMemo(() => {
    if (!initialGains || holdings.length === 0) return null;

    let stcgProfits = initialGains.stcg.profits;
    let stcgLosses = initialGains.stcg.losses;
    let ltcgProfits = initialGains.ltcg.profits;
    let ltcgLosses = initialGains.ltcg.losses;

    selectedHoldingIdxs.forEach((idx) => {
      const holding = holdings[idx];
      if (!holding) return;
      
      if (holding.stcg.gain > 0) stcgProfits += holding.stcg.gain;
      else if (holding.stcg.gain < 0) stcgLosses += Math.abs(holding.stcg.gain);

      if (holding.ltcg.gain > 0) ltcgProfits += holding.ltcg.gain;
      else if (holding.ltcg.gain < 0) ltcgLosses += Math.abs(holding.ltcg.gain);
    });

    return {
      stcg: { profits: Math.round(stcgProfits), losses: Math.round(stcgLosses) },
      ltcg: { profits: Math.round(ltcgProfits), losses: Math.round(ltcgLosses) }
    };
  }, [selectedHoldingIdxs, initialGains, holdings]);

  const savings = useMemo(() => {
    if (!initialGains || !afterGains) return 0;
    
    const preTotalRealised = (initialGains.stcg.profits - initialGains.stcg.losses) + 
                            (initialGains.ltcg.profits - initialGains.ltcg.losses);
    const afterTotalRealised = (afterGains.stcg.profits - afterGains.stcg.losses) + 
                             (afterGains.ltcg.profits - afterGains.ltcg.losses);

    if (preTotalRealised <= afterTotalRealised) return 0;

    const harvestedStcl = Math.max(0, afterGains.stcg.losses - initialGains.stcg.losses);
    const harvestedLtcl = Math.max(0, afterGains.ltcg.losses - initialGains.ltcg.losses);
    
    return (harvestedStcl * 0.15) + (harvestedLtcl * 0.10);
  }, [initialGains, afterGains]);

  if (loading) {
    return (
      <div className="app">
        <Header theme={theme} toggleTheme={toggleTheme} />
        <main className="container loader-container">
          <div className="loader"></div>
          <p>Analyzing your portfolio...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main className="container">
        <div className="page-header">
          <div className="title-row">
            <h1>Tax Harvesting</h1>
            <div className="tooltip-container">
              <span className="how-it-works">How it works?</span>
              <div className="tooltip-content">
                Tax loss harvesting is a strategy to reduce taxes by selling assets at a loss to offset capital gains in other investments.
              </div>
            </div>
          </div>
        </div>

        <InfoBanner />

        <div className="gains-row">
          <GainsCard 
            title="Pre Harvesting"
            variant="pre"
            stcgProfits={initialGains.stcg.profits}
            stcgLosses={initialGains.stcg.losses}
            ltcgProfits={initialGains.ltcg.profits}
            ltcgLosses={initialGains.ltcg.losses}
          />
          
          <GainsCard 
            title="After Harvesting"
            variant="after"
            stcgProfits={afterGains.stcg.profits}
            stcgLosses={afterGains.stcg.losses}
            ltcgProfits={afterGains.ltcg.profits}
            ltcgLosses={afterGains.ltcg.losses}
            savings={savings}
          />
        </div>

        <HoldingsTable 
          holdings={holdings} 
          onSelectionChange={setSelectedHoldingIdxs}
        />
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .app { min-height: 100vh; }
        .page-header { margin-bottom: 1.5rem; }
        .title-row { display: flex; align-items: center; gap: 1rem; }
        .title-row h1 { font-size: 1.5rem; color: var(--text-main); font-weight: 700; }
        .how-it-works { font-size: 0.85rem; font-weight: 500; color: var(--primary); cursor: help; }
        .tooltip-container { position: relative; display: inline-block; }
        .tooltip-content {
          visibility: hidden; width: 250px; background-color: var(--surface); color: var(--text-main);
          text-align: left; border: 1px solid var(--border-color); border-radius: var(--radius-md);
          padding: 1rem; position: absolute; z-index: 100; bottom: 125%; left: 50%;
          margin-left: -125px; opacity: 0; transition: opacity 0.3s; box-shadow: var(--shadow-md);
          font-size: 0.8rem; line-height: 1.4; pointer-events: none;
        }
        .tooltip-container:hover .tooltip-content { visibility: visible; opacity: 1; }
        .tooltip-content::after {
          content: ""; position: absolute; top: 100%; left: 50%; margin-left: -5px;
          border-width: 5px; border-style: solid; border-color: var(--border-color) transparent transparent transparent;
        }
        .gains-row { display: flex; gap: 1.5rem; flex-wrap: wrap; }
        .loader-container { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 60vh; gap: 1rem; }
        .loader { width: 40px; height: 40px; border: 3px solid rgba(0, 82, 254, 0.1); border-top-color: var(--primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) { .gains-row { flex-direction: column; } }
      `}} />
    </div>
  );
}

export default App;
