const NOTES_KEY = 'notes';

document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
    chrome.storage.onChanged.addListener(handleStorageChanges);
});

function handleStorageChanges(changes, areaName) {
    if (areaName === 'local' && changes[NOTES_KEY]) {
        loadNotes();
    }
}

function loadNotes() {
    chrome.storage.local.get([NOTES_KEY], (result) => {
        const container = document.getElementById('notes-container');

        if (chrome.runtime.lastError) {
            renderMessage(container, 'Could not load notes.', 'Try re-opening the popup.');
            return;
        }

        const notes = Array.isArray(result[NOTES_KEY]) ? result[NOTES_KEY] : [];

        if (notes.length === 0) {
            renderMessage(container, 'No notes saved yet.', 'Highlight text on any page to save.');
            return;
        }

        container.textContent = '';
        notes.forEach((note) => {
            const noteElement = createNoteElement(note);
            if (noteElement) {
                container.appendChild(noteElement);
            }
        });
    });
}

function renderMessage(container, title, subtitle) {
    container.textContent = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'empty-state';

    const titleElement = document.createElement('p');
    titleElement.textContent = title;

    const subtitleElement = document.createElement('span');
    subtitleElement.textContent = subtitle;

    wrapper.appendChild(titleElement);
    wrapper.appendChild(subtitleElement);
    container.appendChild(wrapper);
}

function createNoteElement(note) {
    if (!note || typeof note !== 'object') {
        return null;
    }

    const card = document.createElement('article');
    card.className = 'note-card';

    const text = document.createElement('p');
    text.className = 'note-text';
    text.textContent = String(note.text || '').trim() || 'Untitled note';
    text.title = text.textContent;

    const meta = document.createElement('div');
    meta.className = 'note-meta';

    const source = document.createElement('div');
    source.className = 'note-source';

    const link = document.createElement('a');
    link.className = 'note-link';
    link.textContent = getDisplayTitle(note);

    const safeUrl = getSafeUrl(note.url);
    if (safeUrl) {
        link.href = safeUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.title = safeUrl;
    } else {
        link.removeAttribute('href');
        link.classList.add('disabled');
        link.title = 'Original page URL is unavailable';
    }

    const timestamp = document.createElement('span');
    timestamp.className = 'note-date';
    timestamp.textContent = formatDate(note.createdAt);

    source.appendChild(link);
    source.appendChild(timestamp);

    const actions = document.createElement('div');
    actions.className = 'note-actions';

    const copyButton = document.createElement('button');
    copyButton.className = 'copy-btn';
    copyButton.type = 'button';
    copyButton.textContent = 'Copy';
    copyButton.addEventListener('click', () => copyNoteText(note.text, copyButton));

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteNote(note.id));

    actions.appendChild(copyButton);
    actions.appendChild(deleteButton);
    meta.appendChild(source);
    meta.appendChild(actions);

    card.appendChild(text);
    card.appendChild(meta);

    return card;
}

function deleteNote(id) {
    chrome.storage.local.get([NOTES_KEY], (result) => {
        if (chrome.runtime.lastError) {
            return;
        }

        const notes = Array.isArray(result[NOTES_KEY]) ? result[NOTES_KEY] : [];
        const nextNotes = notes.filter((note) => note.id !== id);

        chrome.storage.local.set({ [NOTES_KEY]: nextNotes }, () => {
            if (!chrome.runtime.lastError) {
                loadNotes();
            }
        });
    });
}

async function copyNoteText(text, button) {
    const value = String(text || '').trim();
    if (!value) {
        return;
    }

    try {
        await navigator.clipboard.writeText(value);
        showButtonFeedback(button, 'Copied');
    } catch (error) {
        console.error('Failed to copy note text:', error);
        showButtonFeedback(button, 'Failed');
    }
}

function getSafeUrl(value) {
    try {
        const url = new URL(String(value || ''));
        if (url.protocol === 'http:' || url.protocol === 'https:') {
            return url.toString();
        }
    } catch {
        return '';
    }

    return '';
}

function getDisplayTitle(note) {
    const title = String(note.title || '').trim();
    if (title) {
        return title;
    }

    const safeUrl = getSafeUrl(note.url);
    if (!safeUrl) {
        return 'Unknown source';
    }

    return new URL(safeUrl).hostname.replace(/^www\./, '');
}

function formatDate(value) {
    const date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) {
        return 'Saved recently';
    }

    return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
    });
}

function showButtonFeedback(button, label) {
    if (!button) {
        return;
    }

    const originalLabel = button.textContent;
    button.textContent = label;
    button.disabled = true;

    window.setTimeout(() => {
        button.textContent = originalLabel;
        button.disabled = false;
    }, 900);
}
