// Configuration constants
const CONFIG = {
    IMAGE_SAMPLING: {
        SAMPLE_POINTS_COUNT: 5,
        SAMPLE_AREA_SIZE: 11,
        RADIUS_MULTIPLIER: 0.35,
        RANGE_STEP: 2,
        RANGE_OFFSET: 10
    },
    BADGE_SIZING: {
        FONT_SIZE_MULTIPLIER: 0.05,
        MIN_FONT_SIZE: 8,
        MAX_FONT_SIZE: 13,
        PADDING_MULTIPLIER: 0.35,
        OFFSET_MULTIPLIER: 0.02,
        MIN_OFFSET: 3,
        SMALL_IMAGE_THRESHOLD: 200,
        DEFAULT_IMAGE_WIDTH: 200
    },
    COLOR_FILTERING: {
        LIGHT_THRESHOLD: 245,
        GRAY_THRESHOLD: 235,
        GRAY_TOLERANCE: 10
    },
    IMAGE_FILTERING: {
        MIN_WIDTH: 80,
        MIN_HEIGHT: 80
    },
    TIMING: {
        INIT_DELAY: 1000,
        DEBOUNCE_DELAY: 1000
    }
};

const colorSeasons = {

    'Winter-Dark': {
        name: 'Dark Winter',
        colors: [
            // Neutrals
            [0, 0, 0],        // Pure black
            [38, 38, 38],     // Charcoal
            [64, 64, 64],     // Dark gray
            [89, 89, 89],     // Medium gray
            [51, 25, 0],      // Dark brown

            // Navy and dark blues
            [0, 0, 51],       // Midnight navy
            [25, 25, 64],     // Dark navy
            [0, 38, 77],      // Deep navy
            [25, 51, 102],    // Navy blue

            // Deep jewel tones
            [102, 0, 51],     // Deep burgundy
            [76, 0, 76],      // Deep purple
            [51, 0, 102],     // Royal purple
            [0, 51, 102],     // Sapphire blue
            [0, 64, 128],     // Royal blue

            // Deep greens
            [0, 51, 0],       // Forest green
            [0, 64, 64],      // Deep teal
            [0, 51, 51],      // Dark teal
            [25, 51, 25],     // Hunter green

            // Deep reds and pinks
            [128, 0, 0],      // Deep red
            [153, 0, 51],     // Crimson
            [128, 0, 64],     // Deep magenta
            [153, 51, 102],   // Deep rose

            // Accent colors
            [204, 204, 0],    // Mustard (accent)
            [255, 255, 255],  // Pure white
            [192, 192, 192]   // Silver
        ]
    },

    'Winter-True': {
        name: 'True Winter',
        colors: [
            // Pure neutrals
            [0, 0, 0],        // Black
            [64, 64, 64],     // Charcoal
            [128, 128, 128],  // Gray
            [192, 192, 192],  // Light gray
            [255, 255, 255],  // Pure white

            // Pure blues
            [0, 0, 128],      // Navy
            [0, 0, 255],      // Pure blue
            [0, 128, 255],    // Bright blue
            [0, 191, 255],    // Sky blue

            // Pure reds and pinks
            [255, 0, 0],      // Pure red
            [255, 0, 128],    // Hot pink
            [255, 20, 147],   // Deep pink
            [219, 112, 147],  // Pale rose

            // Pure purples
            [128, 0, 128],    // Purple
            [148, 0, 211],    // Violet
            [186, 85, 211],   // Medium purple
            [138, 43, 226],   // Blue violet

            // Pure greens
            [0, 128, 0],      // Green
            [0, 255, 0],      // Lime
            [0, 128, 128],    // Teal
            [64, 224, 208],   // Turquoise

            // Yellow accents
            [255, 255, 0],    // Lemon yellow
            [255, 215, 0]     // Gold
        ]
    },

    'Winter-Bright': {
        name: 'Bright Winter',
        colors: [
            // High contrast neutrals
            [0, 0, 0],        // Black
            [255, 255, 255],  // White
            [64, 64, 64],     // Charcoal

            // Electric blues
            [0, 191, 255],    // Electric blue
            [0, 255, 255],    // Cyan
            [30, 144, 255],   // Dodger blue
            [0, 0, 255],      // Pure blue

            // Hot pinks and magentas
            [255, 0, 255],    // Magenta
            [255, 20, 147],   // Hot pink
            [255, 105, 180],  // Bright pink
            [236, 0, 140],    // Shocking pink

            // Vivid purples
            [138, 43, 226],   // Blue violet
            [147, 112, 219],  // Medium purple
            [186, 85, 211],   // Orchid

            // Bright greens
            [0, 255, 127],    // Spring green
            [50, 205, 50],    // Lime green
            [0, 255, 0],      // Electric green
            [64, 224, 208],   // Turquoise

            // Vivid reds
            [255, 0, 0],      // Pure red
            [220, 20, 60],    // Crimson
            [255, 69, 0],     // Red orange

            // Bright yellows
            [255, 255, 0],    // Yellow
            [255, 215, 0]     // Gold
        ]
    },

    'Spring-Light': {
        name: 'Light Spring',
        colors: [
            // Light warm neutrals
            [255, 248, 220],  // Ivory
            [255, 245, 238],  // Seashell
            [250, 240, 230],  // Linen
            [245, 222, 179],  // Wheat
            [210, 180, 140],  // Tan
            [188, 143, 143],  // Rosy brown

            // Soft warm browns
            [222, 184, 135],  // Burlywood
            [205, 133, 63],   // Light brown
            [160, 122, 92],   // Camel

            // Light warm blues
            [176, 224, 230],  // Powder blue
            [173, 216, 230],  // Light blue
            [135, 206, 235],  // Sky blue
            [176, 196, 222],  // Light periwinkle

            // Light warm greens
            [144, 238, 144],  // Light green
            [152, 251, 152],  // Pale green
            [175, 238, 238],  // Pale turquoise
            [127, 255, 212],  // Aquamarine

            // Soft yellows
            [255, 255, 224],  // Light yellow
            [255, 250, 205],  // Lemon chiffon
            [255, 239, 213],  // Papaya
            [255, 228, 181],  // Peach puff

            // Light warm pinks and corals
            [255, 218, 185],  // Peach
            [255, 182, 193],  // Light pink
            [255, 192, 203],  // Pink
            [250, 128, 114],  // Light salmon
            [255, 160, 122],  // Light coral

            // Light purples
            [230, 230, 250],  // Lavender
            [216, 191, 216],  // Thistle
            [221, 160, 221]   // Plum
        ]
    },

    'Spring-True': {
        name: 'True Spring',
        colors: [
            // Warm neutrals
            [255, 248, 220],  // Ivory
            [245, 245, 220],  // Beige
            [210, 180, 140],  // Tan
            [160, 82, 45],    // Sienna
            [139, 69, 19],    // Saddle brown

            // Warm oranges
            [255, 165, 0],    // Orange
            [255, 140, 0],    // Dark orange
            [255, 127, 80],   // Coral
            [255, 99, 71],    // Tomato

            // Warm reds
            [255, 69, 0],     // Orange red
            [255, 0, 0],      // Red
            [220, 20, 60],    // Crimson
            [178, 34, 34],    // Firebrick

            // Golden yellows
            [255, 215, 0],    // Gold
            [255, 223, 0],    // Golden
            [255, 255, 0],    // Yellow
            [240, 230, 140],  // Khaki

            // Warm greens
            [154, 205, 50],   // Yellow green
            [124, 252, 0],    // Lawn green
            [127, 255, 0],    // Chartreuse
            [173, 255, 47],   // Green yellow
            [107, 142, 35],   // Olive drab
            [85, 107, 47],    // Dark olive

            // Warm blues/turquoise
            [64, 224, 208],   // Turquoise
            [72, 209, 204],   // Medium turquoise
            [0, 206, 209],    // Dark turquoise

            // Warm pinks
            [255, 105, 180],  // Hot pink
            [255, 20, 147],   // Deep pink
            [255, 192, 203]   // Pink
        ]
    },

    'Spring-Bright': {
        name: 'Bright Spring',
        colors: [
            // High contrast neutrals
            [255, 255, 255],  // White
            [0, 0, 0],        // Black (small amounts)
            [105, 105, 105],  // Dim gray

            // Bright warm oranges
            [255, 69, 0],     // Red orange
            [255, 140, 0],    // Bright orange
            [255, 165, 0],    // Orange
            [255, 127, 80],   // Bright coral

            // Vivid warm reds
            [255, 0, 0],      // Red
            [220, 20, 60],    // Crimson
            [255, 20, 147],   // Deep pink
            [255, 105, 180],  // Hot pink

            // Bright yellows
            [255, 255, 0],    // Yellow
            [255, 215, 0],    // Gold
            [255, 223, 0],    // Golden yellow

            // Vivid greens
            [0, 255, 0],      // Lime
            [50, 205, 50],    // Lime green
            [124, 252, 0],    // Lawn green
            [127, 255, 0],    // Chartreuse
            [32, 178, 170],   // Light sea green

            // Bright blues
            [0, 191, 255],    // Deep sky blue
            [30, 144, 255],   // Dodger blue
            [0, 255, 255],    // Cyan/aqua
            [64, 224, 208],   // Turquoise

            // Bright purples
            [138, 43, 226],   // Blue violet
            [148, 0, 211],    // Dark violet
            [218, 112, 214],  // Orchid
            [255, 0, 255]     // Magenta
        ]
    },

    'Summer-Light': {
        name: 'Light Summer',
        colors: [
            // Light cool neutrals
            [245, 245, 245],  // White smoke
            [230, 230, 230],  // Light gray
            [211, 211, 211],  // Light gray
            [192, 192, 192],  // Silver
            [169, 169, 169],  // Dark gray

            // Soft cool blues
            [230, 230, 250],  // Lavender
            [176, 196, 222],  // Light steel blue
            [176, 224, 230],  // Powder blue
            [173, 216, 230],  // Light blue
            [135, 206, 235],  // Sky blue
            [135, 206, 250],  // Light sky blue

            // Soft cool pinks
            [255, 228, 225],  // Misty rose
            [255, 192, 203],  // Pink
            [255, 182, 193],  // Light pink
            [219, 112, 147],  // Pale violet red
            [216, 191, 216],  // Thistle

            // Light cool greens
            [240, 255, 240],  // Honeydew
            [245, 255, 250],  // Mint cream
            [224, 255, 255],  // Light cyan
            [175, 238, 238],  // Pale turquoise
            [143, 188, 143],  // Dark sea green

            // Soft yellows (cool)
            [255, 255, 224],  // Light yellow
            [250, 250, 210],  // Light goldenrod
            [255, 250, 205],  // Lemon chiffon

            // Light purples
            [230, 230, 250],  // Lavender
            [216, 191, 216],  // Thistle
            [221, 160, 221],  // Plum
            [186, 85, 211],   // Medium orchid

            // Light aquas
            [175, 238, 238],  // Pale turquoise
            [127, 255, 212],  // Aquamarine
            [176, 224, 230]   // Powder blue
        ]
    },

    'Summer-True': {
        name: 'True Summer',
        colors: [
            // Cool neutrals
            [220, 220, 220],  // Gainsboro
            [192, 192, 192],  // Silver
            [169, 169, 169],  // Dark gray
            [128, 128, 128],  // Gray
            [112, 128, 144],  // Slate gray

            // Cool blues
            [70, 130, 180],   // Steel blue
            [100, 149, 237],  // Cornflower blue
            [65, 105, 225],   // Royal blue
            [106, 90, 205],   // Slate blue
            [123, 104, 238],  // Medium slate blue

            // Cool pinks
            [199, 21, 133],   // Medium violet red
            [219, 112, 147],  // Pale violet red
            [218, 112, 214],  // Orchid
            [221, 160, 221],  // Plum
            [238, 130, 238],  // Violet

            // Cool greens
            [60, 179, 113],   // Medium sea green
            [46, 139, 87],    // Sea green
            [102, 205, 170],  // Medium aquamarine
            [32, 178, 170],   // Light sea green
            [95, 158, 160],   // Cadet blue

            // Soft teals
            [72, 209, 204],   // Medium turquoise
            [64, 224, 208],   // Turquoise
            [0, 206, 209],    // Dark turquoise
            [0, 139, 139],    // Dark cyan

            // Cool purples
            [147, 112, 219],  // Medium purple
            [138, 43, 226],   // Blue violet
            [148, 0, 211],    // Dark violet
            [153, 50, 204],   // Dark orchid

            // Cool rose tones
            [188, 143, 143],  // Rosy brown
            [199, 21, 133],   // Medium violet red
            [176, 48, 96]     // Maroon
        ]
    },

    'Summer-Soft': {
        name: 'Soft Summer',
        colors: [
            // Soft muted neutrals
            [245, 245, 245],  // White smoke
            [220, 220, 220],  // Gainsboro
            [192, 192, 192],  // Silver
            [169, 169, 169],  // Dark gray
            [128, 128, 128],  // Gray
            [112, 128, 144],  // Slate gray
            [119, 136, 153],  // Light slate gray

            // Muted browns (cool)
            [188, 143, 143],  // Rosy brown
            [160, 160, 160],  // Gray brown
            [139, 137, 137],  // Snow gray

            // Muted blues
            [176, 196, 222],  // Light steel blue
            [119, 136, 153],  // Light slate gray
            [112, 128, 144],  // Slate gray
            [106, 90, 205],   // Slate blue
            [100, 149, 237],  // Cornflower blue

            // Muted purples
            [147, 112, 219],  // Medium purple
            [186, 85, 211],   // Medium orchid
            [221, 160, 221],  // Plum
            [216, 191, 216],  // Thistle

            // Muted greens
            [143, 188, 143],  // Dark sea green
            [144, 175, 197],  // Blue gray green
            [152, 179, 168],  // Gray green
            [129, 156, 145],  // Sage green

            // Muted pinks
            [199, 158, 168],  // Dusty rose
            [183, 132, 147],  // Muted rose
            [173, 122, 137],  // Mauve
            [188, 143, 143],  // Rosy brown

            // Muted teals
            [128, 158, 168],  // Dusty teal
            [95, 158, 160],   // Cadet blue
            [96, 144, 144],   // Gray teal

            // Soft yellows
            [207, 207, 196],  // Pale yellow gray
            [199, 199, 175]   // Soft khaki
        ]
    },

    'Autumn-Soft': {
        name: 'Soft Autumn',
        colors: [
            // Soft warm neutrals
            [245, 245, 220],  // Beige
            [235, 235, 210],  // Pale beige
            [222, 184, 135],  // Burlywood
            [210, 180, 140],  // Tan
            [188, 143, 143],  // Rosy brown
            [183, 165, 148],  // Taupe

            // Muted warm browns
            [160, 140, 120],  // Mushroom
            [139, 119, 101],  // Light brown
            [133, 109, 77],   // Camel
            [120, 100, 80],   // Cocoa

            // Soft warm greens
            [143, 151, 121],  // Sage green
            [138, 154, 91],   // Olive green
            [107, 142, 35],   // Olive drab
            [128, 128, 0],    // Olive
            [85, 107, 47],    // Dark olive

            // Muted warm blues
            [119, 136, 153],  // Light slate gray
            [112, 140, 144],  // Teal gray
            [95, 133, 139],   // Dusty blue
            [78, 110, 120],   // Slate blue gray

            // Soft warm reds
            [183, 110, 110],  // Dusty rose
            [167, 94, 94],    // Rosewood
            [150, 75, 75],    // Marsala
            [139, 69, 69],    // Indian red

            // Muted corals/peaches
            [205, 140, 120],  // Dusty peach
            [188, 123, 103],  // Terra cotta
            [171, 106, 86],   // Sienna rose

            // Soft purples (warm)
            [153, 122, 141],  // Mauve taupe
            [136, 105, 124],  // Dusty purple
            [119, 88, 107],   // Plum gray

            // Soft yellows
            [194, 178, 128],  // Khaki
            [177, 161, 111],  // Dark khaki
            [160, 144, 94]    // Brass
        ]
    },

    'Autumn-True': {
        name: 'True Autumn',
        colors: [
            // Warm neutrals
            [245, 245, 220],  // Beige
            [222, 184, 135],  // Burlywood
            [210, 180, 140],  // Tan
            [205, 133, 63],   // Peru
            [160, 82, 45],    // Sienna
            [139, 69, 19],    // Saddle brown

            // Rich browns
            [165, 42, 42],    // Brown
            [128, 0, 0],      // Maroon
            [139, 69, 19],    // Chocolate
            [101, 67, 33],    // Dark brown

            // Warm oranges
            [255, 140, 0],    // Dark orange
            [255, 127, 80],   // Coral
            [255, 99, 71],    // Tomato
            [255, 69, 0],     // Red orange
            [210, 105, 30],   // Chocolate orange

            // Warm reds
            [178, 34, 34],    // Firebrick
            [165, 42, 42],    // Brown red
            [139, 0, 0],      // Dark red
            [128, 0, 0],      // Maroon

            // Golden yellows
            [218, 165, 32],   // Goldenrod
            [184, 134, 11],   // Dark goldenrod
            [189, 183, 107],  // Dark khaki
            [240, 230, 140],  // Khaki

            // Warm greens
            [107, 142, 35],   // Olive drab
            [85, 107, 47],    // Dark olive green
            [128, 128, 0],    // Olive
            [154, 205, 50],   // Yellow green
            [124, 252, 0],    // Lawn green

            // Warm teals
            [0, 128, 128],    // Teal
            [47, 79, 79],     // Dark slate gray
            [46, 139, 87],    // Sea green

            // Warm purples
            [128, 0, 128],    // Purple
            [139, 69, 19],    // Rust
            [153, 50, 204]    // Dark orchid
        ]
    },

    'Autumn-Dark': {
        name: 'Dark Autumn',
        colors: [
            // Deep warm neutrals
            [139, 90, 43],    // Tan brown
            [101, 67, 33],    // Dark brown
            [61, 43, 31],     // Dark chocolate
            [0, 0, 0],        // Black
            [47, 47, 47],     // Charcoal

            // Deep browns
            [92, 51, 23],     // Russet
            [88, 57, 39],     // Dark sienna
            [101, 67, 33],    // Coffee
            [80, 50, 20],     // Dark coffee
            [61, 43, 31],     // Espresso

            // Deep warm reds
            [128, 0, 0],      // Maroon
            [139, 0, 0],      // Dark red
            [115, 0, 0],      // Wine
            [102, 0, 0],      // Burgundy
            [99, 36, 35],     // Brick red

            // Deep oranges
            [204, 85, 0],     // Burnt orange
            [184, 65, 14],    // Rust
            [165, 42, 42],    // Brown orange
            [139, 69, 19],    // Saddle brown

            // Deep warm greens
            [0, 100, 0],      // Dark green
            [34, 139, 34],    // Forest green
            [47, 79, 47],     // Dark olive green
            [85, 107, 47],    // Olive drab
            [25, 51, 25],     // Hunter green

            // Deep teals
            [0, 128, 128],    // Teal
            [47, 79, 79],     // Dark slate gray
            [25, 51, 51],     // Dark teal
            [0, 77, 77],      // Deep teal

            // Deep purples
            [102, 0, 102],    // Deep purple
            [75, 0, 130],     // Indigo
            [72, 61, 139],    // Dark slate blue
            [106, 13, 75],    // Plum

            // Deep golds
            [184, 134, 11],   // Dark goldenrod
            [153, 101, 21],   // Dark gold
            [133, 81, 1]      // Bronze
        ]
    }

}

// console.log(seasons)


//later: inputs color & item? or just item? 
function colorDistance(singleColor, itemColor) {

    const difference = singleColor.map((value, index) => value - itemColor[index])
    const differenceSquared = difference.map((value) => Math.sqrt(value ** 2))
    const finalDistance = differenceSquared.reduce((currentValue, valueTracker) => currentValue + valueTracker, 0)

    return finalDistance

}


//sampling logic separated for better organization
function sampleDominantColor(ctx, canvas) {
    const width = canvas.width;
    const height = canvas.height;

    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;

    // Sample multiple regions for better accuracy
    const colors = [];
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * CONFIG.IMAGE_SAMPLING.RADIUS_MULTIPLIER;

    // Sample points
    const samplePoints = [
      { x: centerX, y: centerY },
      { x: centerX - radius / 3, y: centerY },
      { x: centerX + radius / 3, y: centerY },
      { x: centerX, y: centerY - radius / 3 },
      { x: centerX, y: centerY + radius / 3 }
    ];

    for (const point of samplePoints) {
      const colorCounts = {};

      // Sample area around point
      const sampleSize = CONFIG.IMAGE_SAMPLING.SAMPLE_AREA_SIZE;
      const offset = CONFIG.IMAGE_SAMPLING.RANGE_OFFSET;
      const step = CONFIG.IMAGE_SAMPLING.RANGE_STEP;
      const yRange = Array.from({ length: sampleSize }, (_, i) => -offset + i * step);
      const xRange = Array.from({ length: sampleSize }, (_, i) => -offset + i * step);

      for (const dy of yRange) {
        for (const dx of xRange) {
          const x = Math.round(point.x + dx);
          const y = Math.round(point.y + dy);

          if (x < 0 || x >= width || y < 0 || y >= height) continue;

          const idx = (y * width + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];

          // Skip white/light gray backgrounds
          if (r > CONFIG.COLOR_FILTERING.LIGHT_THRESHOLD && g > CONFIG.COLOR_FILTERING.LIGHT_THRESHOLD && b > CONFIG.COLOR_FILTERING.LIGHT_THRESHOLD) continue;
          if (r > CONFIG.COLOR_FILTERING.GRAY_THRESHOLD && g > CONFIG.COLOR_FILTERING.GRAY_THRESHOLD && b > CONFIG.COLOR_FILTERING.GRAY_THRESHOLD && 
              Math.abs(r - g) < CONFIG.COLOR_FILTERING.GRAY_TOLERANCE && Math.abs(g - b) < CONFIG.COLOR_FILTERING.GRAY_TOLERANCE) continue;

          const colorKey = `${r},${g},${b}`;
          colorCounts[colorKey] = (colorCounts[colorKey] || 0) + 1;
        }
      }

      // Get most common color from this region
      let maxCount = 0;
      let dominantColor = null;

      for (const [color, count] of Object.entries(colorCounts)) {
        if (count > maxCount) {
          maxCount = count;
          dominantColor = color.split(',').map(Number);
        }
      }

      if (dominantColor) {
        colors.push(dominantColor);
      }
    }

    // Average the sampled colors
    if (colors.length === 0) return null;

    let totalR = 0, totalG = 0, totalB = 0;
    for (const color of colors) {
      totalR += color[0];
      totalG += color[1];
      totalB += color[2];
    }

    const avgColor = [
      totalR / colors.length,
      totalG / colors.length,
      totalB / colors.length
    ];

    return avgColor.map(Math.round);
}

//color extracted used for itemColor in colorDistance
function extractColor(clothingItem) {    //given a piece of clothing 
    return new Promise((resolve) => {

        //immediately stop if no src/image url present
        if (!clothingItem.src) {
            resolve(null);
            return;
        }

        chrome.runtime.sendMessage(
            {
                action: 'fetchImage',
                itemImg: clothingItem.src
            },
            response => {
                if (response && response.imageURL) { //response.imageURL
                    const tempImg = new Image();

                    tempImg.onload = () => { //do this stuff to image once tempImg is loaded w/ an image
                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');

                        canvas.width = tempImg.naturalWidth;
                        canvas.height = tempImg.naturalHeight;

                        ctx.drawImage(tempImg, 0, 0, canvas.width, canvas.height);

                        // Use separate sampling function for cleaner code
                        const imageColor = sampleDominantColor(ctx, canvas);

                        // If comprehensive region sampling failed, honestly return null
                        resolve(imageColor);  //result that we ultimately want
                    };

                    tempImg.onerror = () => resolve(null);
                    tempImg.src = response.imageURL; //load image
                } else {
                    resolve(null);
                }
            }
        );
    });
}


// Helper function to check if image is in navigation/header context
function isNavigationImage(img) {
    const excludeClasses = ['navbar', 'site-header', 'main-nav', 'logo', 'site-logo', 'brand-logo', 'menu-item', 'banner-ad', 'promo-banner'];
    const excludeTags = ['HEADER', 'NAV'];
    
    // Check the image itself and traverse up the DOM tree
    let element = img;
    while (element && element !== document.body) {
        // Check tag name
        if (excludeTags.includes(element.tagName)) {
            return true;
        }
        
        // Check class names
        if (element.className && typeof element.className === 'string') {
            const lowerClass = element.className.toLowerCase();
            if (excludeClasses.some(excludeClass => lowerClass.includes(excludeClass))) {
                return true;
            }
        }
        
        // Check data attributes
        if (element.dataset) {
            const dataString = Object.values(element.dataset).join(' ').toLowerCase();
            if (excludeClasses.some(excludeClass => dataString.includes(excludeClass))) {
                return true;
            }
        }
        
        element = element.parentElement;
    }
    
    return false;
}

function findProduct() {

    validSelectors = [
        'img[src*="product"]',
        'img[src*="item"]',
        'img[alt*="clothing"]',
        'img[alt*="dress"]',
        'img[alt*="shirt"]',
        'img[alt*="pants"]',
        'img[alt*="jacket"]',
        'img[alt*="coat"]',
        'img[alt*="sweater"]',
        '[data-testid*="product"] img',
        '[class*="product"] img',
        '[class*="item"] img',
        '[class*="gallery"] img',
        'a[href*="/dp/"] img',
        'a[href*="/product/"] img',
        'a[href*="/p/"] img',
        // H&M specific selectors
        'article img',
        '[class*="ProductItem"] img',
        'img[src*="hm.com"]',
        'img[src*="hmgroup"]',
        '[class*="item-image"] img',
        'a[data-test*="product"] img'
    ];

    validImages = new Set()

    for (const image of validSelectors) {
        const selectImage = document.querySelectorAll(image)

        for (const iImage of selectImage) {
            validImages.add(iImage)
        }
    }

    const validImagesArray = [...validImages];
    
    // Filter out navigation/logo images and small images
    const filteredImages = validImagesArray.filter(img => {
        // Check if in navigation context
        if (isNavigationImage(img)) return false;
        
        // Check minimum size (exclude small logos/icons)
        const imgWidth = img.offsetWidth || img.naturalWidth || 0;
        const imgHeight = img.offsetHeight || img.naturalHeight || 0;
        
        if (imgWidth < CONFIG.IMAGE_FILTERING.MIN_WIDTH || imgHeight < CONFIG.IMAGE_FILTERING.MIN_HEIGHT) {
            return false;
        }
        
        return true;
    });
    
    return filteredImages

}


async function findSeasonColor(item) {

    let minDistance = Infinity;

    const clothingColor = await extractColor(item); //array [R, G, A]
    let determinedSeason = '';


    if (!clothingColor) {
        return null;
    }

    for (const [, season] of Object.entries(colorSeasons)) {
        for (const color of season.colors) {
            const currentDistance = colorDistance(color, clothingColor);
            if (currentDistance < minDistance) {
                minDistance = currentDistance;
                determinedSeason = season.name;

            }
        }
    }
    return determinedSeason
}

//single badge
async function createbadge(clothingItem) {
    try {
        const season = await findSeasonColor(clothingItem);

        if (!season) return;

    // Get container dimensions for responsive sizing (more consistent than image dimensions)
    const container = clothingItem.closest('article, .product, .item') || clothingItem.parentElement;
    const containerWidth = container.offsetWidth || CONFIG.BADGE_SIZING.DEFAULT_IMAGE_WIDTH;
    
    // Calculate responsive font size based on container width
    const fontSize = Math.max(CONFIG.BADGE_SIZING.MIN_FONT_SIZE, 
                             Math.min(CONFIG.BADGE_SIZING.MAX_FONT_SIZE, 
                                     containerWidth * CONFIG.BADGE_SIZING.FONT_SIZE_MULTIPLIER));
    
    // Calculate responsive padding based on font size
    const padding = Math.max(2, fontSize * CONFIG.BADGE_SIZING.PADDING_MULTIPLIER);
    
    // Calculate responsive positioning offset (closer to corner)
    const offset = Math.max(CONFIG.BADGE_SIZING.MIN_OFFSET, 
                           containerWidth * CONFIG.BADGE_SIZING.OFFSET_MULTIPLIER);
    
    // Adaptive positioning: small containers get bottom left, large containers get top left
    const isSmallContainer = containerWidth < CONFIG.BADGE_SIZING.SMALL_IMAGE_THRESHOLD;
    const verticalPos = isSmallContainer ? `bottom: ${offset}px` : `top: ${offset}px`;

    //what badge should look like 
    const badge = document.createElement('div');
    badge.textContent = season;
    badge.className = 'season-badge'; // Add class to identify our badges
    badge.style.cssText = `
          position: absolute;
          ${verticalPos};
          left: ${offset}px;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: ${padding}px ${padding * 1.5}px;
          border-radius: ${fontSize * 0.3}px;
          font-size: ${fontSize}px;
          font-weight: bold;
          z-index: 1000;
          pointer-events: none;
      `;


    //use same container from sizing calculations

    // Check if this container already has a badge (prevents duplicates)
    if (container.querySelector('.season-badge')) {
        return; // Already has a badge, skip
    }

    const currentPosition = getComputedStyle(container).position;
    if (currentPosition === 'static') {
        container.style.position = 'relative'; //set container to relative
    }

    // Add badge to container
    container.appendChild(badge);

    } catch (error) {
        console.error('Error creating badge:', error);
    }
}

//loop & create badges on all items
async function init() {
    try {
        const products = findProduct();  //list of products

        // Process items in parallel for better performance
        const badgePromises = products.map(async (item) => {
            try {
                await createbadge(item);
            } catch (error) {
                console.error('Error creating badge for item:', error);
                // Continue processing other items
            }
        });

        await Promise.all(badgePromises);
        
        // Ensure all badges are visible by default (show all seasons)
        applySeasonFilter('all');
    } catch (error) {
        console.error('Error initializing color analysis:', error);
    }
}

//for initial page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
} else {
    setTimeout(() => init(), CONFIG.TIMING.INIT_DELAY);
}

//following code: for subsequent page scrolling and new pages

let debounceTimer;
const debouncedInit = () => {

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
        init();
    }, CONFIG.TIMING.DEBOUNCE_DELAY);
};

const observer = new MutationObserver(() => debouncedInit()); //MutationObserver, built in browser API aka tool. create a watcher 

observer.observe(document.body, { //tell observe/watcher what to watch out for 
    childList: true,
    subtree: true,
    attributes: false
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    try {
        if (request.action === 'applySeasonFilter') {
            applySeasonFilter(request.filter);
            sendResponse({ success: true });
        } else if (request.action === 'refreshAnalysis') {
            refreshAnalysis();
            sendResponse({ success: true });
        }
    } catch (error) {
        console.error('Error handling popup message:', error);
        sendResponse({ success: false, error: error.message });
    }
    
    return true; // Keep message channel open for async response
});

// Filter badges based on selected season
function applySeasonFilter(selectedSeason) {
    const badges = document.querySelectorAll('.season-badge');
    
    let visibleCount = 0;
    const matchingItems = [];
    
    badges.forEach(badge => {
        const badgeText = badge.textContent.trim();
        
        if (selectedSeason === 'all' || badgeText === selectedSeason) {
            // Show badge
            badge.style.display = 'block';
            badge.style.opacity = '1';
            visibleCount++;
            
            // Add to matching items for navigation (only if badge is in DOM and visible)
            if (selectedSeason !== 'all' && document.contains(badge)) {
                matchingItems.push(badge);
            }
        } else {
            // Hide badge
            badge.style.display = 'none';
        }
    });
    
    // Navigate to matching items if filtering to specific season
    if (selectedSeason !== 'all' && matchingItems.length > 0) {
        navigateToMatchingItems(matchingItems, selectedSeason);
    }
    
    // Update page with filter info
    updateFilterStatus(selectedSeason);
}

// Simple scroll to first matching item (no navigation overlay)
function navigateToMatchingItems(matchingItems, season) {
    if (matchingItems.length === 0) {
        return;
    }
    
    // Just scroll to the first matching item
    const firstItem = matchingItems[0];
    firstItem.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });
}




// Refresh the entire analysis
async function refreshAnalysis() {
    try {
        // Remove existing badges
        const existingBadges = document.querySelectorAll('.season-badge');
        existingBadges.forEach(badge => badge.remove());
        
        // Re-run analysis
        await init();
        
        console.log('Analysis refreshed successfully');
    } catch (error) {
        console.error('Error refreshing analysis:', error);
    }
}

// Update filter status (optional visual feedback)
function updateFilterStatus(filter) {
    // Remove any existing filter status
    const existingStatus = document.querySelector('.season-filter-status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    // Only show status for filtered views
    if (filter !== 'all') {
        const visibleBadges = document.querySelectorAll('.season-badge[style*="display: block"], .season-badge:not([style*="display: none"])');
        
        if (visibleBadges.length === 0) {
            // No items found for this season
            showNoResultsMessage(filter);
        }
    }
}

// Show message when no items match the filter
function showNoResultsMessage(season) {
    // Create a subtle notification
    const notification = document.createElement('div');
    notification.className = 'season-filter-status';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 16px;
        border-radius: 6px;
        font-size: 14px;
        z-index: 10000;
        animation: fadeInOut 3s ease-in-out;
    `;
    notification.textContent = `No ${season} items found on this page`;
    
    // Add fade animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0%, 100% { opacity: 0; transform: translateY(-10px); }
            20%, 80% { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto-remove after animation
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
        if (style.parentNode) {
            style.remove();
        }
    }, 3000);
} 
