#!/usr/bin/env node

/**
 * Conference Brochure PDF Generator
 * 
 * This script uses Puppeteer to generate high-quality PDFs of all pages
 * in the NICArb Annual Conference brochure.
 * 
 * Usage:
 *   node generate-brochure-pages.js [options]
 * 
 * Options:
 *   --url <url>        URL of the brochure (default: http://localhost:3000)
 *   --output <dir>     Output directory (default: ./brochure-pages)
 *   --combined         Generate a single combined PDF
 *   --start <number>   Start page number (default: 1)
 *   --end <number>     End page number (default: auto-detect)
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
const hasFlag = (flag) => args.includes(flag);

const config = {
  url: getArg('--url', 'http://localhost:3000'),
  outputDir: getArg('--output', './brochure-pages'),
  combined: hasFlag('--combined'),
  startPage: parseInt(getArg('--start', '1')),
  endPage: getArg('--end', null) ? parseInt(getArg('--end', null)) : null,
};

// PDF generation options for A4 size with high quality
const pdfOptions = {
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
};

/**
 * Wait for all images and fonts to load
 */
async function waitForPageLoad(page) {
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
    await new Promise(resolve => setTimeout(resolve, 1000));
  });
}

/**
 * Get the total number of pages in the brochure
 */
async function getTotalPages(page) {
  return await page.evaluate(() => {
    // The brochure uses a Page component that creates divs with specific styling
    // Look for elements that match the page structure
    const pages = document.querySelectorAll('.min-h-screen > div > div');
    console.log('Found page elements:', pages.length);
    return pages.length;
  });
}

/**
 * Scroll through the entire page to trigger lazy loading
 */
async function scrollToLoadAll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 100);
    });
  });
}

/**
 * Generate PDF for a single page
 */
async function generatePagePDF(page, pageNumber, outputPath) {
  console.log(`📄 Generating page ${pageNumber}...`);
  
  try {
    // Scroll to the specific page if needed
    await page.evaluate((pageNum) => {
      const pageElement = document.querySelector(`[data-page="${pageNum}"]`) ||
                         document.querySelectorAll('.page')[pageNum - 1];
      if (pageElement) {
        pageElement.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }, pageNumber);

    // Wait for content to load
    await waitForPageLoad(page);

    // Generate PDF
    const pdfBuffer = await page.pdf({
      ...pdfOptions,
      path: outputPath,
    });

    console.log(`✅ Page ${pageNumber} saved to ${outputPath}`);
    return true;
  } catch (error) {
    console.error(`❌ Error generating page ${pageNumber}:`, error.message);
    return false;
  }
}

/**
 * Generate all brochure pages
 */
async function generateAllPages() {
  console.log('🚀 Starting Conference Brochure PDF Generation...\n');
  console.log(`📍 URL: ${config.url}`);
  console.log(`📁 Output Directory: ${config.outputDir}`);
  console.log(`📑 Combined PDF: ${config.combined ? 'Yes' : 'No'}\n`);

  // Create output directory
  if (!fs.existsSync(config.outputDir)) {
    fs.mkdirSync(config.outputDir, { recursive: true });
    console.log(`✅ Created output directory: ${config.outputDir}\n`);
  }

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
      ],
    });

    const page = await browser.newPage();
    
    // Set viewport to A4 size (595x842 points at 72 DPI)
    await page.setViewport({
      width: 794,  // A4 width at 96 DPI
      height: 1123, // A4 height at 96 DPI
      deviceScaleFactor: 2, // High resolution
    });

    console.log('✅ Browser launched\n');

    // Navigate to brochure
    console.log(`🔗 Navigating to ${config.url}...`);
    await page.goto(config.url, {
      waitUntil: 'networkidle0',
      timeout: 60000,
    });
    console.log('✅ Page loaded\n');

    // Scroll to load all content
    console.log('📜 Scrolling to load all content...');
    await scrollToLoadAll(page);
    console.log('✅ All content loaded\n');

    // Wait for initial load
    await waitForPageLoad(page);

    // Detect total pages if not specified
    let totalPages = config.endPage;
    if (!totalPages) {
      totalPages = await getTotalPages(page);
      console.log(`🔍 Detected ${totalPages} pages in brochure\n`);
    }

    // Adjust for start/end page
    const startPage = config.startPage || 1;
    const endPage = totalPages;

    console.log(`📊 Generating pages ${startPage} to ${endPage}...\n`);

    // Generate individual page PDFs
    const generatedPages = [];
    for (let pageNum = startPage; pageNum <= endPage; pageNum++) {
      const outputPath = path.join(
        config.outputDir,
        `page-${String(pageNum).padStart(2, '0')}.pdf`
      );
      
      const success = await generatePagePDF(page, pageNum, outputPath);
      if (success) {
        generatedPages.push(outputPath);
      }
      
      // Small delay between pages
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log(`\n✅ Generated ${generatedPages.length} pages successfully!`);

    // Generate combined PDF if requested
    if (config.combined && generatedPages.length > 0) {
      console.log('\n📚 Generating combined PDF...');
      
      // For combined PDF, we'll use Puppeteer to print the entire page
      const combinedPath = path.join(config.outputDir, 'conference-brochure-complete.pdf');
      
      await page.pdf({
        ...pdfOptions,
        path: combinedPath,
      });
      
      console.log(`✅ Combined PDF saved to ${combinedPath}`);
    }

    console.log('\n🎉 PDF generation complete!');
    console.log(`📁 Output location: ${path.resolve(config.outputDir)}`);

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
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   NICArb Conference Brochure PDF Generator                 ║');
  console.log('║   Powered by Puppeteer                                     ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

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

  await generateAllPages();
}

// Run the script
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
