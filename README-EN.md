# Link Marker - Browser Link Marker Extension

A powerful browser extension that identifies and marks all hyperlinks on web pages.

## Features

✨ **Core Features**
- 🔍 Automatically identify all hyperlinks on web pages (including links without href attributes)
- 🎨 Mark links with eye-catching colors and underlines
- 🔄 Real-time monitoring of dynamically added links
- ⚡ High performance, no impact on page loading speed
- 🚀 Zero-refresh updates (switch settings without refreshing pages)

🎛️ **Smart Controls**
- 📱 Clean and beautiful popup interface
- 🎨 Quick preset color selection (blue, green, purple, orange, red)
- 🎚️ Custom mark color
- 🌐 Support for global/whitelist/blacklist modes
- 🔒 Automatic settings save and sync

## Installation

### Chrome / Edge Browser

1. Download or clone this project to your local machine
2. Open your browser and navigate to the extensions management page
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. Enable "Developer mode" (top right corner)
4. Click "Load unpacked" extension
5. Select the project folder

### Firefox Browser

1. This project uses Manifest V3 and needs adaptation for Firefox
2. You can refer to the [Firefox adaptation documentation](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)

## Usage

### Basic Usage

1. After installation, the extension is enabled by default and will mark links on all web pages
2. Click the extension icon in the browser toolbar to open the control panel
3. Use the toggle to quickly enable/disable the marking feature

### Advanced Settings

**Custom Color**
- **Preset Colors**: Click blue, green, purple, orange, or red buttons for quick switching
- **Custom Color**: Use the color picker to select any color
- Settings take effect **instantly** without page refresh

**Site Control**

**Whitelist Mode:**
- Only show markers on sites in the whitelist
- Suitable for users focusing on specific sites

**Blacklist Mode:**
- Show markers on all sites except those in the blacklist
- Suitable for most users

**Adding Domains:**
1. Switch between whitelist and blacklist tabs
2. Enter the domain to add (e.g., `google.com`)
3. Click the "Add to List" button
4. Settings apply instantly without page refresh

## File Structure

```
link-marker/
├── manifest.json          # Extension configuration file
├── background.js          # Background service worker
├── content.js             # Content script (marking logic)
├── content.css            # Marking styles
├── popup.html             # Popup window HTML
├── popup.js               # Popup window logic
├── i18n.js                # Internationalization
├── icons/                 # Icons folder
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md              # This file (Chinese)
└── README-EN.md           # This file (English)
```

## Tech Stack

- **Manifest V3**: Latest browser extension standard
- **Vanilla JavaScript**: No additional frameworks needed
- **Chrome Storage API**: Settings synchronization
- **MutationObserver**: DOM change monitoring

## Compatibility

- ✅ Chrome 88+
- ✅ Edge 88+
- ⚠️ Firefox (needs adaptation)
- ⚠️ Safari (needs adaptation)

## Privacy & Security

🔒 **Privacy Protection**
- All settings stored locally in the browser only
- No user data collected
- No information sent to any servers
- Open source and transparent, code is reviewable

## Development Roadmap

- [ ] Add keyboard shortcuts
- [ ] Provide multiple preset styles
- [ ] Support Firefox
- [ ] Support Safari
- [ ] Add link statistics
- [ ] Support export/import settings

## Contributing

Issues and Pull Requests are welcome!

## License

MIT License

## Version History

**v1.0.0** (2024)
- ✨ Initial release
- Basic link marking functionality
- Whitelist/blacklist support
- 🎨 Quick preset color selection (blue, green, purple, orange, red)
- 🔍 Support for identifying all `<a>` elements (including links without href)
- 🚀 Zero-refresh settings updates
- 🌐 Bilingual support (English/Chinese)

