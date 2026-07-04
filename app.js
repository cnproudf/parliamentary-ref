// Application State
const state = {
  activeTab: 'matrix',
  searchMotionsQuery: '',
  activeCategory: 'all',
  searchSituationsQuery: '',
  selectedSituationId: null,
  expandedMotionName: null
};

// DOM Elements
const elements = {
  // Navigation & Theme
  html: document.documentElement,
  themeToggle: document.getElementById('theme-toggle'),
  tabMatrix: document.getElementById('tab-matrix'),
  tabSituations: document.getElementById('tab-situations'),
  panelMatrix: document.getElementById('panel-matrix'),
  panelSituations: document.getElementById('panel-situations'),
  
  // Motions Matrix
  searchMotions: document.getElementById('search-motions'),
  clearMotionsSearch: document.getElementById('clear-motions-search'),
  categoryFilters: document.getElementById('category-filters'),
  motionsTableBody: document.getElementById('motions-table-body'),
  motionsNoResults: document.getElementById('motions-no-results'),
  precedenceBanner: document.getElementById('precedence-banner'),
  
  // Situation Finder
  searchSituations: document.getElementById('search-situations'),
  clearSituationsSearch: document.getElementById('clear-situations-search'),
  situationsListContainer: document.getElementById('situations-list-container'),
  situationDetailPane: document.getElementById('situation-detail-pane'),
  situationsNoResults: document.getElementById('situations-no-results')
};

// Initialize Application
function init() {
  setupTheme();
  setupEventListeners();
  renderMotionsTable();
  renderSituationsList();
  renderSituationDetail(null); // Load placeholder
}

// -------------------------------------------------------------
// Theme Management
// -------------------------------------------------------------
function setupTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    elements.html.setAttribute('data-theme', savedTheme);
  } else {
    elements.html.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
  }
}

function toggleTheme() {
  const currentTheme = elements.html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  elements.html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// -------------------------------------------------------------
// Tab Switching
// -------------------------------------------------------------
function switchTab(tabId) {
  state.activeTab = tabId;
  
  if (tabId === 'matrix') {
    elements.tabMatrix.classList.add('active');
    elements.tabMatrix.setAttribute('aria-selected', 'true');
    elements.tabSituations.classList.remove('active');
    elements.tabSituations.setAttribute('aria-selected', 'false');
    
    elements.panelMatrix.classList.add('active');
    elements.panelSituations.classList.remove('active');
  } else {
    elements.tabSituations.classList.add('active');
    elements.tabSituations.setAttribute('aria-selected', 'true');
    elements.tabMatrix.classList.remove('active');
    elements.tabMatrix.setAttribute('aria-selected', 'false');
    
    elements.panelSituations.classList.add('active');
    elements.panelMatrix.classList.remove('active');
    
    // Auto-select first situation on larger screens if none selected
    if (!state.selectedSituationId && window.innerWidth >= 992 && SCENARIOS_DATA.length > 0) {
      selectSituation(SCENARIOS_DATA[0].id);
    }
  }
}

// -------------------------------------------------------------
// Motions Matrix Logic
// -------------------------------------------------------------
function renderMotionsTable() {
  const query = state.searchMotionsQuery.toLowerCase().trim();
  const category = state.activeCategory;
  
  // Filter motions based on search text and category pill selection
  let filtered = MOTIONS_DATA.filter(motion => {
    // Category match
    if (category !== 'all' && motion.category !== category) {
      return false;
    }
    
    // Search query match
    if (query) {
      return motion.name.toLowerCase().includes(query) ||
             motion.goal.toLowerCase().includes(query) ||
             motion.youSay.toLowerCase().includes(query) ||
             motion.category.toLowerCase().includes(query) ||
             (motion.note && motion.note.toLowerCase().includes(query));
    }
    
    return true;
  });

  // Sort Motions logic:
  // 1. Sort by category order of precedence:
  //    Privileged (precedence 12 to 9) -> Subsidiary (precedence 8 to 2) -> Main (1)
  //    Incidental and Bring Again have null precedence and go to the bottom.
  filtered.sort((a, b) => {
    // If both have precedence, sort descending (highest precedence first)
    if (a.precedence !== null && b.precedence !== null) {
      return b.precedence - a.precedence;
    }
    // Precedence items go before null precedence items
    if (a.precedence !== null) return -1;
    if (b.precedence !== null) return 1;
    
    // For null precedence items, group by category, then sort alphabetically by name
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.name.localeCompare(b.name);
  });

  // Render Table
  elements.motionsTableBody.innerHTML = '';
  
  if (filtered.length === 0) {
    elements.motionsNoResults.style.display = 'block';
    document.getElementById('motions-table-element').style.display = 'none';
    return;
  }
  
  elements.motionsNoResults.style.display = 'none';
  document.getElementById('motions-table-element').style.display = 'table';
  
  filtered.forEach(motion => {
    // Primary Row
    const isExpanded = state.expandedMotionName === motion.name;
    const row = document.createElement('tr');
    row.className = `motion-row ${isExpanded ? 'expanded-state' : ''}`;
    row.id = `motion-row-${motion.name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')}`;
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    
    // Formatting values
    const precedenceText = motion.precedence !== null ? `<span class="precedence-num">${motion.precedence}</span>` : '<span class="precedence-none">&mdash;</span>';
    
    row.innerHTML = `
      <td class="col-precedence">${precedenceText}</td>
      <td class="col-motion">
        <span class="motion-name-text">${motion.name}</span><br>
        <span class="category-badge badge-${motion.category.replace(' ', '-')}">${motion.category}</span>
      </td>
      <td class="col-say"><code>${escapeHTML(motion.youSay)}</code></td>
      <td class="col-interrupt">${formatYesNoVaries(motion.interrupt)}</td>
      <td class="col-second">${formatYesNoVaries(motion.second)}</td>
      <td class="col-debate">${formatYesNoVaries(motion.debate)}</td>
      <td class="col-amend">${formatYesNoVaries(motion.amend)}</td>
      <td class="col-vote"><span class="vote-value">${motion.vote}</span></td>
    `;
    
    // Collapsible Detail Row
    const detailRow = document.createElement('tr');
    detailRow.className = `detail-row ${isExpanded ? 'visible' : ''}`;
    
    detailRow.innerHTML = `
      <td colspan="8">
        <div class="detail-cell-content">
          <div class="detail-grid">
            <div class="detail-notes-panel">
              <h4>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                  <path d="M12 16v-4"/>
                  <path d="M12 8h.01"/>
                </svg>
                Procedural Notes
              </h4>
              <p>${motion.note || 'No specific procedural footnotes. Follow standard parliamentary rules for this class of motion.'}</p>
            </div>
            <div class="detail-meta-panel">
              <div class="meta-badge">
                <span class="meta-label">Rules Citation</span>
                <span class="meta-value">${motion.section}</span>
              </div>
              <div class="meta-badge">
                <span class="meta-label">Purpose / Goal</span>
                <span class="meta-value" style="font-size:0.85rem; font-weight:500;">${motion.goal}</span>
              </div>
            </div>
          </div>
        </div>
      </td>
    `;
    
    // Events for Row Expansion
    const toggleRow = () => {
      if (state.expandedMotionName === motion.name) {
        state.expandedMotionName = null;
        row.classList.remove('expanded-state');
        row.setAttribute('aria-expanded', 'false');
        detailRow.classList.remove('visible');
      } else {
        // Collapse currently expanded row if any
        if (state.expandedMotionName) {
          const prevExpandedSummary = document.querySelector('.motion-row.expanded-state');
          const prevExpandedDetail = document.querySelector('.detail-row.visible');
          if (prevExpandedSummary) {
            prevExpandedSummary.classList.remove('expanded-state');
            prevExpandedSummary.setAttribute('aria-expanded', 'false');
          }
          if (prevExpandedDetail) prevExpandedDetail.classList.remove('visible');
        }
        
        state.expandedMotionName = motion.name;
        row.classList.add('expanded-state');
        row.setAttribute('aria-expanded', 'true');
        detailRow.classList.add('visible');
      }
    };
    
    row.addEventListener('click', toggleRow);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleRow();
      }
    });
    
    elements.motionsTableBody.appendChild(row);
    elements.motionsTableBody.appendChild(detailRow);
  });
}

// -------------------------------------------------------------
// Situation Finder Logic
// -------------------------------------------------------------
function renderSituationsList() {
  const query = state.searchSituationsQuery.toLowerCase().trim();
  
  // Filter scenarios based on search input
  const filtered = SCENARIOS_DATA.filter(scenario => {
    if (query) {
      return scenario.title.toLowerCase().includes(query) ||
             scenario.situation.toLowerCase().includes(query) ||
             scenario.action.toLowerCase().includes(query) ||
             scenario.explanation.toLowerCase().includes(query) ||
             scenario.motionName.toLowerCase().includes(query);
    }
    return true;
  });

  // Render list
  elements.situationsListContainer.innerHTML = '';
  
  if (filtered.length === 0) {
    elements.situationsNoResults.style.display = 'block';
    return;
  }
  
  elements.situationsNoResults.style.display = 'none';
  
  filtered.forEach(scenario => {
    const isActive = state.selectedSituationId === scenario.id;
    const btn = document.createElement('button');
    btn.className = `situation-item ${isActive ? 'active' : ''}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.id = `scenario-btn-${scenario.id}`;
    
    btn.innerHTML = `
      <span class="situation-title">${scenario.title}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    `;
    
    btn.addEventListener('click', () => {
      selectSituation(scenario.id);
    });
    
    elements.situationsListContainer.appendChild(btn);
  });
}

function selectSituation(id) {
  state.selectedSituationId = id;
  
  // Update active state in sidebar list
  const items = elements.situationsListContainer.querySelectorAll('.situation-item');
  items.forEach(item => {
    const itemId = item.id.replace('scenario-btn-', '');
    if (itemId === id) {
      item.classList.add('active');
      item.setAttribute('aria-selected', 'true');
    } else {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    }
  });
  
  const scenario = SCENARIOS_DATA.find(s => s.id === id);
  renderSituationDetail(scenario);
}

function renderSituationDetail(scenario) {
  if (!scenario) {
    elements.situationDetailPane.innerHTML = `
      <div class="detail-placeholder">
        <div class="placeholder-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M9 15h6" />
            <path d="M9 11h6" />
            <path d="M9 19h6" />
          </svg>
        </div>
        <h3>Select a Situation</h3>
        <p>Choose a scenario from the list on the left to see the correct parliamentary procedure, required votes, and exact wording to use.</p>
      </div>
    `;
    return;
  }
  
  // Find full motion rules to display badges
  const motionRules = MOTIONS_DATA.find(m => m.name === scenario.motionName) || {};
  
  elements.situationDetailPane.innerHTML = `
    <div class="active-detail-content">
      <div class="detail-header">
        <span class="detail-header-tag">Situation Guidance</span>
        <h2 class="detail-header-title">${scenario.title}</h2>
      </div>
      
      <div>
        <h3 class="detail-section-label">Your Current Scenario</h3>
        <div style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
          "${scenario.situation}"
        </div>
      </div>
      
      <div>
        <h3 class="detail-section-label">Recommended Action</h3>
        <div style="font-size: 1.1rem; font-weight: 700; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-color);">
            <path d="m14 13-8.3 8.3c-.8.8-2 .8-2.8 0a2 2 0 0 1 0-2.8L11.2 10" />
            <path d="m16 19 4-4" />
            <path d="m11 14 3-3" />
            <path d="M19.5 6.5 17 4" />
            <path d="m8.5 17.5 2.5-2.5" />
            <path d="m21 12-5-5 1.5-1.5a3 3 0 0 1 4.2 0l1 1a3 3 0 0 1 0 4.2L21 12Z" />
          </svg>
          ${scenario.action}
        </div>
      </div>
      
      <div>
        <h3 class="detail-section-label">Exact Phrasing to Use</h3>
        <div class="say-quote-card">
          <svg class="quote-background-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v4c0 1.25.75 2 2 2h4c0 4-2.5 6-4 7.5L3 21zM14 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v4c0 1.25.75 2 2 2h4c0 4-2.5 6-4 7.5L14 21z"/>
          </svg>
          <div class="say-phrase">"${escapeHTML(scenario.youSay)}"</div>
        </div>
      </div>
      
      <div>
        <h3 class="detail-section-label">Procedural Requirements</h3>
        <div class="detail-rules-grid">
          <div class="rule-badge-box">
            <span class="rule-badge-label">Interrupt?</span>
            <span class="rule-badge-icon cell-${getClassForRequirement(motionRules.interrupt)}">${motionRules.interrupt || 'No'}</span>
          </div>
          <div class="rule-badge-box">
            <span class="rule-badge-label">Second?</span>
            <span class="rule-badge-icon cell-${getClassForRequirement(motionRules.second)}">${motionRules.second || 'Yes'}</span>
          </div>
          <div class="rule-badge-box">
            <span class="rule-badge-label">Debatable?</span>
            <span class="rule-badge-icon cell-${getClassForRequirement(motionRules.debate)}">${motionRules.debate || 'Yes'}</span>
          </div>
          <div class="rule-badge-box">
            <span class="rule-badge-label">Amendable?</span>
            <span class="rule-badge-icon cell-${getClassForRequirement(motionRules.amend)}">${motionRules.amend || 'Yes'}</span>
          </div>
          <div class="rule-badge-box">
            <span class="rule-badge-label">Vote Required</span>
            <span class="rule-badge-icon cell-varies" style="font-size: 0.725rem; min-width: auto; padding: 0.15rem 0.35rem;">${motionRules.vote || 'Majority'}</span>
          </div>
        </div>
      </div>
      
      <div class="detail-desc-box">
        <p>${scenario.explanation}</p>
      </div>
      
      <div class="detail-action-buttons">
        <button id="view-in-matrix-btn" class="action-btn-primary" data-motion="${scenario.motionName}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18" />
            <path d="M9 21V9" />
          </svg>
          Locate in Motions Matrix
        </button>
      </div>
    </div>
  `;
  
  // Setup button event to jump back to matrix
  const jumpBtn = document.getElementById('view-in-matrix-btn');
  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      const motionName = jumpBtn.getAttribute('data-motion');
      jumpToMotionInMatrix(motionName);
    });
  }
}

function jumpToMotionInMatrix(motionName) {
  // 1. Reset matrix filters
  state.activeCategory = 'all';
  const pills = elements.categoryFilters.querySelectorAll('.filter-pill');
  pills.forEach(pill => {
    if (pill.getAttribute('data-category') === 'all') {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });
  
  state.searchMotionsQuery = '';
  elements.searchMotions.value = '';
  elements.clearMotionsSearch.style.display = 'none';
  
  // 2. Expand selected motion and render
  state.expandedMotionName = motionName;
  renderMotionsTable();
  
  // 3. Switch tab
  switchTab('matrix');
  
  // 4. Scroll to target row smoothly
  setTimeout(() => {
    const formattedId = `motion-row-${motionName.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')}`;
    const rowEl = document.getElementById(formattedId);
    if (rowEl) {
      rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add temporary flash effect for high-end look
      rowEl.style.outline = '2px solid var(--accent-color)';
      rowEl.style.outlineOffset = '-2px';
      setTimeout(() => {
        rowEl.style.transition = 'outline 0.8s ease';
        rowEl.style.outline = '2px solid transparent';
      }, 1500);
    }
  }, 100);
}

// -------------------------------------------------------------
// Helper Functions
// -------------------------------------------------------------
function formatYesNoVaries(val) {
  if (!val) return `<span class="cell-no">No</span>`;
  const lowerVal = val.toLowerCase();
  if (lowerVal.startsWith('yes')) {
    return `<span class="cell-yes">${val}</span>`;
  } else if (lowerVal === 'no') {
    return `<span class="cell-no">No</span>`;
  } else {
    return `<span class="cell-varies">${val}</span>`;
  }
}

function getClassForRequirement(val) {
  if (!val) return 'no';
  const lowerVal = val.toLowerCase();
  if (lowerVal.startsWith('yes')) return 'yes';
  if (lowerVal === 'no') return 'no';
  return 'varies';
}

function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// -------------------------------------------------------------
// Event Listeners Setup
// -------------------------------------------------------------
function setupEventListeners() {
  // Theme Toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Navigation Tabs
  elements.tabMatrix.addEventListener('click', () => switchTab('matrix'));
  elements.tabSituations.addEventListener('click', () => switchTab('situations'));
  
  // Motions Search Input
  elements.searchMotions.addEventListener('input', (e) => {
    state.searchMotionsQuery = e.target.value;
    elements.clearMotionsSearch.style.display = e.target.value ? 'block' : 'none';
    renderMotionsTable();
  });
  
  // Clear Motions Search Button
  elements.clearMotionsSearch.addEventListener('click', () => {
    elements.searchMotions.value = '';
    state.searchMotionsQuery = '';
    elements.clearMotionsSearch.style.display = 'none';
    renderMotionsTable();
    elements.searchMotions.focus();
  });
  
  // Motions Category Pills Filters
  elements.categoryFilters.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    
    // Update active pill styling
    const pills = elements.categoryFilters.querySelectorAll('.filter-pill');
    pills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    
    state.activeCategory = pill.getAttribute('data-category');
    renderMotionsTable();
  });
  
  // Precedence Alert Banner Close
  const closeBannerBtn = elements.precedenceBanner.querySelector('.info-banner-close');
  if (closeBannerBtn) {
    closeBannerBtn.addEventListener('click', () => {
      elements.precedenceBanner.style.display = 'none';
    });
  }
  
  // Situations Search Input
  elements.searchSituations.addEventListener('input', (e) => {
    state.searchSituationsQuery = e.target.value;
    elements.clearSituationsSearch.style.display = e.target.value ? 'block' : 'none';
    renderSituationsList();
  });
  
  // Clear Situations Search Button
  elements.clearSituationsSearch.addEventListener('click', () => {
    elements.searchSituations.value = '';
    state.searchSituationsQuery = '';
    elements.clearSituationsSearch.style.display = 'none';
    renderSituationsList();
    elements.searchSituations.focus();
  });
  
  // Handle layout adjustments on resize (ensure placeholder/first element is consistent)
  window.addEventListener('resize', () => {
    if (state.activeTab === 'situations' && !state.selectedSituationId && window.innerWidth >= 992) {
      if (SCENARIOS_DATA.length > 0) {
        selectSituation(SCENARIOS_DATA[0].id);
      }
    }
  });
}

// Start the App
document.addEventListener('DOMContentLoaded', init);
