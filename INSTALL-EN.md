# Installation Guide

## Chrome / Edge Browser Installation Steps

### 1. Prepare Files
Make sure you have downloaded or cloned the entire project folder to your local machine.

### 2. Open Extension Management Page

**Chrome Browser:**
- Type `chrome://extensions/` in the address bar and press Enter
- Or click the three-dot menu in the top right → More tools → Extensions

**Edge Browser:**
- Type `edge://extensions/` in the address bar and press Enter
- Or click the three-dot menu in the top right → Extensions

### 3. Enable Developer Mode
In the top right corner of the extensions management page, turn on the "Developer mode" toggle.

### 4. Load Extension
1. Click the "Load unpacked" button (Chrome) or "Load unpacked" button (Edge)
2. In the file picker, browse and select the `link-marker` project folder
3. Click "Select Folder" or "Select"

### 5. Confirm Installation
The extension should appear in the extensions list with the name "Link Marker".

### 6. Test Extension
1. Find the Link Marker icon in the browser toolbar
2. Click the icon to open the control panel
3. Visit any webpage, you should see the links being marked
4. Or open the `test-page.html` file in the project to view test results

## Verify Installation

### Checklist
- [ ] Extension appears in the extensions list
- [ ] Link Marker icon is visible in the browser toolbar
- [ ] Clicking the icon opens the control panel
- [ ] Links on web pages have colored markers and underlines
- [ ] Toggle in the control panel works properly

### Common Issues

**Q: Can't see the icon?**
A: Click the extension icon management button in the browser toolbar (puzzle icon), and make sure Link Marker is pinned.

**Q: Links are not being marked?**
A: 
1. Check if the "Enable Marking" toggle in the popup is turned on
2. Check if the current website is excluded in blacklist mode
3. Refresh the page and try again

**Q: Error "Manifest file is missing or unreadable"?**
A: Make sure the `manifest.json` file is in the project root directory and properly formatted.

**Q: Color doesn't update?**
A: Refresh the page and the color settings will be applied correctly.

**Q: Whitelist/blacklist not working?**
A: After adding domains, settings apply instantly without page refresh.

## Uninstall

If you no longer need this extension:
1. Go to the extensions management page
2. Find "Link Marker"
3. Click the "Remove" button

All settings saved in the browser will be cleared.

## Update

If there's a new version:
1. Download or update the project files
2. Click the "Reload" button (refresh icon) in the extensions management page
3. The extension will automatically apply the new version

## Developer Mode Notice

Extensions installed in developer mode will show warnings, which is normal. It will:
- ⚠️ Display developer version warnings
- 🔄 Require manual reload after each browser restart
- 🐛 Allow console debugging information viewing

If you want the extension to work like the official version, you need to package and publish it to the Chrome Web Store.

## Need Help?

If you encounter issues:
1. Check if there are any error messages in the browser console
2. Check if there are any warnings in the extensions management page
3. Confirm you're using a supported browser version
4. Visit the project page to submit an Issue

