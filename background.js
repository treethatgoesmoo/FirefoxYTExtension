// YouTube Sponsor Skipper Background Script
(function() {
  'use strict';

  // Initialize default settings on install
  browser.runtime.onInstalled.addListener(() => {
    browser.storage.local.get(['settings']).then(result => {
      if (!result.settings) {
        const defaultSettings = {
          enabled: true,
          autoSkip: true,
          showNotification: true,
          categories: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview', 'music_offtopic']
        };
        browser.storage.local.set({ settings: defaultSettings });
        console.log('YouTube Sponsor Skipper initialized with default settings');
      }
    });
  });

  // Handle messages from content script or popup
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'getSettings') {
      browser.storage.local.get(['settings']).then(result => {
        sendResponse(result.settings);
      });
      return true; // Keep message channel open for async response
    }

    if (message.action === 'updateSettings') {
      browser.storage.local.set({ settings: message.settings }).then(() => {
        sendResponse({ success: true });
      });
      return true;
    }
  });

  console.log('YouTube Sponsor Skipper background script loaded');
})();
