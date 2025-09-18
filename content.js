// Content script for Superbet.ro Tennis Live Betting
console.log('Superbet Tennis Live Extension loaded');

// Function to initialize the extension
function initializeExtension() {
  console.log('Initializing Superbet Tennis Live Extension...');
  
  // Check if we're on the tennis live betting page
  if (window.location.href.includes('/pariuri-sportive/tenis/live')) {
    console.log('Tennis live betting page detected');
    initializeTennisLiveFeatures();
  } else {
    console.log('Not on tennis live page, adding general features');
    addGeneralFeatures();
  }
}

// Function to add tennis live betting specific features
function initializeTennisLiveFeatures() {
  console.log('Setting up tennis live betting features...');
  
  // Add tennis-specific UI elements
  addTennisLivePanel();
  
  // Start monitoring for tennis matches
  startTennisMatchMonitoring();
  
  // Add tennis-specific button
  addTennisLiveButton();
  hideWTASections(); // Hide WTA sections on initial load
  highlightWTASections(); // Highlight WTA sections on initial load
}

// Function to add tennis live betting panel
function addTennisLivePanel() {
  const panel = document.createElement('div');
  panel.id = 'superbet-tennis-panel';
  panel.innerHTML = `
    <div class="tennis-panel-header">
      <h3>🎾 Tennis Live</h3>
      <button id="close-panel" class="close-btn">×</button>
    </div>
    <div class="tennis-panel-content">
      <div class="match-counter">
        <span id="live-matches-count">0</span> live matches
      </div>
      <div class="quick-actions">
        <button id="refresh-matches" class="action-btn">Refresh</button>
        <button id="track-odds" class="action-btn">Track Odds</button>
        <button id="process-tennis-events" class="action-btn">Process Tennis Events</button>
      </div>
      <div id="matches-list" class="matches-list">
        <p>Loading tennis matches...</p>
      </div>
    </div>
  `;
  
  panel.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    width: 300px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    display: none;
  `;
  
  document.body.appendChild(panel);
  
  // Add event listeners
  document.getElementById('close-panel').addEventListener('click', () => {
    panel.style.display = 'none';
  });
  
  document.getElementById('refresh-matches').addEventListener('click', () => {
    refreshTennisMatches();
  });
  
  document.getElementById('track-odds').addEventListener('click', () => {
    startOddsTracking();
  });

  // Add event listener for the new button
  document.getElementById('process-tennis-events').addEventListener('click', () => {
    processTennisLiveEvents();
  });
}

// Function to add tennis live button
function addTennisLiveButton() {
  const button = document.createElement('button');
  button.id = 'superbet-tennis-btn';
  button.innerHTML = '🎾 Tennis Live';
  button.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10001;
    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
  `;
  
  button.addEventListener('click', () => {
    const panel = document.getElementById('superbet-tennis-panel');
    if (panel.style.display === 'none' || !panel.style.display) {
      panel.style.display = 'block';
      refreshTennisMatches();
    } else {
      panel.style.display = 'none';
    }
  });
  
  document.body.appendChild(button);
}

// Function to start monitoring tennis matches
function startTennisMatchMonitoring() {
  console.log('Starting tennis match monitoring...');
  
  // Monitor for tennis match elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        // Check for new tennis match elements
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            if (node.querySelector && node.querySelector('[data-sport="tennis"]')) {
              console.log('New tennis match detected');
              updateMatchesList();
              hideWTASections(); // Hide WTA sections after DOM changes
              highlightWTASections(); // Highlight WTA sections after DOM changes
            }
          }
        });
      }
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // Initial scan
  updateMatchesList();
  hideWTASections(); // Hide WTA sections on initial scan
  highlightWTASections(); // Highlight WTA sections on initial scan
}

// Function to refresh tennis matches
function refreshTennisMatches() {
  console.log('Refreshing tennis matches...');
  updateMatchesList();
}

// Function to update matches list
function updateMatchesList() {
  const matchesList = document.getElementById('matches-list');
  if (!matchesList) return;
  
  // Look for tennis match elements on the page
  const tennisMatches = document.querySelectorAll('[data-sport="tennis"], .tennis-match, .live-match');
  
  if (tennisMatches.length === 0) {
    matchesList.innerHTML = '<p>No live tennis matches found</p>';
    document.getElementById('live-matches-count').textContent = '0';
    return;
  }
  
  document.getElementById('live-matches-count').textContent = tennisMatches.length;
  
  let matchesHTML = '';
  tennisMatches.forEach((match, index) => {
    const matchTitle = match.querySelector('.match-title, .player-names, h3, h4')?.textContent || `Match ${index + 1}`;
    const score = match.querySelector('.score, .match-score')?.textContent || 'Live';
    
    matchesHTML += `
      <div class="match-item">
        <div class="match-title">${matchTitle}</div>
        <div class="match-score">${score}</div>
        <button class="track-match-btn" data-match="${index}">Track</button>
      </div>
    `;
  });
  
  matchesList.innerHTML = matchesHTML;
  
  // Add event listeners to track buttons
  matchesList.querySelectorAll('.track-match-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const matchIndex = e.target.dataset.match;
      trackSpecificMatch(matchIndex);
    });
  });
}

// Function to track specific match
function trackSpecificMatch(matchIndex) {
  console.log(`Tracking match ${matchIndex}`);
  // Add your match tracking logic here
  alert(`Started tracking match ${matchIndex}`);
}

// Function to start odds tracking
function startOddsTracking() {
  console.log('Starting odds tracking...');
  // Add your odds tracking logic here
  alert('Odds tracking started!');
}

// Function to add general features for other pages
function addGeneralFeatures() {
  const button = document.createElement('button');
  button.textContent = 'Superbet Extension';
  button.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
  `;
  
  button.addEventListener('click', () => {
    console.log('Extension button clicked!');
    // Add your button functionality here
  });
  
  document.body.appendChild(button);
}

// Function to process tennis live events as described by the user
function processTennisLiveEvents() {
  const main = document.querySelector('main.main');
  if (!main) return;
  const sportsPage = main.querySelector('div.sports-page');
  if (!sportsPage) return;
  const offerLive = sportsPage.querySelector('div.offer--live.offer-spaced');
  if (!offerLive) return;
  const offerWrapper = offerLive.querySelector('div.offer__wrapper');
  if (!offerWrapper) return;
  const offerContainer = offerWrapper.querySelector('div.offer__container');
  if (!offerContainer) return;    
  const eventGrid = offerContainer.querySelector('div.event-grid');
  if (!eventGrid) return;
  const pageMode = eventGrid.querySelector('div.page-mode');
  if (!pageMode) return;
  const scrollerWrapper = pageMode.querySelector('div.vue-recycle-scroller__item-wrapper');
  if (!scrollerWrapper) return;
  const itemViews = scrollerWrapper.querySelectorAll('div.vue-recycle-scroller__item-view');
  itemViews.forEach(itemView => {
    const groupHeader = itemView.querySelector('div.group-header__wrapper');
    if (!groupHeader) return;
    const sectionTitle = groupHeader.querySelector('div.sds-section-title');
    if (!sectionTitle) return;
    const sectionTitleLeft = sectionTitle.querySelector('div.sds-section-title__left');
    if (!sectionTitleLeft) return;
    const sectionTitleTop = sectionTitleLeft.querySelector('div.sds-section-title__top');
    if (!sectionTitleTop) return;
    const flagMd = sectionTitleTop.querySelector('div.sds-flag--md');
    if (!flagMd) return;
    const flagPicture = flagMd.querySelector('picture.sds-flag__picture');
    if (!flagPicture) return;
    const img = flagPicture.querySelector('img');
    if (!img) return;
    if (img.src !== "https://scorealarm-stats.freetls.fastly.net/app-assets/flags/CHALLENGER.png") {
      const eventsContainer = itemView.querySelector('.event-grid__events-container');
      if (eventsContainer && eventsContainer.firstElementChild) {
        eventsContainer.firstElementChild.click();
      }
    }
  });
}

function hideWTASections() {
  if (window.location.href === "https://superbet.ro/pariuri-sportive/tenis/live") {
    const itemViews = document.querySelectorAll('.vue-recycle-scroller__item-view');
    itemViews.forEach(item => {
      if (item.textContent && item.textContent.toUpperCase().includes('WTA')) {
        item.style.display = 'none';
      }
    });
  }
}

function highlightWTASections() {
  if (window.location.href === "https://superbet.ro/pariuri-sportive/tenis/live") {
    const itemViews = document.querySelectorAll('.vue-recycle-scroller__item-view');
    itemViews.forEach(item => {
      if (item.textContent && item.textContent.toUpperCase().includes('WTA')) {
        item.style.backgroundColor = 'red';
      }
    });
  }
}

// Listen for messages from popup or background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received in content script:', request);
  
  if (request.action === 'getPageData') {
    // Extract relevant data from the page
    const pageData = {
      url: window.location.href,
      title: document.title,
      timestamp: new Date().toISOString(),
      isTennisLive: window.location.href.includes('/pariuri-sportive/tenis/live'),
      liveMatches: document.querySelectorAll('[data-sport="tennis"], .tennis-match, .live-match').length
    };
    
    sendResponse(pageData);
  }
  
  if (request.action === 'refreshMatches') {
    refreshTennisMatches();
    sendResponse({ success: true });
  }

  if (request.action === 'processTennisLiveEvents') {
    processTennisLiveEvents();
    sendResponse({ success: true });
  }
});

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeExtension);
} else {
  initializeExtension();
} 