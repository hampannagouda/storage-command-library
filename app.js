// DOM Elements
const cheatsheetRows = document.getElementById("cheatsheet-rows");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const btnClearSearch = document.getElementById("btn-clear-search");
const btnResetFilters = document.getElementById("btn-reset-filters");
const categoryBadge = document.getElementById("category-badge");
const toastContainer = document.getElementById("toast-container");

// Category Nav Buttons
const categoryButtons = {
  all: document.getElementById("btn-cat-all"),
  Linux: document.getElementById("btn-cat-linux"),
  SAN: document.getElementById("btn-cat-san"),
  NAS: document.getElementById("btn-cat-nas"),
  VMware: document.getElementById("btn-cat-vmware"),
  PowerShell: document.getElementById("btn-cat-powershell")
};

// Count Elements
const counts = {
  all: document.getElementById("count-all"),
  Linux: document.getElementById("count-linux"),
  SAN: document.getElementById("count-san"),
  NAS: document.getElementById("count-nas"),
  VMware: document.getElementById("count-vmware"),
  PowerShell: document.getElementById("count-powershell")
};

// Glow color mapping for dynamic backgrounds
const GLOW_COLORS = {
  all: "rgba(75, 107, 245, 0.08)",
  Linux: "rgba(56, 189, 248, 0.08)",
  SAN: "rgba(192, 132, 252, 0.08)",
  NAS: "rgba(52, 211, 153, 0.08)",
  VMware: "rgba(251, 146, 60, 0.08)",
  PowerShell: "rgba(96, 165, 250, 0.08)"
};

// State
let activeCategory = "all";
let searchQuery = "";

// Initialize App
function init() {
  renderApp();
  setupEventListeners();
}

// Render entire UI state
function renderApp() {
  updateCounts();
  renderCheatsheet();
  updateBackgroundGlow();
}

// Update sidebar counts based on full INITIAL_COMMANDS database
function updateCounts() {
  const tempCounts = {
    all: INITIAL_COMMANDS.length,
    Linux: 0,
    SAN: 0,
    NAS: 0,
    VMware: 0,
    PowerShell: 0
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

  // 1. Filter by category
  let filtered = INITIAL_COMMANDS;
  if (activeCategory !== "all") {
    filtered = INITIAL_COMMANDS.filter(cmd => cmd.category === activeCategory);
  }

  // 2. Filter by search query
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

  // 3. Sort alphabetically by command name
  filtered.sort((a, b) => a.name.localeCompare(b.name));

  // 4. Handle Empty State
  if (filtered.length === 0) {
    document.querySelector(".cheatsheet-container").style.display = "none";
    emptyState.style.display = "flex";
  } else {
    document.querySelector(".cheatsheet-container").style.display = "block";
    emptyState.style.display = "none";

    filtered.forEach(cmd => {
      const rowWrapper = createCheatsheetRow(cmd);
      cheatsheetRows.appendChild(rowWrapper);
    });
  }

  // Update top title badge text and styles
  categoryBadge.textContent = activeCategory === "all" ? "All" : activeCategory;
  categoryBadge.className = "badge"; // Reset classes
  if (activeCategory !== "all") {
    categoryBadge.classList.add(activeCategory.toLowerCase());
  }
}

// Update the dynamic radial glow background color
function updateBackgroundGlow() {
  const newGlow = GLOW_COLORS[activeCategory] || GLOW_COLORS.all;
  document.documentElement.style.setProperty("--glow-color", newGlow);
}

// Create Cheatsheet Row DOM element
function createCheatsheetRow(cmd) {
  const wrapper = document.createElement("div");
  wrapper.className = "cheatsheet-row-wrapper";
  wrapper.setAttribute("data-cat", cmd.category);
  
  const badgeClass = cmd.category.toLowerCase();
  
  // Format output text block
  let outputHTML = `<div class="output-terminal">[Command runs silently on success]</div>`;
  if (cmd.expectedOutput && cmd.expectedOutput.trim() !== "") {
    outputHTML = `<pre class="output-terminal"><code>${escapeHTML(cmd.expectedOutput)}</code></pre>`;
  }

  wrapper.innerHTML = `
    <div class="cheatsheet-row" data-cat="${cmd.category}">
      
      <!-- Column 1: Command & Syntax -->
      <div class="col-command">
        <div class="syntax-code-wrapper">
          <code>${escapeHTML(cmd.syntax)}</code>
          <button class="btn-row-copy" data-copy-text="${escapeHTML(cmd.syntax)}" title="Copy syntax command">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- Column 2: Category Badge -->
      <div class="col-category">
        <span class="category-tag ${badgeClass}">${escapeHTML(cmd.category)}</span>
      </div>
      
      <!-- Column 3: Purpose & Description -->
      <div class="col-purpose">
        <h3 class="cmd-title-name">${escapeHTML(cmd.name)}</h3>
        <p class="cmd-purpose-text">${escapeHTML(cmd.description)}</p>
      </div>
      
      <!-- Column 4: Expansion Button -->
      <div class="col-action">
        <button class="btn-expand" aria-label="Expand details" aria-expanded="false">
          <svg class="chevron-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>

    </div>

    <!-- Expansion Details Panel -->
    <div class="cheatsheet-details-panel" aria-hidden="true">
      <div class="details-content">
        
        <div class="details-block">
          <span class="details-block-title">Working Example</span>
          <div class="example-code-wrapper">
            <code>${escapeHTML(cmd.example)}</code>
            <button class="btn-row-copy" data-copy-text="${escapeHTML(cmd.example)}" title="Copy example command">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
          </div>
        </div>

        <div class="details-block">
          <span class="details-block-title">Expected Output</span>
          ${outputHTML}
        </div>

      </div>
    </div>
  `;

  // Attach interactive toggle events
  const mainRow = wrapper.querySelector(".cheatsheet-row");
  const expandBtn = wrapper.querySelector(".btn-expand");
  const detailsPanel = wrapper.querySelector(".cheatsheet-details-panel");

  const toggleExpand = (e) => {
    // Avoid expanding if user clicks on copy button
    if (e.target.closest(".btn-row-copy")) {
      return;
    }

    const isExpanded = wrapper.classList.toggle("expanded");
    expandBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
    detailsPanel.setAttribute("aria-hidden", isExpanded ? "false" : "true");
  };

  mainRow.addEventListener("click", toggleExpand);

  // Attach copy listeners
  wrapper.querySelectorAll(".btn-row-copy").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Avoid triggering row expansion
      const textToCopy = btn.getAttribute("data-copy-text");
      copyToClipboard(textToCopy, btn);
    });
  });

  return wrapper;
}

// Utility: Escape HTML
function escapeHTML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Copy to Clipboard Utility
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
    
    // Choose dynamic color based on theme
    const row = buttonElement.closest(".cheatsheet-row") || buttonElement.closest(".cheatsheet-row-wrapper");
    const category = row ? row.getAttribute("data-cat") : "Linux";
    
    // Success tick animation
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

// Toast Feedback System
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

  // Remove toast after animation completes (3s total)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Setup Event Listeners
function setupEventListeners() {
  // Category Navigation Button Clicks
  Object.keys(categoryButtons).forEach(key => {
    const btn = categoryButtons[key];
    if (btn) {
      btn.addEventListener("click", () => {
        // Toggle Active class in sidebar nav
        Object.values(categoryButtons).forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        activeCategory = key;
        renderApp();
      });
    }
  });

  // Search Input change
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    
    // Toggle clean search button
    if (searchQuery.length > 0) {
      btnClearSearch.style.display = "flex";
    } else {
      btnClearSearch.style.display = "none";
    }
    
    renderApp();
  });

  // Clear Search button click
  btnClearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    btnClearSearch.style.display = "none";
    renderApp();
    searchInput.focus();
  });

  // Reset Filters click (from empty state display)
  btnResetFilters.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    btnClearSearch.style.display = "none";
    
    // Reset category buttons
    Object.values(categoryButtons).forEach(b => b.classList.remove("active"));
    categoryButtons.all.classList.add("active");
    activeCategory = "all";
    
    renderApp();
  });
}

// Kick off initialization
document.addEventListener("DOMContentLoaded", init);
