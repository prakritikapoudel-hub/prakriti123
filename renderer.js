window.addEventListener('DOMContentLoaded', async () => {
  const textarea = document.getElementById('note');
  const saveBtn = document.getElementById('save');
  const saveAsBtn = document.getElementById('save-as');
  const statusEl = document.getElementById('save_status');

  const savedNote = await window.electronAPI.loadNote();
  textarea.value = savedNote;

  let lastSavedText = textarea.value;
  let debounceTimer;

  saveBtn.addEventListener('click', async () => {
    try {
      await window.electronAPI.saveNote(textarea.value);
      lastSavedText = textarea.value;
      statusEl.textContent = 'Manually saved!';
    } catch (err) {
      console.error(err);
      statusEl.textContent = 'Save failed!';
    }
  });

  async function autoSave() {
    const currentText = textarea.value;

    if (currentText === lastSavedText) {
      statusEl.textContent = 'No changes to save';
      return;
    }

    try {
      await window.electronAPI.saveNote(currentText);
      lastSavedText = currentText;

      const now = new Date().toLocaleTimeString();
      statusEl.textContent = `Auto-saved at ${now}`;
    } catch (err) {
      console.error(err);
      statusEl.textContent = 'Auto-save error!';
    }
  }

  textarea.addEventListener('input', () => {
    statusEl.textContent = 'Changes detected - auto-saving in 5s...';
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(autoSave, 5000);
  });

  saveAsBtn.addEventListener('click', async () => {
    const result = await window.electronAPI.saveAs(textarea.value);

    if (result.success) {
      lastSavedText = textarea.value;
      statusEl.textContent = `Saved to: ${result.filepath}`;
    } else {
      statusEl.textContent = 'Save As cancelled.';
    }
  });
});