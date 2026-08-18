function generateFinalImage() {
  const canvas = document.getElementById('editor-canvas');
  
  // Basic validation
  if (!userImgObj) {
    alert("Adicione uma foto para continuar.");
    return;
  }
  if (!currentFrameObj) {
    alert("Escolha uma moldura primeiro.");
    return;
  }

  // Get data URL as high quality PNG
  const dataUrl = canvas.toDataURL('image/png');
  
  const frameConfig = getSelectedFrameConfig();
  const filename = `story-${frameConfig.id}.png`;

  // Show result section
  document.getElementById('result-section').style.display = 'block';
  document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });

  // Update instagram instruction link
  const instaLink = document.getElementById('instagram-link');
  instaLink.href = frameConfig.instagram;
  instaLink.textContent = frameConfig.instagram.replace('https://www.instagram.com/', '@').replace(/\//g, '');

  setupDownloadButtons(dataUrl, filename);
}

function setupDownloadButtons(dataUrl, filename) {
  const btnDownload = document.getElementById('btn-download');
  const btnShare = document.getElementById('btn-share');

  // Configure direct download
  btnDownload.onclick = () => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Configure Web Share API if available
  if (navigator.share && navigator.canShare) {
    btnShare.style.display = 'flex';
    btnShare.onclick = async () => {
      try {
        // Convert base64 to Blob
        const res = await fetch(dataUrl);
        const blob = await res.blob();
        const file = new File([blob], filename, { type: 'image/png' });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Meu Story de Apoio',
            text: 'Eu escolhi apoiar! Crie o seu também.',
            files: [file]
          });
        } else {
          fallbackShare(btnDownload);
        }
      } catch (err) {
        console.error("Share failed", err);
        if (err.name !== 'AbortError') {
           fallbackShare(btnDownload);
        }
      }
    };
  } else {
    btnShare.style.display = 'none';
  }
}

function fallbackShare(btnDownload) {
  alert("O compartilhamento direto não é suportado pelo seu navegador. Por favor, salve a imagem e compartilhe.");
  btnDownload.click();
}

window.generateFinalImage = generateFinalImage;
