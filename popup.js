// Popup script for YouTube Sponsor Skipper
(function() {
  'use strict';

  const elements = {
    enabled: document.getElementById('enabled'),
    autoSkip: document.getElementById('autoSkip'),
    showNotification: document.getElementById('showNotification'),
    status: document.getElementById('status'),
    categories: {
      sponsor: document.getElementById('cat-sponsor'),
      selfpromo: document.getElementById('cat-selfpromo'),
      interaction: document.getElementById('cat-interaction'),
      intro: document.getElementById('cat-intro'),
      outro: document.getElementById('cat-outro'),
      preview: document.getElementById('cat-preview'),
      music_offtopic: document.getElementById('cat-music_offtopic')
    }
  };

  // Load current settings
  function loadSettings() {
    browser.storage.local.get(['settings']).then(result => {
      const settings = result.settings || {
        enabled: true,
        autoSkip: true,
        showNotification: true,
        categories: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview', 'music_offtopic']
      };

      elements.enabled.checked = settings.enabled;
      elements.autoSkip.checked = settings.autoSkip;
      elements.showNotification.checked = settings.showNotification;

      // Set category checkboxes
      for (const [category, checkbox] of Object.entries(elements.categories)) {
        checkbox.checked = settings.categories.includes(category);
      }
    });
  }

  // Save settings
  function saveSettings() {
    const categories = [];
    for (const [category, checkbox] of Object.entries(elements.categories)) {
      if (checkbox.checked) {
        categories.push(category);
      }
    }

    const settings = {
      enabled: elements.enabled.checked,
      autoSkip: elements.autoSkip.checked,
      showNotification: elements.showNotification.checked,
      categories: categories
    };

    browser.storage.local.set({ settings }).then(() => {
      showStatus('Settings saved!');
    });
  }

  // Show status message
  function showStatus(message) {
    elements.status.textContent = message;
    elements.status.className = 'status success';
    elements.status.style.display = 'block';

    setTimeout(() => {
      elements.status.style.display = 'none';
    }, 2000);
  }

  // Add event listeners
  elements.enabled.addEventListener('change', saveSettings);
  elements.autoSkip.addEventListener('change', saveSettings);
  elements.showNotification.addEventListener('change', saveSettings);

  for (const checkbox of Object.values(elements.categories)) {
    checkbox.addEventListener('change', saveSettings);
  }

  // Load settings on popup open
  loadSettings();
})();
