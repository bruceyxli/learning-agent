#!/bin/bash
# Build script for Vercel: syncs vault content into Quartz, then builds

set -e

SITE_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(dirname "$SITE_DIR")"

echo "Syncing content from vault..."
rm -rf "$SITE_DIR/content"
mkdir -p "$SITE_DIR/content"

# Copy global Home as index
cp "$ROOT_DIR/Home.md" "$SITE_DIR/content/index.md"

# Copy Neuroscience61
if [ -d "$ROOT_DIR/Neuroscience61/notes" ]; then
  mkdir -p "$SITE_DIR/content/Neuroscience61/notes"
  mkdir -p "$SITE_DIR/content/Neuroscience61/concepts"
  cp "$ROOT_DIR/Neuroscience61/notes/"*.md "$SITE_DIR/content/Neuroscience61/notes/"
  cp -r "$ROOT_DIR/Neuroscience61/notes/images" "$SITE_DIR/content/Neuroscience61/notes/"
  [ -d "$ROOT_DIR/Neuroscience61/concepts" ] && cp "$ROOT_DIR/Neuroscience61/concepts/"*.md "$SITE_DIR/content/Neuroscience61/concepts/"
  [ -f "$ROOT_DIR/Neuroscience61/README.md" ] && cp "$ROOT_DIR/Neuroscience61/README.md" "$SITE_DIR/content/Neuroscience61/"
fi

# CS186 and CS164 are shadowed for now — uncomment when ready
# # Copy CS186
# if [ -d "$ROOT_DIR/CS186/notes" ] && ls "$ROOT_DIR/CS186/notes/"*.md >/dev/null 2>&1; then
#   mkdir -p "$SITE_DIR/content/CS186/notes"
#   cp "$ROOT_DIR/CS186/notes/"*.md "$SITE_DIR/content/CS186/notes/"
#   [ -d "$ROOT_DIR/CS186/notes/images" ] && cp -r "$ROOT_DIR/CS186/notes/images" "$SITE_DIR/content/CS186/notes/"
#   [ -f "$ROOT_DIR/CS186/README.md" ] && cp "$ROOT_DIR/CS186/README.md" "$SITE_DIR/content/CS186/"
# fi

# # Copy CS164
# if [ -d "$ROOT_DIR/CS164/notes" ] && ls "$ROOT_DIR/CS164/notes/"*.md >/dev/null 2>&1; then
#   mkdir -p "$SITE_DIR/content/CS164/notes"
#   cp "$ROOT_DIR/CS164/notes/"*.md "$SITE_DIR/content/CS164/notes/"
#   [ -d "$ROOT_DIR/CS164/notes/images" ] && cp -r "$ROOT_DIR/CS164/notes/images" "$SITE_DIR/content/CS164/notes/"
#   [ -f "$ROOT_DIR/CS164/README.md" ] && cp "$ROOT_DIR/CS164/README.md" "$SITE_DIR/content/CS164/"
# fi

echo "Content synced. Building Quartz..."
cd "$SITE_DIR"
npm install
npx quartz build

echo "Build complete!"
