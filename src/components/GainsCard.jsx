import React from 'react';

const GainsCard = ({
  title,
  variant = 'light',
  stcgProfits,
  stcgLosses,
  ltcgProfits,
  ltcgLosses,
  savings = 0
}) => {
  const netStcg = stcgProfits - stcgLosses;
  const netLtcg = ltcgProfits - ltcgLosses;
  const totalGains = netStcg + netLtcg;

  const formatValue = (val) => {
    const isNegative = val < 0;
    const absVal = Math.abs(val);
    const formatted = `$ ${absVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    
    return (
      <span className={isNegative ? 'text-danger' : ''}>
        {isNegative ? `- ${formatted}` : formatted}
      </span>
    );
  };

  const isAfter = variant === 'after';

  return (
    <div className={`gains-card ${variant}`}>
      <h3 className="card-title">{title}</h3>
      <div className="card-grid">
        <div className="card-labels">
          <div className="label-spacer"></div>
          <div className="label">Short-term</div>
          <div className="label">Long-term</div>
        </div>
        
        <div className="card-row">
          <span className="row-label">Profits</span>
          <span className="value">{formatValue(stcgProfits)}</span>
          <span className="value">{formatValue(ltcgProfits)}</span>
        </div>
        
        <div className="card-row">
          <span className="row-label">Losses</span>
          <span className="value">{formatValue(-stcgLosses)}</span>
          <span className="value">{formatValue(-ltcgLosses)}</span>
        </div>
        
        <div className="card-row spacer-top">
          <span className="row-label font-bold">Net Capital Gains</span>
          <span className="value font-bold">{formatValue(netStcg)}</span>
          <span className="value font-bold">{formatValue(netLtcg)}</span>
        </div>
      </div>
      
      <div className="footer-stats">
        <div className="realized-main">
          <span className="main-label">{isAfter ? "Effective Capital Gains:" : "Realised Capital Gains:"}</span>
          <span className="main-value">{formatValue(totalGains, true)}</span>
        </div>
        
        {isAfter && savings > 0 && (
          <div className="savings-msg">
            <span role="img" aria-label="party"> 🎉 </span>
            You are going to save upto $ {Math.round(savings).toLocaleString()}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .gains-card {
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          background: var(--surface);
          border: 1px solid var(--border-color);
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          min-width: 320px;
        }
        .gains-card.pre { background: var(--surface); }
        .gains-card.after { background: #1C7BFF; color: white; border: none; }
        .card-title { font-size: 1.2rem; font-weight: 700; margin-bottom: 0.5rem; }
        .card-grid { display: flex; flex-direction: column; gap: 1rem; }
        .card-labels { display: grid; grid-template-columns: 2fr 1fr 1fr; font-size: 0.8rem; font-weight: 500; color: var(--text-muted); text-align: right; }
        .after .card-labels { color: rgba(255, 255, 255, 0.8); }
        .card-row { display: grid; grid-template-columns: 2fr 1fr 1fr; font-size: 0.95rem; text-align: right; align-items: center; }
        .row-label { text-align: left; color: var(--text-secondary); }
        .after .row-label { color: rgba(255, 255, 255, 0.9); }
        .font-bold { font-weight: 700; }
        .spacer-top { margin-top: 0.5rem; padding-top: 0.75rem; border-top: 1px solid rgba(0, 0, 0, 0.05); }
        .after .spacer-top { border-top-color: rgba(255, 255, 255, 0.1); }
        .footer-stats { margin-top: auto; display: flex; flex-direction: column; gap: 1rem; }
        .realized-main { display: flex; justify-content: space-between; align-items: center; }
        .main-label { font-size: 1.1rem; font-weight: 600; }
        .main-value { font-size: 1.8rem; font-weight: 700; }
        .savings-msg { 
          background: rgba(255, 255, 255, 0.15); 
          padding: 0.75rem; 
          border-radius: 8px; 
          font-weight: 600; 
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .text-danger { color: #FF4D4D; }
        .after .text-danger { color: white; } /* Matches image where negative total is white on blue? Actually image shows -$2,353 in white. */
      `}} />
    </div>
  );
};

export default GainsCard;
