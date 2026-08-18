const canvas = document.getElementById('editor-canvas');
const ctx = canvas.getContext('2d');

let userImgObj = null;
let currentFrameObj = null;

// Editor state
let scale = 1;
let posX = 0;
let posY = 0;

// Internal canvas size (output size)
canvas.width = CONFIG.canvas.width;
canvas.height = CONFIG.canvas.height;

let isDragging = false;
let startX, startY;
let initialPinchDistance = null;
let initialScale = 1;

function updateEditorFrame(imgObj) {
  currentFrameObj = imgObj;
  renderCanvas();
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    alert("Escolha uma imagem JPG, PNG ou WEBP.");
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      userImgObj = img;
      
      // Reset state and calculate initial scale to cover the canvas
      posX = 0;
      posY = 0;
      
      const scaleX = canvas.width / img.width;
      const scaleY = canvas.height / img.height;
      scale = Math.max(scaleX, scaleY); // Fill behavior
      
      document.getElementById('editor-section').style.display = 'block';
      document.getElementById('actions-section').style.display = 'flex';
      
      // Scroll to editor smoothly
      document.getElementById('editor-section').scrollIntoView({ behavior: 'smooth' });

      renderCanvas();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function renderCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (userImgObj) {
    ctx.save();
    // Translate to center of canvas, apply panning, then scale
    ctx.translate(canvas.width / 2 + posX, canvas.height / 2 + posY);
    ctx.scale(scale, scale);
    // Draw image centered at the origin
    ctx.drawImage(userImgObj, -userImgObj.width / 2, -userImgObj.height / 2);
    ctx.restore();
  }

  if (currentFrameObj) {
    ctx.drawImage(currentFrameObj, 0, 0, canvas.width, canvas.height);
  }
}

// Controls
document.getElementById('btn-zoom-in').addEventListener('click', () => {
  scale *= 1.1;
  renderCanvas();
});

document.getElementById('btn-zoom-out').addEventListener('click', () => {
  scale *= 0.9;
  renderCanvas();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (!userImgObj) return;
  posX = 0;
  posY = 0;
  const scaleX = canvas.width / userImgObj.width;
  const scaleY = canvas.height / userImgObj.height;
  scale = Math.max(scaleX, scaleY);
  renderCanvas();
});

// Touch and Mouse Events for dragging and pinching
function getEventCoordinates(e) {
  if (e.touches && e.touches.length > 0) {
    return { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }
  return { x: e.clientX, y: e.clientY };
}

// Convert screen movement to canvas movement
function screenToCanvas(val, isWidth) {
  const rect = canvas.getBoundingClientRect();
  const ratio = isWidth ? (canvas.width / rect.width) : (canvas.height / rect.height);
  return val * ratio;
}

canvas.addEventListener('mousedown', (e) => {
  isDragging = true;
  const coords = getEventCoordinates(e);
  startX = coords.x;
  startY = coords.y;
});

window.addEventListener('mouseup', () => {
  isDragging = false;
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const coords = getEventCoordinates(e);
  const dx = coords.x - startX;
  const dy = coords.y - startY;
  
  posX += screenToCanvas(dx, true);
  posY += screenToCanvas(dy, false);
  
  startX = coords.x;
  startY = coords.y;
  renderCanvas();
});

// Touch Events
canvas.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) {
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  } else if (e.touches.length === 2) {
    isDragging = false;
    initialPinchDistance = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    initialScale = scale;
  }
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
  e.preventDefault(); // Prevent scrolling while interacting with canvas
  if (isDragging && e.touches.length === 1) {
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    
    posX += screenToCanvas(dx, true);
    posY += screenToCanvas(dy, false);
    
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    renderCanvas();
  } else if (e.touches.length === 2) {
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    scale = initialScale * (dist / initialPinchDistance);
    renderCanvas();
  }
}, { passive: false });

canvas.addEventListener('touchend', (e) => {
  if (e.touches.length < 2) {
    initialPinchDistance = null;
  }
  if (e.touches.length === 0) {
    isDragging = false;
  }
});

// Expose handleImageUpload
window.handleImageUpload = handleImageUpload;
