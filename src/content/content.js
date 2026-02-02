// SVG Icons
const ICONS = {
    search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>'
};

// State
let currentSelection = "";
let tooltip = null;

// Initialize
function init() {
    createTooltip();
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);
}

function createTooltip() {
    tooltip = document.createElement('div');
    tooltip.id = 'smart-search-tooltip';
    tooltip.innerHTML = `
        <button class="sst-btn" id="sst-search" title="Search Google">${ICONS.search}</button>
        <div class="sst-separator"></div>
        <button class="sst-btn" id="sst-copy" title="Copy Text">${ICONS.copy}</button>
        <div class="sst-separator"></div>
        <button class="sst-btn" id="sst-save" title="Save Note">${ICONS.save}</button>
    `;
    document.body.appendChild(tooltip);

    // Event Listeners for buttons
    document.getElementById('sst-search').addEventListener('click', handleSearch);
    document.getElementById('sst-copy').addEventListener('click', handleCopy);
    document.getElementById('sst-save').addEventListener('click', handleSave);
}

function handleMouseUp(e) {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (text.length > 0) {
        currentSelection = text;
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        
        // Calculate position (centered above selection)
        const tooltipHeight = 40; // Approx height
        const tooltipWidth = 120; // Approx width
        
        let top = rect.top + window.scrollY - tooltipHeight - 10;
        let left = rect.left + window.scrollX + (rect.width / 2) - (tooltipWidth / 2);

        // Ensure it doesn't go off screen
        if (top < 0) top = rect.bottom + window.scrollY + 10; // Show below if no space above
        if (left < 0) left = 10;
        
        tooltip.style.top = `${top}px`;
        tooltip.style.left = `${left}px`;
        tooltip.classList.add('visible');
    } else {
        hideTooltip();
    }
}

function handleMouseDown(e) {
    // If clicking outside tooltip, hide it
    if (tooltip && !tooltip.contains(e.target)) {
        hideTooltip();
    }
}

function hideTooltip() {
    if (tooltip) {
        tooltip.classList.remove('visible');
    }
}

function handleSearch() {
    if (!currentSelection) return;
    const url = `https://www.google.com/search?q=${encodeURIComponent(currentSelection)}`;
    
    // In content scripts, window.open might be blocked by page CSP.
    // Ideally use background script.
    chrome.runtime.sendMessage({ action: "search", url: url });
    hideTooltip();
}

async function handleCopy() {
    if (!currentSelection) return;
    try {
        await navigator.clipboard.writeText(currentSelection);
        showFeedback(document.getElementById('sst-copy'));
    } catch (err) {
        console.error('Failed to copy: ', err);
    }
}

function handleSave() {
    if (!currentSelection) return;
    
    const note = {
        id: Date.now(),
        text: currentSelection,
        url: window.location.href,
        title: document.title,
        date: new Date().toLocaleDateString()
    };

    chrome.storage.local.get(['notes'], (result) => {
        const notes = result.notes || [];
        notes.unshift(note); // Add to beginning
        chrome.storage.local.set({ notes: notes }, () => {
             showFeedback(document.getElementById('sst-save'));
        });
    });
}

function showFeedback(btnElement) {
    const originalContent = btnElement.innerHTML;
    btnElement.innerHTML = ICONS.check;
    setTimeout(() => {
        btnElement.innerHTML = originalContent;
        hideTooltip();
    }, 1000);
}

init();
