# Pond Life Pottery - Standalone Website

A fun, whimsical pottery website with pond/spring theme, featuring animated frogs, goldfish, dragonflies, lily pads, and floating pottery vases. Built with vanilla HTML, CSS, and JavaScript.

## Features

- 🐸 Animated frogs hopping on lily pads
- 🐟 Swimming goldfish with flowing tails
- 🦋 Fluttering dragonflies
- 🏺 Floating pottery vases
- 💧 Water ripple effects
- 🎨 Brutalist meets Gen Z design aesthetic
- 🎭 Smooth scroll animations
- ✨ Interactive hover effects on pottery items
- 📱 Fully responsive design

## File Structure

```
standalone/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Interactive JavaScript
└── README.md       # This file
```

## How to Use

### Option 1: Direct Browser Opening
1. Download all files (index.html, styles.css, script.js)
2. Keep them in the same folder
3. Double-click `index.html` to open in your browser

### Option 2: Local Web Server (Recommended)
If you have Python installed:

```bash
# Navigate to the standalone folder
cd standalone

# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

Or with Node.js:
```bash
# Install http-server globally
npm install -g http-server

# Run in the standalone folder
http-server

# Open http://localhost:8080 in your browser
```

### Option 3: VS Code Live Server
1. Open the folder in VS Code
2. Install the "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"

## Customization

### Colors
The color palette is defined in CSS variables. Main colors:
- **Green**: `#10b981`, `#059669`, `#047857`
- **Orange**: `#f97316`, `#ea580c`
- **White**: `#ffffff`

To change colors, search for these hex values in `styles.css`.

### Animations
All animations are in `styles.css`:
- **@keyframes frogHop** - Frog jumping animation
- **@keyframes fishSwim** - Goldfish swimming
- **@keyframes dragonflyFly** - Dragonfly flight pattern
- **@keyframes vaseFloat** - Floating pottery vases
- **@keyframes lilyFloat** - Lily pad floating
- **@keyframes rippleExpand** - Water ripples

Adjust `animation-duration` values to make them faster or slower.

### Adding More Creatures
In `index.html`, copy any creature element and paste it with new position values:

```html
<!-- Example: Add a new frog -->
<div class="frog" style="left: 50%; top: 50%;" data-delay="1.5"></div>

<!-- Example: Add a new goldfish -->
<div class="goldfish" style="left: 60%; top: 40%;" data-delay="2" data-direction="1"></div>

<!-- Example: Add a new vase -->
<div class="pottery-vase vase-type-2" style="left: 70%; top: 30%;" data-delay="1.2"></div>
```

- `left` and `top` are percentage values (0-100%)
- `data-delay` controls when the animation starts (in seconds)
- For goldfish: `data-direction="1"` swims right, `-1` swims left

### Pottery Items
Update pottery images and text in the `.pottery-card` sections in `index.html`:

```html
<div class="pottery-card" data-index="0">
    <div class="pottery-image">
        <img src="YOUR_IMAGE_URL" alt="Your Product Name">
        <div class="price-tag">$XX</div>
        ...
    </div>
    <div class="pottery-info">
        <h3>Your Product Name</h3>
        ...
    </div>
</div>
```

### Images
Replace the Unsplash image URLs with your own:
- Hero background
- Pottery product images
- Story section images

## Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Optional Enhancements

In `script.js`, there are commented-out functions for extra features:

```javascript
// Uncomment these lines at the bottom of script.js
addRandomSwimming();        // Makes goldfish swim randomly
addRandomDragonflyPaths();  // Makes dragonflies fly in random patterns
```

## Performance Notes

The site uses CSS animations which are hardware-accelerated and perform well. If you experience lag:
1. Reduce the number of animated creatures
2. Increase animation durations (slower = less CPU)
3. Remove the parallax scroll effect in `script.js`

## Credits

- Images: Unsplash (replace with your own)
- Icons: Hand-coded SVG
- Animations: Pure CSS
- Color palette: Custom brutalist/Gen Z inspired

## License

Free to use and modify for your own projects!

---

**Need help?** Check the console in browser DevTools (F12) for any error messages.

Enjoy your whimsical pottery website! 🐸🏺✨
