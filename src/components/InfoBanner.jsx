import React, { useState } from 'react';
import { Info, ChevronDown } from 'lucide-react';

const InfoBanner = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="info-banner">
      <div className="info-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="info-title">
          <Info size={16} color="#0052FE" />
          <span>Important Notes & Disclaimers</span>
        </div>
        <ChevronDown size={18} className={`chevron ${isOpen ? 'open' : ''}`} />
      </div>
      {isOpen && (
        <div className="info-content">
          <ul>
            <li>Tax loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.</li>
            <li>Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.</li>
            <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
            <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
            <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
          </ul>
        </div>
      )}
      <style dangerouslySetInnerHTML={{ __html: `
        .info-banner {
          background: rgba(0, 82, 254, 0.05);
          border: 1px solid rgba(0, 82, 254, 0.2);
          border-radius: var(--radius-md);
          padding: 0.5rem 0.75rem;
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
          font-size: 0.8rem;
        }
        [data-theme='dark'] .info-banner {
          background: rgba(0, 82, 254, 0.1);
          border-color: rgba(255, 255, 255, 0.1);
        }
        .info-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
        }
        .info-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          color: var(--text-main);
        }
        .info-content {
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
        }
        [data-theme='dark'] .info-content {
          border-top-color: rgba(255, 255, 255, 0.05);
        }
        .info-content ul {
          padding-left: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .info-content li {
          line-height: 1.4;
        }
        .chevron {
          transition: transform 0.3s;
          color: var(--text-muted);
        }
        .chevron.open {
          transform: rotate(180deg);
        }
      `}} />
    </div>
  );
};

export default InfoBanner;
