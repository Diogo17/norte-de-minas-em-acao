document.addEventListener('DOMContentLoaded', () => {
  // Initialize the single frame automatically
  if (typeof initializeFrame === 'function') {
    initializeFrame();
  }

  // File Upload listener
  const fileInput = document.getElementById('photo-upload');
  if (fileInput) {
    fileInput.addEventListener('change', window.handleImageUpload);
  }

  // Generate Button
  const btnGenerate = document.getElementById('btn-generate');
  if (btnGenerate) {
    btnGenerate.addEventListener('click', window.generateFinalImage);
  }
});
