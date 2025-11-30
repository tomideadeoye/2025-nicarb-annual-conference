#!/usr/bin/env node

/**
 * Conference Brochure Complete PDF Generator
 * 
 * This script uses Puppeteer to generate a high-quality PDF of the complete
 * NICArb Annual Conference brochure.
 * 
 * Usage:
 *   node generate-complete-brochure.js [options]
 * 
 * Options:
 *   --url <url>        URL of the brochure (default: http://localhost:3000)
 *   --output <file>    Output file path (default: ./conference-brochure.pdf)
 */

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse command line arguments
const args = process.argv.slice(2);
const getArg = (flag, defaultValue) => {
  const index = args.indexOf(flag);
  return index !== -1 && args[index + 1] ? args[index + 1] : defaultValue;
};

const config = {
  url: getArg('--url', 'http://localhost:3000'),
  outputFile: getArg('--output', './conference-brochure.pdf'),
};

/**
 * Wait for all images and fonts to load
 */
async function waitForPageLoad(page) {
  console.log('⏳ Waiting for all content to load...');
  
  await page.evaluate(async () => {
    // Wait for all images to load
    const images = Array.from(document.images);
    await Promise.all(
      images
        .filter(img => !img.complete)
        .map(img => new Promise(resolve => {
          img.onload = img.onerror = resolve;
        }))
    );

    // Wait for fonts to load
    await document.fonts.ready;

    // Additional wait for any animations or transitions
    await new Promise(resolve => setTimeout(resolve, 2000));
  });
  
  console.log('✅ All content loaded');
}

/**
 * Scroll through the entire page to trigger lazy loading
 */
async function scrollToLoadAll(page) {
  console.log('📜 Scrolling through document to load all images...');
  
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 500;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          setTimeout(resolve, 1000);
        }
      }, 100);
    });
  });
  
  console.log('✅ Scrolling complete');
}

/**
 * Generate complete brochure PDF
 */
async function generateBrochurePDF() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   NICArb Conference Brochure PDF Generator                 ║');
  console.log('║   Complete Brochure Edition                                ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  console.log(`📍 URL: ${config.url}`);
  console.log(`📄 Output File: ${config.outputFile}\n`);

  let browser;
  try {
    // Launch browser
    console.log('🌐 Launching browser...');
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-web-security',
        '--font-render-hinting=none',
      ],
    });

    const page = await browser.newPage();
    
    // Set viewport to A4 size for better rendering
    await page.setViewport({
      width: 794,  // A4 width at 96 DPI
      height: 1123, // A4 height at 96 DPI
      deviceScaleFactor: 2, // High resolution for crisp text and images
    });

    console.log('✅ Browser launched\n');

    // Navigate to brochure
    console.log(`🔗 Navigating to ${config.url}...`);
    await page.goto(config.url, {
      waitUntil: 'networkidle0',
      timeout: 120000, // 2 minutes timeout
    });
    console.log('✅ Page loaded\n');

    // Scroll to load all content
    await scrollToLoadAll(page);

    // Wait for all content to be ready
    await waitForPageLoad(page);

    // Additional wait to ensure everything is rendered
    console.log('⏳ Final rendering wait...');
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log('✅ Ready to generate PDF\n');

    // Generate PDF
    console.log('📄 Generating PDF...');
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
      displayHeaderFooter: false,
    });

    // Save PDF
    const outputPath = path.resolve(config.outputFile);
    fs.writeFileSync(outputPath, pdfBuffer);

    const fileSizeMB = (pdfBuffer.length / (1024 * 1024)).toFixed(2);
    
    console.log('✅ PDF generated successfully!\n');
    console.log('📊 PDF Details:');
    console.log(`   Size: ${fileSizeMB} MB`);
    console.log(`   Location: ${outputPath}\n`);

    console.log('🎉 PDF generation complete!');

  } catch (error) {
    console.error('\n❌ Error during PDF generation:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
      console.log('\n🔒 Browser closed');
    }
  }
}

/**
 * Main execution
 */
async function main() {
  // Check if server is running
  try {
    const response = await fetch(config.url);
    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }
  } catch (error) {
    console.error(`❌ Cannot connect to ${config.url}`);
    console.error('💡 Make sure the development server is running:');
    console.error('   npm run dev\n');
    process.exit(1);
  }

  await generateBrochurePDF();
}

// Run the script
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
