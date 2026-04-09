import React, { useState } from 'react';
import checklistData from '../data/checklists_data.json';
import './checklists.css';

const Checklists = () => {
  const [activeTabId, setActiveTabId] = useState(checklistData[0].id);
  
  // Guardamos un estado global de completitud por ID del ítem
  const [checkedItems, setCheckedItems] = useState({});

  const toggleItem = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const resetCategory = (categoryId) => {
    const category = checklistData.find(c => c.id === categoryId);
    if (!category) return;
    
    const newCheckedState = { ...checkedItems };
    category.items.forEach(item => {
      newCheckedState[item.id] = false;
    });
    setCheckedItems(newCheckedState);
  };

  const getCategoryProgress = (category) => {
    const total = category.items.length;
    const completed = category.items.filter(item => checkedItems[item.id]).length;
    return { total, completed, ratio: total === 0 ? 0 : completed / total };
  };

  const activeCategory = checklistData.find(cat => cat.id === activeTabId);

  return (
    <div className="checklists-container">
      <header className="checklists-header">
        <h2 style={{color: 'var(--color-normal)'}}>Normal Checklists</h2>
        <p>AW109E Power Interactive Flow</p>
      </header>

      <div className="checklists-layout">
        
        {/* Phase Navigation Tabs */}
        <div className="checklists-sidebar glass">
          {checklistData.map(cat => {
            const { total, completed, ratio } = getCategoryProgress(cat);
            const isFullyComplete = ratio === 1;

            return (
              <button 
                key={cat.id} 
                className={`checklists-tab ${activeTabId === cat.id ? 'active' : ''} ${isFullyComplete ? 'complete' : ''}`}
                onClick={() => setActiveTabId(cat.id)}
              >
                <div className="tab-title">{cat.title}</div>
                <div className="tab-progress">
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${ratio * 100}%` }}></div>
                  </div>
                  <span className="progress-text">{completed}/{total}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Interactive Viewer */}
        <div className="checklists-content glass">
          {activeCategory && (
            <div className="checklist-category">
              <div className="category-header">
                <h3>{activeCategory.title}</h3>
                <button className="reset-btn glass" onClick={() => resetCategory(activeCategory.id)}>
                  Reset Section
                </button>
              </div>

              <div className="checklist-items">
                {activeCategory.items.map((item, idx) => {
                  const isChecked = checkedItems[item.id];
                  return (
                    <div 
                      key={item.id} 
                      className={`checklist-item ${isChecked ? 'checked' : ''}`}
                      onClick={() => toggleItem(item.id)}
                    >
                      <div className="checkbox">
                        {isChecked && <span className="checkmark">✔</span>}
                      </div>
                      <div className="item-content">
                        <span className="challenge">{item.challenge}</span>
                        <span className="dots"></span>
                        <span className="response">{item.response}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Checklists;
