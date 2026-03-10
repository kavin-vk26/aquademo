// PWA Install Prompt
let deferredPrompt;
let installButton;

// Show install button after 2 seconds if no prompt
setTimeout(() => {
  if (!installButton) {
    showInstallButton();
  }
}, 2000);

window.addEventListener('beforeinstallprompt', (e) => {
  console.log('beforeinstallprompt fired');
  e.preventDefault();
  deferredPrompt = e;
  showInstallButton();
});

function showInstallButton() {
  if (!installButton) {
    installButton = document.createElement('button');
    installButton.textContent = '📱 Install App';
    installButton.className = 'btn btn-primary install-btn';
    installButton.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
      border-radius: 50px;
      padding: 12px 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      background: #2563eb;
      color: white;
      border: none;
      cursor: pointer;
    `;
    installButton.onclick = installApp;
    document.body.appendChild(installButton);
    console.log('Install button added');
  }
}

async function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log('Install outcome:', outcome);
    if (outcome === 'accepted') {
      hideInstallButton();
    }
    deferredPrompt = null;
  } else {
    // Different instructions for different browsers
    const isChrome = navigator.userAgent.includes('Chrome');
    const isEdge = navigator.userAgent.includes('Edg');
    
    if (isChrome) {
      alert('To install:\n1. Click the ⊕ icon in address bar\nOR\n2. Menu (⋮) → Install AquaMonitor\nOR\n3. Menu → More tools → Create shortcut → ✓ Open as window');
    } else if (isEdge) {
      alert('To install:\n1. Click install icon in address bar\nOR\n2. Menu (⋯) → Apps → Install this site as an app');
    } else {
      alert('To install:\n• Use Chrome or Edge browser\n• Look for install icon in address bar\n• Or check browser menu for install option');
    }
  }
}

function hideInstallButton() {
  if (installButton) {
    installButton.remove();
    installButton = null;
  }
}

window.addEventListener('appinstalled', () => {
  console.log('App installed');
  hideInstallButton();
});

// Offline status indicator
function updateOnlineStatus() {
  const status = navigator.onLine ? 'online' : 'offline';
  if (!navigator.onLine) {
    showOfflineMessage();
  }
}

function showOfflineMessage() {
  const offlineMsg = document.createElement('div');
  offlineMsg.textContent = '📡 You are offline. Some features may be limited.';
  offlineMsg.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: #f59e0b;
    color: white;
    text-align: center;
    padding: 10px;
    z-index: 1001;
  `;
  document.body.prepend(offlineMsg);
  
  setTimeout(() => offlineMsg.remove(), 5000);
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);