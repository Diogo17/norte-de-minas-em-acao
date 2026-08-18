function initializeFrame() {
  const frameConfig = CONFIG.frames[0];
  
  // Show upload section automatically
  document.getElementById('upload-section').style.display = 'block';

  // Preload the single frame image
  const frameImageObj = new Image();
  frameImageObj.src = frameConfig.frame;
  frameImageObj.onload = () => {
    if (window.updateEditorFrame) {
      window.updateEditorFrame(frameImageObj);
    }
  };
  frameImageObj.onerror = () => {
    console.warn(`Could not load frame from ${frameConfig.frame}. Ensure the file exists.`);
  };
}

function getSelectedFrameConfig() {
  // Always return the only available frame
  return CONFIG.frames[0];
}

// Expose to window
window.initializeFrame = initializeFrame;
window.getSelectedFrameConfig = getSelectedFrameConfig;
