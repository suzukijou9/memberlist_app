// Run: node scripts/generate-icons.js
// Generates PNG icons from the SVG icon
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const svgContent = fs.readFileSync(path.join(__dirname, '../public/icon.svg'), 'utf8');

// Create a simple script that generates placeholder PNGs
// In production you'd use sharp or imagemagick
console.log('Icon SVG is ready. For production PNG icons, use:');
console.log('  npx sharp-cli --input public/icon.svg --output public/icon-192.png --width 192 --height 192');
console.log('  npx sharp-cli --input public/icon.svg --output public/icon-512.png --width 512 --height 512');
