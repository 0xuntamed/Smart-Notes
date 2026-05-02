const ICONS = {
    search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>'
};

const NOTES_KEY = 'notes';
const MAX_SELECTION_LENGTH = 500;
const TOOLTIP_MARGIN = 12;

let currentSelection = '';
let tooltip = null;

function init() {
    if (document.getElementById('smart-search-tooltip')) {
        tooltip = document.getElementById('smart-search-tooltip');
    } else {
        createTooltip();
    }

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);
}

function createTooltip() {
    if (!document.body) {
        return;
    }

    tooltip = document.createElement('div');
    tooltip.id = 'smart-search-tooltip';
    tooltip.innerHTML = `
        <button class="sst-btn" id="sst-search" title="Search Google" aria-label="Search Google">${ICONS.search}</button>
        <div class="sst-separator"></div>
        <button class="sst-btn" id="sst-copy" title="Copy text" aria-label="Copy text">${ICONS.copy}</button>
        <div class="sst-separator"></div>
        <button class="sst-btn" id="sst-save" title="Save note" aria-label="Save note">${ICONS.save}</button>
    `;
    document.body.appendChild(tooltip);

    tooltip.querySelector('#sst-search').addEventListener('click', handleSearch);
    tooltip.querySelector('#sst-copy').addEventListener('click', handleCopy);
    tooltip.querySelector('#sst-save').addEventListener('click', handleSave);
}

function handleMouseUp() {
    window.setTimeout(() => {
        const selection = window.getSelection();
        const text = getSafeSelectionText(selection);

        if (!text || !tooltip || !selection || selection.rangeCount === 0) {
            hideTooltip();
            return;
        }

        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        if (!isRenderableRect(rect)) {
            hideTooltip();
            return;
        }

        currentSelection = text;
        showTooltip(rect);
    }, 0);
}

function handleMouseDown(event) {
    if (tooltip && !tooltip.contains(event.target)) {
        hideTooltip();
    }
}

function getSafeSelectionText(selection) {
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        return '';
    }

    const range = selection.getRangeAt(0);
    const anchorElement = getElementFromNode(range.commonAncestorContainer);
    if (anchorElement && isEditableElement(anchorElement)) {
        return '';
    }

    const text = selection.toString().replace(/\s+/g, ' ').trim();
    if (!text) {
        return '';
    }

    return text.slice(0, MAX_SELECTION_LENGTH);
}

function isEditableElement(element) {
    return element instanceof HTMLElement && Boolean(
        element.closest('input, textarea, [contenteditable=""], [contenteditable="true"]')
    );
}

function getElementFromNode(node) {
    if (node instanceof HTMLElement) {
        return node;
    }

    return node && node.parentElement ? node.parentElement : null;
}

function isRenderableRect(rect) {
    return rect && (rect.width > 0 || rect.height > 0);
}

function showTooltip(rect) {
    tooltip.classList.add('visible');

    requestAnimationFrame(() => {
        const tooltipRect = tooltip.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        let top = rect.top - tooltipRect.height - TOOLTIP_MARGIN;
        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);

        if (top < TOOLTIP_MARGIN) {
            top = rect.bottom + TOOLTIP_MARGIN;
        }

        if (top + tooltipRect.height > viewportHeight - TOOLTIP_MARGIN) {
            top = Math.max(TOOLTIP_MARGIN, viewportHeight - tooltipRect.height - TOOLTIP_MARGIN);
        }

        const minLeft = TOOLTIP_MARGIN;
        const maxLeft = viewportWidth - tooltipRect.width - TOOLTIP_MARGIN;
        left = Math.min(Math.max(left, minLeft), Math.max(minLeft, maxLeft));

        tooltip.style.top = `${top}px`;
        tooltip.style.left = `${left}px`;
    });
}

function hideTooltip() {
    if (tooltip) {
        tooltip.classList.remove('visible');
    }
}

function handleSearch() {
    if (!currentSelection) {
        return;
    }

    const url = `https://www.google.com/search?q=${encodeURIComponent(currentSelection)}`;
    chrome.runtime.sendMessage({ action: 'search', url });
    hideTooltip();
}

async function handleCopy() {
    if (!currentSelection || !tooltip) {
        return;
    }

    try {
        await navigator.clipboard.writeText(currentSelection);
        showFeedback(tooltip.querySelector('#sst-copy'));
    } catch (error) {
        console.error('Failed to copy text:', error);
        hideTooltip();
    }
}

function handleSave() {
    if (!currentSelection || !isHttpUrl(window.location.href) || !tooltip) {
        return;
    }

    const note = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
        text: currentSelection,
        url: window.location.href,
        title: document.title ? document.title.trim().slice(0, 160) : 'Untitled page',
        createdAt: new Date().toISOString()
    };

    chrome.storage.local.get([NOTES_KEY], (result) => {
        if (chrome.runtime.lastError) {
            console.error('Failed to read notes:', chrome.runtime.lastError);
            hideTooltip();
            return;
        }

        const notes = Array.isArray(result[NOTES_KEY]) ? result[NOTES_KEY] : [];
        notes.unshift(note);

        chrome.storage.local.set({ [NOTES_KEY]: notes }, () => {
            if (chrome.runtime.lastError) {
                console.error('Failed to save note:', chrome.runtime.lastError);
                hideTooltip();
                return;
            }

            showFeedback(tooltip.querySelector('#sst-save'));
        });
    });
}

function isHttpUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

function showFeedback(button) {
    if (!button) {
        hideTooltip();
        return;
    }

    const originalContent = button.innerHTML;
    button.innerHTML = ICONS.check;

    window.setTimeout(() => {
        button.innerHTML = originalContent;
        hideTooltip();
    }, 900);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
    init();
}
