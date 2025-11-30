#!/bin/bash

# NICArb Conference Brochure PDF Generator
# This script helps you generate PDFs of the conference brochure

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   NICArb Conference Brochure PDF Generator                 ║${NC}"
echo -e "${BLUE}║   Powered by Puppeteer                                     ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if dev server is running
echo -e "${YELLOW}Checking if development server is running...${NC}"
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Development server is running${NC}"
else
    echo -e "${RED}✗ Development server is not running${NC}"
    echo -e "${YELLOW}Starting development server...${NC}"
    echo ""
    echo -e "${BLUE}Please run this command in a separate terminal:${NC}"
    echo -e "  ${GREEN}npm run dev${NC}"
    echo ""
    echo -e "${YELLOW}Then run this script again.${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}Select an option:${NC}"
echo "  1) Generate complete brochure PDF (all pages combined)"
echo "  2) Generate individual page PDFs"
echo "  3) Generate both combined and individual PDFs"
echo ""
read -p "Enter your choice (1-3): " choice

case $choice in
    1)
        echo -e "${GREEN}Generating complete brochure PDF...${NC}"
        node generate-brochure-pages.js --combined
        ;;
    2)
        echo -e "${GREEN}Generating individual page PDFs...${NC}"
        node generate-brochure-pages.js
        ;;
    3)
        echo -e "${GREEN}Generating both combined and individual PDFs...${NC}"
        node generate-brochure-pages.js --combined
        ;;
    *)
        echo -e "${RED}Invalid choice. Exiting.${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}✓ PDF generation complete!${NC}"
echo -e "${BLUE}Output directory: ./brochure-pages${NC}"
echo ""
