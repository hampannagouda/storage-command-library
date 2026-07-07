// DOM Elements
const cheatsheetRows = document.getElementById("cheatsheet-rows");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const btnClearSearch = document.getElementById("btn-clear-search");
const btnResetFilters = document.getElementById("btn-reset-filters");
const categoryBadge = document.getElementById("category-badge");
const toastContainer = document.getElementById("toast-container");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const searchSuggestions = document.getElementById("search-suggestions");
const troubleshootingBanner = document.getElementById("troubleshooting-banner");

// Category Nav Buttons
const categoryButtons = {
  all: document.getElementById("btn-cat-all"),
  Linux: document.getElementById("btn-cat-linux"),
  SAN: document.getElementById("btn-cat-san"),
  NAS: document.getElementById("btn-cat-nas"),
  VMware: document.getElementById("btn-cat-vmware"),
  PowerShell: document.getElementById("btn-cat-powershell"),
  Cloud: document.getElementById("btn-cat-cloud"),
  Containers: document.getElementById("btn-cat-containers")
};

// Count Elements
const counts = {
  all: document.getElementById("count-all"),
  Linux: document.getElementById("count-linux"),
  SAN: document.getElementById("count-san"),
  NAS: document.getElementById("count-nas"),
  VMware: document.getElementById("count-vmware"),
  PowerShell: document.getElementById("count-powershell"),
  Cloud: document.getElementById("count-cloud"),
  Containers: document.getElementById("count-containers")
};

// Glow color mapping for dynamic backgrounds
const GLOW_COLORS = {
  all: "rgba(99, 102, 241, 0.08)",
  Linux: "rgba(56, 189, 248, 0.15)",
  SAN: "rgba(192, 132, 252, 0.15)",
  NAS: "rgba(52, 211, 153, 0.15)",
  VMware: "rgba(251, 146, 60, 0.15)",
  PowerShell: "rgba(96, 165, 250, 0.15)",
  Cloud: "rgba(250, 204, 21, 0.15)",
  Containers: "rgba(244, 63, 94, 0.15)"
};

// State variables
let activeCategory = "all";
let searchQuery = "";
let activeTheme = "dark";
let activeTroubleshootingIssue = null;
let activeSimulationTimeout = null;

// Initialize App
function init() {
  initTheme();
  renderApp();
  setupEventListeners();
}

// Initialize Theme
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  activeTheme = savedTheme;
  updateThemeUI();
}

// Update Theme UI display
function updateThemeUI() {
  const sunIcon = themeToggleBtn.querySelector(".sun-icon");
  const moonIcon = themeToggleBtn.querySelector(".moon-icon");
  
  if (activeTheme === "light") {
    document.documentElement.classList.add("theme-light");
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
  } else {
    document.documentElement.classList.remove("theme-light");
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
  }
}

// Toggle Theme function
function toggleTheme() {
  activeTheme = activeTheme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", activeTheme);
  updateThemeUI();
}

// Render entire UI state
function renderApp() {
  updateCounts();
  renderCheatsheet();
  updateBackgroundGlow();
}

// Update sidebar counts based on full database
function updateCounts() {
  const tempCounts = {
    all: INITIAL_COMMANDS.length,
    Linux: 0,
    SAN: 0,
    NAS: 0,
    VMware: 0,
    PowerShell: 0,
    Cloud: 0,
    Containers: 0
  };

  INITIAL_COMMANDS.forEach(cmd => {
    if (cmd.category && tempCounts[cmd.category] !== undefined) {
      tempCounts[cmd.category]++;
    }
  });

  // Render counts inside bubbles
  Object.keys(counts).forEach(key => {
    if (counts[key]) {
      counts[key].textContent = tempCounts[key];
    }
  });
}

// Render filtered cheatsheet rows
function renderCheatsheet() {
  cheatsheetRows.innerHTML = "";

  // 1. Filter commands
  let filtered = INITIAL_COMMANDS;
  
  if (activeTroubleshootingIssue) {
    // Show only commands belonging to selected troubleshooting steps
    const stepCmdIds = activeTroubleshootingIssue.steps.map(step => step.cmdId);
    filtered = INITIAL_COMMANDS.filter(cmd => stepCmdIds.includes(cmd.id));
    
    // Sort in sequence matching the troubleshooting steps
    filtered.sort((a, b) => {
      return stepCmdIds.indexOf(a.id) - stepCmdIds.indexOf(b.id);
    });
  } else {
    // Normal Category Filtering
    if (activeCategory !== "all") {
      filtered = INITIAL_COMMANDS.filter(cmd => cmd.category === activeCategory);
    }

    // Normal Search Query Filtering
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(cmd => {
        return (
          cmd.name.toLowerCase().includes(q) ||
          cmd.description.toLowerCase().includes(q) ||
          cmd.syntax.toLowerCase().includes(q) ||
          cmd.example.toLowerCase().includes(q) ||
          cmd.category.toLowerCase().includes(q)
        );
      });
    }

    // Sort alphabetically by command name
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Handle Empty State
  if (filtered.length === 0) {
    document.querySelector(".cheatsheet-container").style.display = "none";
    emptyState.style.display = "flex";
  } else {
    document.querySelector(".cheatsheet-container").style.display = "block";
    emptyState.style.display = "none";

    filtered.forEach(cmd => {
      const row = createCheatsheetRow(cmd);
      cheatsheetRows.appendChild(row);
    });
  }

  // Update top title badge text and styles
  if (activeTroubleshootingIssue) {
    categoryBadge.textContent = "Diagnostic Guide";
    categoryBadge.className = "badge";
    categoryBadge.style.borderColor = "var(--border-focus)";
    categoryBadge.style.color = "var(--border-focus)";
    categoryBadge.style.background = "rgba(99, 102, 241, 0.15)";
  } else {
    categoryBadge.textContent = activeCategory === "all" ? "All" : activeCategory;
    categoryBadge.className = "badge"; // Reset classes
    categoryBadge.style.borderColor = "";
    categoryBadge.style.color = "";
    categoryBadge.style.background = "";
    if (activeCategory !== "all") {
      categoryBadge.classList.add(activeCategory.toLowerCase());
    }
  }
}

// Update the dynamic radial glow background color
function updateBackgroundGlow() {
  const newGlow = GLOW_COLORS[activeCategory] || GLOW_COLORS.all;
  document.documentElement.style.setProperty("--glow-color", newGlow);
}

// Create Cheatsheet Row DOM element with Accordion Structure
function createCheatsheetRow(cmd) {
  const row = document.createElement("div");
  row.className = "cheatsheet-row";
  row.setAttribute("data-cat", cmd.category);
  row.setAttribute("data-cmd-id", cmd.id);
  
  const badgeClass = cmd.category.toLowerCase();
  
  row.innerHTML = `
    <!-- Main Column Row Contents -->
    <div class="row-main">
      <!-- Column 1: Command & Syntax -->
      <div class="col-command">
        <span class="cmd-title-name">${escapeHTML(cmd.name)}</span>
        <div class="syntax-code-wrapper">
          <code>${escapeHTML(cmd.syntax)}</code>
          <button class="btn-row-copy" data-copy-text="${escapeHTML(cmd.syntax)}" title="Copy syntax to clipboard">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- Column 2: Purpose -->
      <div class="col-purpose">
        ${escapeHTML(cmd.description)}
      </div>
      
      <!-- Column 3: Working Example -->
      <div class="col-example">
        <div class="example-code-wrapper">
          <code>${escapeHTML(cmd.example)}</code>
          <button class="btn-row-copy" data-copy-text="${escapeHTML(cmd.example)}" title="Copy example to clipboard">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- Column 4: Category Badge -->
      <div class="col-category">
        <span class="category-tag ${badgeClass}">${escapeHTML(cmd.category)}</span>
      </div>
    </div>
    
    <!-- Expanded Accordion Detail Drawer -->
    <div class="row-details">
      <div class="details-inner">
        <div class="details-info">
          <h4>Command Breakdown & Guide</h4>
          <p>${escapeHTML(cmd.description)}</p>
          <p style="margin-top: 0.5rem;"><strong>Syntax Parameters:</strong></p>
          <code style="display: block; padding: 0.5rem; background: var(--bg-input); border-radius: 6px; font-size: 0.8rem; margin: 0.25rem 0;">${escapeHTML(cmd.syntax)}</code>
          <p style="margin-top: 0.5rem;"><strong>Operational Command:</strong></p>
          <code style="display: block; padding: 0.5rem; background: var(--bg-input); border-radius: 6px; font-size: 0.8rem; margin: 0.25rem 0; color: var(--color-linux);">${escapeHTML(cmd.example)}</code>
          ${cmd.expectedOutput ? `<p style="margin-top: 0.75rem; font-size: 0.8rem; color: var(--text-dark);">💡 Click "Run Simulation" in the terminal window to see sample terminal output.</p>` : `<p style="margin-top: 0.75rem; font-size: 0.8rem; color: var(--text-dark);">💡 This command runs silently on successful execution, or configures system state directly without returning stdout streams.</p>`}
        </div>
        
        <div class="terminal-simulator">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span class="terminal-dot red"></span>
              <span class="terminal-dot yellow"></span>
              <span class="terminal-dot green"></span>
            </div>
            <span class="terminal-title">bash -- storage-terminal-simulator</span>
            ${cmd.expectedOutput ? `
            <button class="terminal-btn-run" title="Run command simulation">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 2px;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Run Simulation
            </button>` : ''}
          </div>
          <div class="terminal-body">
            <span class="terminal-prompt">$</span><span class="terminal-cmd-text">${escapeHTML(cmd.example)}</span><span class="terminal-cursor"></span>
            <div class="terminal-output-container"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach copy listeners
  row.querySelectorAll(".btn-row-copy").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Avoid accordion expand trigger
      const textToCopy = btn.getAttribute("data-copy-text");
      copyToClipboard(textToCopy, btn);
    });
  });

  // Attach accordion expansion toggle
  row.querySelector(".row-main").addEventListener("click", () => {
    const isExpanded = row.classList.contains("expanded");
    
    // Collapse any open details rows
    document.querySelectorAll(".cheatsheet-row").forEach(r => {
      r.classList.remove("expanded");
    });
    
    // Reset simulation status if any was running
    if (activeSimulationTimeout) {
      clearTimeout(activeSimulationTimeout);
      activeSimulationTimeout = null;
    }
    
    if (!isExpanded) {
      row.classList.add("expanded");
    }
  });

  // Attach terminal simulator button action
  const runBtn = row.querySelector(".terminal-btn-run");
  if (runBtn) {
    runBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      runTerminalSimulation(row, cmd);
    });
  }

  return row;
}

// Run simulated typewriter CLI commands inside the terminal window
function runTerminalSimulation(rowEl, cmd) {
  const outputContainer = rowEl.querySelector(".terminal-output-container");
  const runBtn = rowEl.querySelector(".terminal-btn-run");
  const cmdTextEl = rowEl.querySelector(".terminal-cmd-text");
  
  if (!outputContainer) return;
  
  if (activeSimulationTimeout) {
    clearTimeout(activeSimulationTimeout);
  }
  
  // Disable execution button temporarily
  if (runBtn) runBtn.disabled = true;
  
  outputContainer.innerHTML = "";
  
  const outputLines = cmd.expectedOutput.split("\n");
  const originalCmdText = cmd.example;
  cmdTextEl.textContent = "";
  
  let charIdx = 0;
  
  // Type command simulation
  const typeCommand = () => {
    if (charIdx < originalCmdText.length) {
      cmdTextEl.textContent += originalCmdText.charAt(charIdx);
      charIdx++;
      activeSimulationTimeout = setTimeout(typeCommand, 30);
    } else {
      // Print execution output streams
      let lineIdx = 0;
      const printNextLine = () => {
        if (lineIdx < outputLines.length) {
          const lineText = outputLines[lineIdx];
          const lineEl = document.createElement("span");
          lineEl.className = "terminal-output-text";
          lineEl.textContent = lineText;
          outputContainer.appendChild(lineEl);
          
          const terminalBody = rowEl.querySelector(".terminal-body");
          if (terminalBody) {
            terminalBody.scrollTop = terminalBody.scrollHeight;
          }
          
          lineIdx++;
          activeSimulationTimeout = setTimeout(printNextLine, 120);
        } else {
          if (runBtn) runBtn.disabled = false;
        }
      };
      
      activeSimulationTimeout = setTimeout(printNextLine, 250);
    }
  };
  
  typeCommand();
}

// Find matched troubleshooting guides from input text queries
function getTroubleshootingSuggestions(query) {
  if (!query || query.trim() === "") return [];
  const q = query.toLowerCase().trim();
  return TROUBLESHOOTING_ISSUES.filter(item => {
    return (
      item.issue.toLowerCase().includes(q) ||
      item.symptoms.some(symptom => symptom.toLowerCase().includes(q))
    );
  });
}

// Show all autocomplete troubleshooting scenarios (discovery panel)
function showAllSuggestions() {
  searchSuggestions.innerHTML = `
    <div class="suggestions-header">Common Storage Troubleshooting Issues</div>
  `;
  
  TROUBLESHOOTING_ISSUES.forEach(issue => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    item.innerHTML = `
      <div class="suggestion-title">${escapeHTML(issue.issue)}</div>
      <div class="suggestion-desc">Sequence: ${issue.steps.length} operational steps</div>
    `;
    item.addEventListener("click", () => {
      selectTroubleshootingIssue(issue);
      searchSuggestions.style.display = "none";
    });
    searchSuggestions.appendChild(item);
  });
  
  searchSuggestions.style.display = "block";
}

// Render dynamic user search suggestions dropdown
function renderSearchSuggestions() {
  const query = searchInput.value;
  const matches = getTroubleshootingSuggestions(query);
  
  if (matches.length === 0) {
    searchSuggestions.style.display = "none";
    return;
  }
  
  searchSuggestions.innerHTML = `
    <div class="suggestions-header">Suggested Storage Issues</div>
  `;
  
  matches.forEach(match => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    item.innerHTML = `
      <div class="suggestion-title">${escapeHTML(match.issue)}</div>
      <div class="suggestion-desc">Sequence: ${match.steps.length} operational steps</div>
    `;
    item.addEventListener("click", () => {
      selectTroubleshootingIssue(match);
      searchSuggestions.style.display = "none";
    });
    searchSuggestions.appendChild(item);
  });
  
  searchSuggestions.style.display = "block";
}

// Select a troubleshooting scenario and show banner
function selectTroubleshootingIssue(issue) {
  activeTroubleshootingIssue = issue;
  searchInput.value = issue.issue;
  
  renderTroubleshootingBanner();
  renderCheatsheet();
}

// Render Troubleshooting Step-by-Step Diagnostic Banner
function renderTroubleshootingBanner() {
  if (!activeTroubleshootingIssue) {
    troubleshootingBanner.style.display = "none";
    return;
  }
  
  const issue = activeTroubleshootingIssue;
  let stepsHTML = "";
  
  issue.steps.forEach(step => {
    const cmd = INITIAL_COMMANDS.find(c => c.id === step.cmdId);
    const cmdName = cmd ? cmd.name : "Command";
    stepsHTML += `
      <div class="banner-step" data-cmd-id="${step.cmdId}">
        <div class="step-number">${step.step}</div>
        <div class="step-info">
          <div class="step-desc">${escapeHTML(step.desc)}</div>
          <button class="step-cmd-btn" data-cmd-id="${step.cmdId}">
            ➔ Examine & run: <code>${escapeHTML(cmdName)}</code>
          </button>
        </div>
      </div>
    `;
  });
  
  troubleshootingBanner.innerHTML = `
    <div class="banner-header">
      <div class="banner-title-wrapper">
        <span class="banner-badge">Operational Diagnostic Guide</span>
        <h2 class="banner-title">${escapeHTML(issue.issue)}</h2>
      </div>
      <button class="banner-close-btn" id="btn-close-banner" aria-label="Close troubleshooting guide">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    </div>
    <div class="banner-steps">
      ${stepsHTML}
    </div>
  `;
  
  troubleshootingBanner.style.display = "block";
  
  // Attach step click actions to auto scroll and expand details row in main list
  troubleshootingBanner.querySelectorAll(".banner-step").forEach(el => {
    el.addEventListener("click", () => {
      const cmdId = el.getAttribute("data-cmd-id");
      highlightAndExpandCommand(cmdId);
    });
  });
  
  // Attach banner close handler
  document.getElementById("btn-close-banner").addEventListener("click", (e) => {
    e.stopPropagation();
    closeTroubleshootingBanner();
  });
}

// Highlight, scroll, and expand command row
function highlightAndExpandCommand(cmdId) {
  const rowEl = document.querySelector(`.cheatsheet-row[data-cmd-id="${cmdId}"]`);
  if (rowEl) {
    rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
    
    // Collapse any open details
    document.querySelectorAll(".cheatsheet-row").forEach(row => {
      row.classList.remove("expanded");
    });
    
    // Expand target row
    rowEl.classList.add("expanded");
    
    // Trigger typewriter terminal execution simulation
    const cmd = INITIAL_COMMANDS.find(c => c.id === cmdId);
    if (cmd && cmd.expectedOutput) {
      setTimeout(() => {
        runTerminalSimulation(rowEl, cmd);
      }, 600);
    }
  }
}

// Close the Troubleshooting Banner
function closeTroubleshootingBanner() {
  activeTroubleshootingIssue = null;
  searchInput.value = "";
  searchQuery = "";
  btnClearSearch.style.display = "none";
  troubleshootingBanner.style.display = "none";
  renderCheatsheet();
}

// Utility: Escape HTML text streams
function escapeHTML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Copy to Clipboard utility wrapper
function copyToClipboard(text, buttonElement) {
  const fallbackCopy = (txt) => {
    const textarea = document.createElement("textarea");
    textarea.value = txt;
    textarea.style.position = "fixed";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showSuccessFeedback();
    } catch (err) {
      showToast("Failed to copy command", "error");
    }
    document.body.removeChild(textarea);
  };

  const showSuccessFeedback = () => {
    buttonElement.classList.add("copied");
    const originalHTML = buttonElement.innerHTML;
    
    buttonElement.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    `;
    showToast("Command copied!");

    setTimeout(() => {
      buttonElement.classList.remove("copied");
      buttonElement.innerHTML = originalHTML;
    }, 1200);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(showSuccessFeedback)
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

// Toast Feedback Notifications
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const icon = type === "success" 
    ? `<svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
    : `<svg class="toast-icon" style="color: var(--danger);" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

  toast.innerHTML = `
    ${icon}
    <span>${escapeHTML(message)}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Setup Application Action Listeners
function setupEventListeners() {
  // Theme toggle button action
  themeToggleBtn.addEventListener("click", toggleTheme);

  // Category selection click listeners
  Object.keys(categoryButtons).forEach(key => {
    const btn = categoryButtons[key];
    if (btn) {
      btn.addEventListener("click", () => {
        Object.values(categoryButtons).forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        activeCategory = key;
        
        // Clear active troubleshooting guide when shifting categories
        if (activeTroubleshootingIssue) {
          activeTroubleshootingIssue = null;
          troubleshootingBanner.style.display = "none";
          searchInput.value = "";
          searchQuery = "";
          btnClearSearch.style.display = "none";
        }
        
        renderApp();
      });
    }
  });

  // Search input typing handler
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    
    // Clear active diagnostic guide if user manually adjusts text query
    if (activeTroubleshootingIssue && searchQuery !== activeTroubleshootingIssue.issue) {
      activeTroubleshootingIssue = null;
      troubleshootingBanner.style.display = "none";
    }
    
    if (searchQuery.length > 0) {
      btnClearSearch.style.display = "flex";
      renderSearchSuggestions();
    } else {
      btnClearSearch.style.display = "none";
      showAllSuggestions();
    }
    
    renderApp();
  });

  // Search input focus handler (renders autocomplete helper panel)
  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim() === "") {
      showAllSuggestions();
    } else {
      renderSearchSuggestions();
    }
  });

  // Close auto-suggestions dropdown when user clicks away
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
      searchSuggestions.style.display = "none";
    }
  });

  // Clear search query button click
  btnClearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    btnClearSearch.style.display = "none";
    
    if (activeTroubleshootingIssue) {
      activeTroubleshootingIssue = null;
      troubleshootingBanner.style.display = "none";
    }
    
    renderApp();
    searchInput.focus();
  });

  // Reset filter click actions (empty states helper)
  btnResetFilters.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    btnClearSearch.style.display = "none";
    
    if (activeTroubleshootingIssue) {
      activeTroubleshootingIssue = null;
      troubleshootingBanner.style.display = "none";
    }
    
    Object.values(categoryButtons).forEach(b => b.classList.remove("active"));
    categoryButtons.all.classList.add("active");
    activeCategory = "all";
    
    renderApp();
  });
}

// Kick off initialization sequence
document.addEventListener("DOMContentLoaded", init);
