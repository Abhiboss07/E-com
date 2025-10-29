# Product Seeding Scripts

## Overview
This directory contains scripts to populate the database with products.

## Available Scripts

### seedMoreProducts.js
Seeds the database with 40+ diverse products across multiple categories:

**Categories:**
- **Electronics** (8 products): Laptops, headphones, TVs, cameras, tablets, mice, keyboards, SSDs
- **Fashion** (6 products): Jackets, bags, t-shirts, pants, sunglasses, coats
- **Home & Kitchen** (6 products): Cookware, vacuum cleaners, pillows, lamps, air purifiers, cutting boards
- **Sports & Fitness** (5 products): Yoga mats, dumbbells, resistance bands, fitness watches, shaker bottles
- **Books & Media** (2 products): E-readers, speakers
- **Toys & Games** (2 products): LEGO sets, board games
- **Beauty & Personal Care** (3 products): Electric toothbrushes, hair dryers, skincare sets
- **Office Supplies** (3 products): Office chairs, standing desks, presentation remotes

## How to Run

### From backend directory:
```bash
npm run seed
```

### Or directly:
```bash
node scripts/seedMoreProducts.js
```

## Features
- ✅ Checks for existing products before adding (no duplicates)
- ✅ Provides detailed console output
- ✅ Shows summary of added/skipped products
- ✅ Automatically closes database connection when done

## Product Details
Each product includes:
- Unique ID
- Name and description
- Price
- Category
- Image URL (from Unsplash)
- Rating (rate and count)
- Stock quantity

## Notes
- The script will skip products that already exist in the database
- All products have realistic stock levels (12-200 units)
- Ratings range from 4.3 to 4.9 stars
- Images are sourced from Unsplash for high quality
