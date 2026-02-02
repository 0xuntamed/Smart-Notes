document.addEventListener('DOMContentLoaded', loadNotes);

function loadNotes() {
    chrome.storage.local.get(['notes'], (result) => {
        const container = document.getElementById('notes-container');
        const notes = result.notes || [];

        if (notes.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <p>No notes saved yet.</p>
                    <span>Highlight text on any page to save.</span>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        notes.forEach(note => {
            const noteEl = createNoteElement(note);
            container.appendChild(noteEl);
        });
    });
}

function createNoteElement(note) {
    const div = document.createElement('div');
    div.className = 'note-card';
    
    // Safely escape html to prevent XSS (basic)
    const safeText = escapeHtml(note.text);
    const safeTitle = escapeHtml(note.title);
    
    div.innerHTML = `
        <p class="note-text" title="${safeText}">${safeText}</p>
        <div class="note-meta">
            <a href="${note.url}" class="note-link" target="_blank" title="${safeTitle}">${safeTitle}</a>
            <button class="delete-btn" data-id="${note.id}">Delete</button>
        </div>
    `;

    // Add event listener for delete
    div.querySelector('.delete-btn').addEventListener('click', () => deleteNote(note.id));

    return div;
}

function deleteNote(id) {
    chrome.storage.local.get(['notes'], (result) => {
        let notes = result.notes || [];
        notes = notes.filter(note => note.id !== id);
        
        chrome.storage.local.set({ notes: notes }, () => {
            loadNotes();
        });
    });
}

function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
