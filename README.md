# Color Season Analyzer Chrome Extension

![Color Season Analyzer](icon.png)

Discover your perfect color palette! This Chrome extension automatically analyzes clothing colors on 100+ shopping sites and identifies whether items match Winter, Spring, Summer, or Autumn color seasons to help you shop with confidence.

## 🌈 What is Color Season Analysis?

Color season analysis is a method used by professional stylists to determine which colors complement your natural coloring. The four main seasons are:

- **❄️ Winter**: Deep, bold, high-contrast colors (pure black, bright white, royal blue, deep burgundy)
- **🌸 Spring**: Warm, bright, clear colors (coral, golden yellow, warm greens, bright oranges)  
- **☀️ Summer**: Cool, soft, muted colors (powder blue, lavender, soft pink, sage green)
- **🍂 Autumn**: Warm, rich, earthy colors (rust orange, golden brown, olive green, mustard yellow)

Each season has three subcategories (Light, True/Bright, Dark/Deep) for more precise color matching.

## ✨ Features

- 🎨 **Instant Color Analysis**: Automatically detects and analyzes clothing colors
- 🏷️ **Smart Season Badges**: Displays color season labels on product images
- 🔍 **Advanced Filtering**: Filter products by specific color seasons
- 🛍️ **100+ Supported Sites**: Works on major retailers and fashion websites
- ⚡ **Real-Time Processing**: Lightning-fast analysis with no delays
- 🔒 **Privacy-First**: All processing happens locally - no data sent to servers
- 🎯 **Precise Matching**: Advanced algorithms match colors to professional palettes

## 🛍️ Supported Shopping Sites

The extension works on 100+ popular women's clothing websites including:

### Major Retailers
Amazon, Target, Walmart, Macy's, Nordstrom, Bloomingdale's, Kohl's, JCPenney

### Fashion Giants  
Zara, H&M, ASOS, Forever 21, Gap, Old Navy, Urban Outfitters, Anthropologie

### Designer & Premium
Net-a-Porter, Shopbop, Saks Fifth Avenue, Bergdorf Goodman, Neiman Marcus, SSENSE, Farfetch

### Fast Fashion
SHEIN, Boohoo, Fashion Nova, PrettyLittleThing, Missguided, Nastygal, Romwe

### Activewear
Lululemon, Nike, Adidas, Athleta, Alo Yoga, Outdoor Voices, Girlfriend Collective

### Contemporary Brands
Free People, Revolve, Reformation, Everlane, Madewell, J.Crew, Banana Republic

### Specialty Sites
Etsy, Poshmark, ThredUp, The RealReal, Vestiaire Collective, Rent the Runway

*And many more! See the full list in manifest.json*

## 🚀 Installation

### From Chrome Web Store (Recommended)
1. Visit the [Chrome Web Store](https://chrome.google.com/webstore) 
2. Search for "Color Season Analyzer"
3. Click "Add to Chrome"
4. Confirm installation

### Manual Installation (Development)
1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension folder
5. The extension icon will appear in your browser toolbar

## 📖 How to Use

### Basic Usage
1. **Install the extension** and visit any supported shopping website
2. **Browse products** - color season badges will automatically appear on clothing images
3. **Click the extension icon** in your browser toolbar to open the control panel
4. **Filter by season** - select specific color seasons to show only matching items
5. **Shop with confidence** knowing which colors complement your natural coloring

### Understanding the Badges

The extension displays badges on product images showing the detected color season:

- **Winter Seasons**: Dark Winter, True Winter, Bright Winter
- **Spring Seasons**: Light Spring, True Spring, Bright Spring  
- **Summer Seasons**: Light Summer, True Summer, Soft Summer
- **Autumn Seasons**: Soft Autumn, True Autumn, Dark Autumn

### Filtering Options

Use the popup interface to:
- **Show All Seasons**: Display all products (default)
- **Filter by Season**: Show only items matching specific color seasons
- **Refresh Analysis**: Re-analyze the current page

## 🔧 Technical Details

### Architecture
- **Manifest V3**: Uses the latest Chrome extension format
- **Content Scripts**: Analyze product images on shopping sites
- **Background Service Worker**: Handles secure image fetching
- **Local Processing**: All color analysis happens in your browser

### Security Features
- **Domain Validation**: Only processes images from approved shopping sites
- **Content Security Policy**: Prevents unauthorized code execution
- **Local Storage Only**: User preferences stored locally, not transmitted
- **No External Servers**: All processing happens in your browser

### Performance
- **Lightweight**: Minimal impact on browsing speed
- **Efficient Algorithms**: Optimized color sampling and analysis
- **Responsive Design**: Works on desktop and mobile browser views

## 🔒 Privacy Policy

Your privacy is our top priority:

- ✅ **No Personal Data Collection**: We don't collect names, emails, or personal info
- ✅ **No Browsing History**: We don't track or store your browsing history  
- ✅ **Local Processing Only**: All color analysis happens in your browser
- ✅ **No External Servers**: No data is sent to external services
- ✅ **Secure Storage**: Only your filter preferences are saved locally

For complete privacy details, see [PRIVACY_POLICY.md](PRIVACY_POLICY.md).

## 🛠️ Development

### Prerequisites
- Chrome browser (or Chromium-based browser)
- Basic understanding of JavaScript and Chrome extension development

### File Structure
```
color-season-analyzer/
├── manifest.json          # Extension configuration
├── content.js             # Main color analysis logic
├── background.js          # Service worker for image fetching
├── popup.html             # Extension popup interface
├── popup.js               # Popup functionality
├── icon.png               # Extension icon
├── README.md              # This file
├── PRIVACY_POLICY.md      # Privacy policy
└── STORE_DESCRIPTION.md   # Chrome Web Store description
```

### Key Components

#### Color Analysis Engine (`content.js`)
- Samples multiple points on clothing images
- Calculates color distances using Euclidean distance
- Matches colors to professional color season palettes
- Creates and positions season badges

#### Image Fetching (`background.js`)
- Securely fetches product images for analysis
- Validates image sources against approved domains
- Prevents SSRF attacks through domain whitelisting

#### User Interface (`popup.html/js`)
- Season filtering controls
- User preference management
- Status updates and error handling

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Reporting Issues
- Use GitHub Issues for bug reports
- Include browser version and steps to reproduce
- Provide screenshots if helpful

## 📝 Changelog

### Version 1.0.0
- Initial release
- Support for 100+ shopping websites
- 12 color season analysis (4 main seasons × 3 subcategories)
- Real-time color analysis and filtering
- Privacy-focused local processing

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Color theory principles based on professional color analysis methods
- Thanks to the fashion and styling communities for color season knowledge
- Chrome extension development community for best practices

## 📞 Support

- **GitHub Issues**: [Report bugs or request features](https://github.com/yourusername/color-season-analyzer/issues)
- **Chrome Web Store**: Leave reviews and feedback
- **Email**: [Your support email if applicable]

---

**Start discovering your perfect color palette today!** 🌈✨