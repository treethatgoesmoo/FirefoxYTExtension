// YouTube Sponsor Skipper Content Script
(function() {
  'use strict';

  let currentVideoId = null;
  let sponsorSegments = [];
  let checkInterval = null;
  let settings = {
    enabled: true,
    autoSkip: true,
    showNotification: true,
    categories: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview', 'music_offtopic']
  };

  // Load settings from storage
  function loadSettings() {
    browser.storage.local.get(['settings']).then(result => {
      if (result.settings) {
        settings = { ...settings, ...result.settings };
      }
    });
  }

  // Get current video ID from URL
  function getVideoId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('v');
  }

  // Fetch sponsor segments from SponsorBlock API
  async function fetchSponsorSegments(videoId) {
    try {
      const categories = JSON.stringify(settings.categories);
      const response = await fetch(
        `https://sponsor.ajay.app/api/skipSegments?videoID=${videoId}&categories=${categories}`
      );

      if (response.status === 404) {
        // No segments found for this video
        return [];
      }

      if (!response.ok) {
        console.error('SponsorBlock API error:', response.status);
        return [];
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching sponsor segments:', error);
      return [];
    }
  }

  // Show notification when sponsor is skipped
  function showSkipNotification(segment) {
    if (!settings.showNotification) return;

    const notification = document.createElement('div');
    notification.className = 'ytsb-notification';
    notification.textContent = `Skipped ${segment.category}: ${formatTime(segment.segment[1] - segment.segment[0])}`;
    notification.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 12px 20px;
      border-radius: 4px;
      z-index: 9999;
      font-family: Arial, sans-serif;
      font-size: 14px;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Format time in seconds to MM:SS
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // Check if current time is within a sponsor segment
  function checkForSponsor() {
    const video = document.querySelector('video');
    if (!video || !settings.enabled || !settings.autoSkip) return;

    const currentTime = video.currentTime;

    for (const segment of sponsorSegments) {
      const [start, end] = segment.segment;

      // If we're in a sponsor segment, skip to the end
      if (currentTime >= start && currentTime < end) {
        video.currentTime = end;
        showSkipNotification(segment);
        break;
      }
    }
  }

  // Initialize sponsor detection for current video
  async function initSponsorDetection() {
    const videoId = getVideoId();

    if (!videoId || videoId === currentVideoId) {
      return;
    }

    currentVideoId = videoId;
    console.log('Loading sponsor segments for video:', videoId);

    // Clear previous interval
    if (checkInterval) {
      clearInterval(checkInterval);
    }

    // Fetch sponsor segments
    sponsorSegments = await fetchSponsorSegments(videoId);
    console.log(`Found ${sponsorSegments.length} sponsor segments`);

    // Start checking for sponsors
    if (sponsorSegments.length > 0 && settings.enabled) {
      checkInterval = setInterval(checkForSponsor, 500);
    }
  }

  // Watch for URL changes (YouTube is a SPA)
  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      initSponsorDetection();
    }
  }).observe(document, { subtree: true, childList: true });

  // Listen for settings changes
  browser.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.settings) {
      settings = { ...settings, ...changes.settings.newValue };

      // Re-initialize if enabled status changed
      if (changes.settings.oldValue?.enabled !== changes.settings.newValue?.enabled) {
        if (settings.enabled) {
          initSponsorDetection();
        } else if (checkInterval) {
          clearInterval(checkInterval);
        }
      }
    }
  });

  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // Initialize
  loadSettings();
  setTimeout(() => initSponsorDetection(), 1000);
})();
