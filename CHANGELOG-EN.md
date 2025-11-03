# Version Changelog / 版本更新日志

## v1.0.0 (2024) - Current Version

### Complete Feature List

#### Phase 1: Basic Features
- ✨ Basic link marking functionality
- 🎨 Mark links with eye-catching colors and underlines
- 🔄 Real-time monitoring of dynamically added links
- ⚡ High performance, no impact on page loading speed

#### Phase 2: Enhanced Features
- 🎚️ Custom mark color
- 🌐 Support for global/whitelist/blacklist modes
- 🔒 Automatic settings save and sync
- 📱 Clean and beautiful popup interface

#### Phase 3: User Requirement Optimization
- 🎨 Quick preset color selection (blue, green, purple, orange)
- 🚀 Zero-refresh updates (switch settings without refreshing pages)
- 🔍 Support for identifying all `<a>` elements (including links without href attributes)
- 🔧 Fixed link recognition issues caused by regex
- 🔧 Support for recognizing pure domain format links (e.g., stitch.withgoogle.com)

#### Phase 4: Internationalization
- 🌍 Bilingual interface support (English/Chinese)
- 🌍 Default English interface
- 🌍 One-click language switching

#### Phase 5: Icon Optimization
- 🎨 Custom icon: letter a + underline
- 🎨 Added red preset color
- 🔧 Optimized icon display

#### Phase 6: Documentation
- 📚 Complete bilingual README documents
- 📚 Bilingual installation guides
- 📚 Bilingual test page

### Technical Features

- **Manifest V3**: Latest browser extension standard
- **Vanilla JavaScript**: No additional frameworks
- **Chrome Storage API**: Settings synchronization
- **MutationObserver**: DOM change monitoring
- **Zero-refresh updates**: Real-time updates using message passing

### Compatibility

- ✅ Chrome 88+
- ✅ Edge 88+
- ⚠️ Firefox (needs adaptation)
- ⚠️ Safari (needs adaptation)

