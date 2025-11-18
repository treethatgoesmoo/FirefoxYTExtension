#!/bin/bash
# Generate placeholder icons using ImageMagick (if available)
# If ImageMagick is not available, users can replace these with custom icons

if command -v convert &> /dev/null; then
  # Create 48x48 icon
  convert -size 48x48 xc:red \
    -gravity center \
    -pointsize 32 -fill white -annotate +0+0 "YT" \
    icon-48.png

  # Create 96x96 icon
  convert -size 96x96 xc:red \
    -gravity center \
    -pointsize 64 -fill white -annotate +0+0 "YT" \
    icon-96.png

  echo "Icons generated successfully"
else
  echo "ImageMagick not found. Please create icon-48.png and icon-96.png manually."
fi
