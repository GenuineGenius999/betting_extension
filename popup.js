// Popup script for Superbet Tennis Extension
document.addEventListener('DOMContentLoaded', function () {
  console.log('Tennis Extension Popup loaded');

  // Get DOM elements
  const enableToggle = document.getElementById('enableToggle');
  const autoRefreshToggle = document.getElementById('autoRefreshToggle');
  const oddsTrackingToggle = document.getElementById('oddsTrackingToggle');
  const notificationsToggle = document.getElementById('notificationsToggle');
  const statusIndicator = document.getElementById('statusIndicator');
  const pageInfo = document.getElementById('pageInfo');
  const refreshBtn = document.getElementById('refreshBtn');
  const openPanelBtn = document.getElementById('openPanelBtn');
  const settingsBtn = document.getElementById('settingsBtn');

  // Load current settings
  loadSettings();

  // Load page information
  loadPageInfo();

  // Event listeners
  enableToggle.addEventListener('change', updateSettings);
  autoRefreshToggle.addEventListener('change', updateSettings);
  oddsTrackingToggle.addEventListener('change', updateSettings);
  notificationsToggle.addEventListener('change', updateSettings);
  refreshBtn.addEventListener('click', refreshMatches);
  openPanelBtn.addEventListener('click', openTennisPanel);
  settingsBtn.addEventListener('click', openSettings);

  // Function to load settings
  function loadSettings() {
    chrome.runtime.sendMessage({ action: 'getSettings' }, (response) => {
      if (response) {
        enableToggle.checked = response.enabled || false;
        autoRefreshToggle.checked = response.settings?.autoRefresh || false;
        oddsTrackingToggle.checked = response.settings?.oddsTracking || false;
        notificationsToggle.checked = response.settings?.notifications || false;

        updateStatusIndicator(response.enabled);
      }
    });
  }

  // Function to update settings
  function updateSettings() {
    const settings = {
      enabled: enableToggle.checked,
      settings: {
        autoRefresh: autoRefreshToggle.checked,
        oddsTracking: oddsTrackingToggle.checked,
        notifications: notificationsToggle.checked
      }
    };

    chrome.runtime.sendMessage({
      action: 'updateSettings',
      ...settings
    }, (response) => {
      if (response && response.success) {
        updateStatusIndicator(settings.enabled);
        console.log('Tennis settings updated successfully');
      }
    });
  }

  // Function to update status indicator
  function updateStatusIndicator(enabled) {
    statusIndicator.className = `status-indicator ${enabled ? 'active' : 'inactive'}`;
    statusIndicator.title = enabled ? 'Tennis Extension Active' : 'Tennis Extension Inactive';
  }

  // Function to load page information
  function loadPageInfo() {
    pageInfo.innerHTML = '<p>Loading...</p>';

    chrome.runtime.sendMessage({ action: 'getPageData' }, (response) => {
      if (response) {
        const isTennisPage = response.isTennisLive;
        const liveMatches = response.liveMatches || 0;

        pageInfo.innerHTML = `
          <div class="info-item">
            <strong>URL:</strong> ${response.url || 'N/A'}
          </div>
          <div class="info-item">
            <strong>Title:</strong> ${response.title || 'N/A'}
          </div>
          <div class="info-item">
            <strong>Page Type:</strong> ${isTennisPage ? '🎾 Tennis Live' : 'Other Superbet Page'}
          </div>
          <div class="info-item">
            <strong>Live Matches:</strong> ${liveMatches} matches found
          </div>
          <div class="info-item">
            <strong>Timestamp:</strong> ${response.timestamp ? new Date(response.timestamp).toLocaleString() : 'N/A'}
          </div>
        `;

        // Update button states based on page type
        if (isTennisPage) {
          refreshBtn.disabled = false;
          openPanelBtn.disabled = false;
        } else {
          refreshBtn.disabled = true;
          openPanelBtn.disabled = true;
        }
      } else {
        pageInfo.innerHTML = '<p>No data available</p>';
      }
    });
  }

  // Function to refresh matches
  function refreshMatches() {
    console.log('Refreshing tennis matches...');

    chrome.runtime.sendMessage({ action: 'refreshMatches' }, (response) => {
      if (response && response.success) {
        console.log('Matches refreshed successfully');
        loadPageInfo(); // Reload page info to get updated match count
      }
    });
  }

  // Function to open tennis panel
  function openTennisPanel() {
    console.log('Opening tennis panel...');

    // Send message to content script to open the panel
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'openTennisPanel' }, (response) => {
          if (response && response.success) {
            console.log('Tennis panel opened successfully');
          }
        });
      }
    });
  }

  // Function to open settings (placeholder)
  function openSettings() {
    console.log('Settings button clicked');
    // You can implement settings page functionality here
    alert('Tennis Extension Settings coming soon!');
  }
}); 