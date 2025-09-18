# Superbet Tennis Live Extension

A Chrome extension designed to enhance the Superbet.ro tennis live betting experience.

## Features

- **🎾 Tennis Live Detection**: Automatically detects when you're on the tennis live betting page
- **Live Match Monitoring**: Tracks and displays live tennis matches
- **Odds Tracking**: Monitor odds changes for tennis matches
- **Match Notifications**: Get notified about new matches and important events
- **Tennis Panel**: Floating panel with live match information
- **Settings Management**: Toggle extension features on/off
- **Modern UI**: Clean, responsive design with tennis-themed styling

## Installation

1. **Download/Clone** this repository to your local machine

2. **Open Chrome** and navigate to `chrome://extensions/`

3. **Enable Developer Mode** by toggling the switch in the top-right corner

4. **Click "Load unpacked"** and select the folder containing this extension

5. **Pin the extension** to your toolbar for easy access

## Usage

### On Superbet Tennis Live Page
- Visit https://superbet.ro/pariuri-sportive/tenis/live
- The extension will automatically activate
- A floating "🎾 Tennis Live" button will appear in the top-right corner
- Click the button to open the tennis panel with live match information

### Extension Popup
- Click the extension icon in your Chrome toolbar
- Toggle tennis-specific features on/off
- View current page information and live match count
- Refresh matches and open the tennis panel

### Tennis Panel Features
- **Live Match Counter**: Shows number of active tennis matches
- **Match List**: Displays all live tennis matches with scores
- **Track Matches**: Individual tracking buttons for each match
- **Odds Tracking**: Monitor odds changes for selected matches

## File Structure

```
Betting_Extenssion/
├── manifest.json          # Extension configuration
├── content.js            # Tennis-specific page functionality
├── background.js         # Background service worker
├── popup.html           # Extension popup interface
├── popup.js             # Popup functionality
├── styles.css           # Styling for popup and content
├── icons/               # Extension icons (16x16, 48x48, 128x128)
└── README.md           # This file
```

## Development

### Adding Icons
Place your extension icons in the `icons/` directory:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)  
- `icon128.png` (128x128 pixels)

### Customizing Tennis Features
- Modify `content.js` to add tennis-specific functionality
- Update `popup.js` to add new popup features
- Edit `styles.css` to customize the appearance
- Add tennis match detection logic in `background.js`

### Testing
1. Make changes to your code
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test the changes on the tennis live page

## Permissions

This extension requires:
- `activeTab`: To interact with the current tab
- `storage`: To save user settings
- `notifications`: To send tennis match notifications
- `https://superbet.ro/*`: To run on Superbet.ro pages

## Tennis-Specific Features

### Live Match Detection
- Automatically detects tennis matches on the page
- Updates match count in real-time
- Monitors for new matches being added

### Odds Tracking
- Track odds changes for specific matches
- Historical odds data collection
- Odds movement alerts

### Match Notifications
- Get notified when new matches start
- Important match events (set points, match points)
- Customizable notification settings

## Future Enhancements

- Advanced tennis statistics and analysis
- Betting strategy recommendations
- Historical match data integration
- Real-time score updates
- Advanced odds comparison features
- Tennis player performance tracking

## Support

For issues or feature requests, please create an issue in the repository.

## License

This project is for educational and personal use only. 