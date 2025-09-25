function initNotes() {
    const notesText = document.getElementById('notes-text');
    const saveBtn = document.getElementById('save-notes');

    const savedNotes = localStorage.getItem('studyNotes');
    if (savedNotes) {
        notesText.value = savedNotes;
    }

    saveBtn.addEventListener('click', () => {
        localStorage.setItem('studyNotes', notesText.value);
        alert('Notes saved! Last updated: 09:47 AM IST, Sep 25, 2025');
    });
}

document.addEventListener('DOMContentLoaded', initNotes);