import React, { useState, useEffect, useMemo } from 'react';
import { Check, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';

const HoldingsTable = ({ holdings, onSelectionChange }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'stcg', direction: 'desc' });
  
  const sortedHoldings = useMemo(() => {
    let sortableItems = [...holdings];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        let aVal, bVal;
        if (sortConfig.key === 'stcg') {
          aVal = a.stcg.gain;
          bVal = b.stcg.gain;
        } else {
          aVal = a[sortConfig.key];
          bVal = b[sortConfig.key];
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [holdings, sortConfig]);

  const displayHoldings = isExpanded ? sortedHoldings : sortedHoldings.slice(0, 4);

  const requestSort = (key) => {
    let direction = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  const toggleAll = () => {
    if (selectedIds.length === holdings.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(holdings.map((_, i) => i));
    }
  };

  const toggleOne = (actualIdx) => {
    if (selectedIds.includes(actualIdx)) {
      setSelectedIds(selectedIds.filter(id => id !== actualIdx));
    } else {
      setSelectedIds([...selectedIds, actualIdx]);
    }
  };

  useEffect(() => {
    onSelectionChange(selectedIds);
  }, [selectedIds, onSelectionChange]);

  const formatCurrency = (val, subVal) => {
    const isNegative = val < 0;
    const isPositive = val > 0;
    const absVal = Math.abs(val);
    const formatted = `$${absVal.toLocaleString(undefined, { 
      minimumFractionDigits: 0, 
      maximumFractionDigits: 2 
    })}`;

    return (
      <div className="currency-stack">
        <span className={isNegative ? 'text-danger' : (isPositive ? 'text-success' : '')}>
          {isNegative ? `-${formatted}` : (isPositive ? `+${formatted}` : formatted)}
        </span>
        {subVal && <span className="sub">{subVal}</span>}
      </div>
    );
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={12} className="sort-icon muted" />;
    return sortConfig.direction === 'asc' ? <ChevronUp size={12} className="sort-icon active" /> : <ChevronDown size={12} className="sort-icon active" />;
  };

  return (
    <div className="holdings-container">
      <div className="table-card">
        <h3 className="section-title">Holdings</h3>
        <div className="table-wrapper">
          <table className="holdings-table">
            <thead>
              <tr>
                <th className="checkbox-col">
                  <div className={`checkbox ${selectedIds.length === holdings.length ? 'checked' : ''}`} onClick={toggleAll}>
                    {selectedIds.length === holdings.length && <Check size={14} />}
                  </div>
                </th>
                <th>Asset</th>
                <th className="text-right">Holdings <br/><span className="sub-header">Current Market Rate</span></th>
                <th className="text-right">Total Current Value</th>
                <th className="text-right sortable" onClick={() => requestSort('stcg')}>
                  <div className="header-content justify-right">
                    <span>Short-term</span>
                    {getSortIcon('stcg')}
                  </div>
                </th>
                <th className="text-right">Long-Term</th>
                <th className="text-right">Amount to Sell</th>
              </tr>
            </thead>
            <tbody>
              {displayHoldings.length > 0 ? (
                displayHoldings.map((h) => {
                  const actualIdx = holdings.indexOf(h);
                  const isSelected = selectedIds.includes(actualIdx);
                  const totalValue = h.totalHolding * h.currentPrice;
                  return (
                    <tr key={actualIdx} className={isSelected ? 'selected-row' : ''}>
                      <td className="checkbox-col">
                        <div className={`checkbox ${isSelected ? 'checked' : ''}`} onClick={() => toggleOne(actualIdx)}>
                          {isSelected && <Check size={14} />}
                        </div>
                      </td>
                      <td>
                        <div className="asset-cell">
                          <img src={h.logo} alt={h.coin} className="coin-logo" />
                          <div className="asset-info">
                            <div className="coin-name">{h.coinName}</div>
                            <div className="coin-symbol">{h.coin}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-right">
                         <div className="holding-cell">
                            <div className="main-val">{h.totalHolding.toLocaleString(undefined, { maximumFractionDigits: 6 })} {h.coin}</div>
                            <div className="sub">${h.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/{h.coin}</div>
                         </div>
                      </td>
                      <td className="text-right">
                         <div className="main-val">$ {totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                      </td>
                      <td className="text-right">
                         {formatCurrency(h.stcg.gain, `${h.stcg.balance.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${h.coin}`)}
                      </td>
                      <td className="text-right">
                         {formatCurrency(h.ltcg.gain, `${h.ltcg.balance.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${h.coin}`)}
                      </td>
                      <td className="text-right">
                         <div className="main-val">{isSelected ? `${h.totalHolding.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${h.coin}` : '-'}</div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="no-data-cell">
                    <div className="no-data-content">
                      <p>No holdings found. All your assets are safe and accounted for.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="view-all">
          {holdings.length > 4 && (
            <button className="btn-link" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? 'View less' : 'View all'}
            </button>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .holdings-container { margin-top: 2.5rem; }
        .table-card {
          background: var(--surface);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-color);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        .section-title {
          padding: 1.5rem;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .table-wrapper { overflow-x: auto; }
        .holdings-table { width: 100%; border-collapse: collapse; }
        .holdings-table th {
          text-align: left;
          padding: 1rem 1.25rem;
          font-weight: 600;
          color: var(--text-secondary);
          border-bottom: 2px solid var(--border-color);
          font-size: 0.85rem;
          background: rgba(0,0,0,0.02);
        }
        .sub-header { font-size: 0.7rem; font-weight: 400; color: var(--text-muted); }
        .holdings-table td {
          padding: 1rem 1.25rem;
          border-bottom: 1px solid var(--border-color);
          vertical-align: middle;
        }
        .main-val { font-weight: 600; font-size: 0.9rem; color: var(--text-main); }
        .sub { font-size: 0.75rem; color: var(--text-muted); }
        .currency-stack { display: flex; flex-direction: column; align-items: flex-end; }
        .currency-stack span:first-child { font-weight: 600; font-size: 0.9rem; }
        .text-right { text-align: right; }
        .checkbox-col { width: 48px; }
        .checkbox {
          width: 18px;
          height: 18px;
          border: 1.5px solid var(--border-color);
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--surface);
        }
        .checkbox.checked { background: var(--primary); border-color: var(--primary); color: white; }
        .asset-cell { display: flex; align-items: center; gap: 0.75rem; }
        .coin-logo { width: 20px; height: 20px; border-radius: 50%; }
        .coin-name { font-weight: 600; font-size: 0.9rem; }
        .coin-symbol { font-size: 0.75rem; color: var(--text-muted); }
        .sortable { cursor: pointer; user-select: none; }
        .header-content { display: flex; align-items: center; gap: 0.4rem; }
        .justify-right { justify-content: flex-end; }
        .text-success { color: #00B929; }
        .text-danger { color: #FF4D4D; }
        .selected-row { background: rgba(0, 82, 254, 0.05); }
        .view-all { 
          padding: 1rem; 
          display: flex;
          justify-content: center;
          border-top: 1px solid var(--border-color);
        }
        .btn-link { background: none; border: none; color: var(--primary); font-weight: 600; cursor: pointer; font-size: 0.9rem; }
        .no-data-cell { padding: 3rem !important; text-align: center; }
        .no-data-content p { color: var(--text-muted); font-size: 0.95rem; }
      `}} />
    </div>
  );
};

export default HoldingsTable;
