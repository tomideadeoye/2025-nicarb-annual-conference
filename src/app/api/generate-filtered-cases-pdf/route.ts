import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { PDFDocument } from 'pdf-lib';
import fs from 'fs';
import path from 'path';
import { CaseData } from '../../../data/all-cases';

interface AppliedFilters {
  risk: string;
  section: string;
  category: string;
  status: string;
  monetaryRange: string;
  searchQuery: string;
  totalCases: number;
}

// Helper function to normalize risk levels
const normalizeRiskLevel = (risk: string): string => {
  const normalizedRisk = risk?.toLowerCase()?.trim();
  // Treat these equivalent values as "Uncertain"
  if (['inconclusive', 'to be confirmed', 'unascertained', 'n/a', 'uncertain'].includes(normalizedRisk)) {
    return 'Uncertain';
  }
  // Treat these equivalent values as "Medium"
  if (['medium - high', 'medium to high', 'medium-high'].includes(normalizedRisk)) {
    return 'Medium';
  }
  return risk || 'N/A';
};

// Helper function to render case details as HTML
const renderCaseDetailsHTML = (caseItem: CaseData) => {
  // Extract common fields with fallbacks for different data structures
  const caseId = caseItem.CaseID || caseItem.id || 'N/A';
  const suitNo = caseItem.SuitNo || caseItem.suitNo || 'N/A';
  const appealNo = (caseItem as unknown as { AppealNo?: string }).AppealNo || 'N/A';
  const parties = caseItem.Parties || caseItem.parties || 'N/A';
  const causeOfAction = caseItem.CauseOfAction || caseItem.causeOfAction || 'N/A';
  const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0;
  const currency = caseItem.Currency || caseItem.currency || 'N/A';
  const court = caseItem.Court || caseItem.court || 'N/A';
  const status = caseItem.CaseStatus || caseItem.caseStatus || 'N/A';
  const rawRisk = caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A';
  const risk = normalizeRiskLevel(rawRisk);
  const externalCounsel = caseItem.externalCounsel || (caseItem as unknown as { ExternalCounsel?: string }).ExternalCounsel || 'N/A';

  // Determine section name for display
  let sectionName = '';
  switch (caseItem.section) {
    case 'high-claim-cases':
      sectionName = 'High Claim Cases';
      break;
    case 'matters-against':
      sectionName = 'Matters Against Bank';
      break;
    case 'matters-against-101':
      sectionName = 'Matters Against Bank (101+)';
      break;
    case 'cases-by-bank':
      sectionName = 'Cases By Bank';
      break;
    case 'appeals':
      sectionName = 'Appeals';
      break;
    default:
      sectionName = caseItem.section ? String(caseItem.section) : '';
  }

  // Get all properties of the case item to display additional details
  const additionalDetails = Object.entries(caseItem).filter(([key]) =>
    !['CaseID', 'id', 'suitNo', 'SuitNo', 'parties', 'Parties', 'causeOfAction',
      'CauseOfAction', 'claimsMonetary', 'ClaimantMonetaryClaim', 'currency',
      'Currency', 'claimsCurrency', 'court', 'Court', 'caseStatus', 'CaseStatus', 'riskAssessment',
      'RiskAssessment', 'ReportSection', 'uniqueId', 'section', 'externalCounsel', 'ExternalCounsel'].includes(key)
  );

  // Format additional details
  const additionalDetailsHTML = additionalDetails
    .filter(([key, value]) =>
      value !== null &&
      value !== undefined &&
      value !== 'null' &&
      value !== 'N/A' &&
      value !== ''
    )
    .map(([key, value]) => {
      // Check if the key contains 'Monetary' or 'Counterclaim' to apply currency formatting
      const isMonetaryValue = key.toLowerCase().includes('monetary') ||
                              key.toLowerCase().includes('counterclaim') ||
                              key.toLowerCase().includes('claim');

      // Format monetary values with commas and 2 decimal places
      let displayValue = String(value);
      if (isMonetaryValue && typeof value === 'number' && !isNaN(value)) {
        // Find currency for this case
        const currency = (caseItem as unknown as { Currency?: string }).Currency || (caseItem as unknown as { currency?: string }).currency || '₦';
        displayValue = `${currency} ${value.toLocaleString('en-NG', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}`;
      } else if (typeof value === 'number' && !isNaN(value)) {
        // Format other numeric values with commas
        displayValue = value.toLocaleString('en-NG', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2
        });
      }

      return `
        <div style="border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; margin-bottom: 4px;">
          <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">${key.replace(/([A-Z])/g, ' $1').trim()}</dt>
          <dd style="margin-top: 2px; font-size: 11px; color: #111827;">${displayValue}</dd>
        </div>
      `;
    })
    .join('');

  const html = `
    <div style="border: 1px solid #e5e7eb; border-radius: 6px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 12px; page-break-inside: avoid;">
      <div style="padding: 12px 16px; border-bottom: 1px solid #e5e7eb;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h1 style="font-size: 16px; font-weight: 700; color: #111827; margin: 0;">Case ${caseId}</h1>
            ${suitNo !== 'N/A' ? `<p style="color: #6b7280; margin: 2px 0; font-size: 11px;">Suit No: ${suitNo}</p>` : ''}
            ${caseItem.section === 'appeals' && appealNo !== 'N/A' ? `<p style="color: #6b7280; margin: 2px 0; font-size: 11px;">Appeal No: ${appealNo}</p>` : ''}
          </div>
          <span style="padding: 2px 8px; border-radius: 9999px; font-size: 10px; font-weight: 500; ${
            risk === 'Low' ? 'background-color: #dcfce7; color: #166534;' :
            risk === 'Medium' ? 'background-color: #fef9c3; color: #854d0e;' :
            risk === 'High' ? 'background-color: #fee2e2; color: #991b1b;' :
            risk === 'Uncertain' ? 'background-color: #fed7aa; color: #9a3412;' :
            'background-color: #f3f4f6; color: #1f2937;'
          }">
            ${risk} Risk
          </span>
        </div>
      </div>

      <div style="padding: 12px 16px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div>
            <h2 style="font-size: 13px; font-weight: 600; color: #111827; margin-bottom: 8px;">Case Information</h2>
            <dl style="display: flex; flex-direction: column; gap: 8px;">
              ${parties !== 'N/A' ? `
                <div>
                  <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Parties</dt>
                  <dd style="margin-top: 2px; font-size: 11px; color: #111827;">${parties}</dd>
                </div>
              ` : ''}
              ${causeOfAction !== 'N/A' ? `
                <div>
                  <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Cause of Action</dt>
                  <dd style="margin-top: 2px; font-size: 11px; color: #111827;">${causeOfAction}</dd>
                </div>
              ` : ''}
              ${monetaryClaim > 0 ? `
                <div>
                  <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Monetary Claim</dt>
                  <dd style="margin-top: 2px; font-size: 11px; color: #111827;">
                    ${currency} ${monetaryClaim.toLocaleString()}
                  </dd>
                </div>
              ` : ''}
            </dl>
          </div>

          <div>
            <h2 style="font-size: 13px; font-weight: 600; color: #111827; margin-bottom: 8px;">Court Information</h2>
            <dl style="display: flex; flex-direction: column; gap: 8px;">
              ${court !== 'N/A' ? `
                <div>
                  <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Court</dt>
                  <dd style="margin-top: 2px; font-size: 11px; color: #111827;">${court}</dd>
                </div>
              ` : ''}
              ${status !== 'N/A' ? `
                <div>
                  <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Status</dt>
                  <dd style="margin-top: 2px; font-size: 11px; color: #111827;">${status}</dd>
                </div>
              ` : ''}
              ${externalCounsel !== 'N/A' ? `
                <div>
                  <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">External Counsel</dt>
                  <dd style="margin-top: 2px; font-size: 11px; color: #111827;">
                    ${externalCounsel}
                  </dd>
                </div>
              ` : ''}
            </dl>
          </div>
        </div>

        ${additionalDetails.length > 0 ? `
          <div style="margin-top: 16px;">
            <h2 style="font-size: 13px; font-weight: 600; color: #111827; margin-bottom: 8px;">Additional Details</h2>
            <div style="background-color: #f9fafb; border-radius: 6px; padding: 10px;">
              <dl style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                ${additionalDetailsHTML}
              </dl>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  return html;
};

export async function POST(request: Request) {
  console.log('[Filtered Cases PDF API] Received request to generate filtered cases PDF');

  try {
    // Parse the request body to get filtered cases and filters
    const body = await request.json();
    const { cases, filters }: { cases: CaseData[], filters: AppliedFilters } = body;

    console.log('[Filtered Cases PDF API] Received', cases?.length || 0, 'filtered cases');
    console.log('[Filtered Cases PDF API] Applied filters:', filters);

    if (!cases || !Array.isArray(cases) || cases.length === 0) {
      console.error('[Filtered Cases PDF API] No cases provided or invalid format');
      return NextResponse.json({
        success: false,
        error: 'No cases provided or invalid format'
      }, { status: 400 });
    }

    // For large case sets, offer choice between quality and speed
    const useSimplifiedApproach = cases.length > 100; // Only for very large sets
    console.log('[Filtered Cases PDF API] Using simplified approach:', useSimplifiedApproach, '(cases > 100)');

    // Generate descriptive filename based on filters
    const generateFileName = (filters: AppliedFilters): string => {
      const parts = ['ecobank-cases'];

      if (filters.section !== 'all') {
        parts.push(filters.section.replace(/\s+/g, '-').toLowerCase());
      }

      if (filters.category !== 'all') {
        parts.push(filters.category.replace(/\s+/g, '-').toLowerCase());
      }

      if (filters.status !== 'all') {
        parts.push(filters.status.replace(/\s+/g, '-').toLowerCase());
      }

      if (filters.risk !== 'All') {
        parts.push(`${filters.risk.toLowerCase()}-risk`);
      }

      if (filters.monetaryRange !== 'all') {
        const range = filters.monetaryRange.replace(/[\s+]/g, '').replace(/-/g, 'to');
        parts.push(range);
      }

      if (filters.searchQuery) {
        parts.push('search');
      }

      parts.push(`${filters.totalCases}-cases`);
      return parts.join('-') + '.pdf';
    };

    const fileName = generateFileName(filters);

    // Generate filter description for cover page
    const generateFilterDescription = (filters: AppliedFilters): string => {
      const descriptions = [];

      if (filters.section !== 'all') {
        const sectionNames: Record<string, string> = {
          'high-claim-cases': 'High Claim Cases',
          'matters-against': 'Matters Against Bank',
          'cases-by-bank': 'Cases By Bank',
          'appeals': 'Appeals'
        };
        descriptions.push(`Section: ${sectionNames[filters.section] || filters.section}`);
      }

      if (filters.category !== 'all') {
        descriptions.push(`Category: ${filters.category}`);
      }

      if (filters.status !== 'all') {
        descriptions.push(`Status: ${filters.status}`);
      }

      if (filters.risk !== 'All') {
        descriptions.push(`Risk Level: ${filters.risk}`);
      }

      if (filters.monetaryRange !== 'all') {
        const rangeLabels: Record<string, string> = {
          'none': 'No Monetary Claim',
          '0-10000000': 'Under ₦10M',
          '10000000-50000000': '₦10M - ₦50M',
          '50000000-100000000': '₦50M - ₦100M',
          '100000000-500000000': '₦100M - ₦500M',
          '500000000+': 'Over ₦500M'
        };
        descriptions.push(`Monetary Range: ${rangeLabels[filters.monetaryRange] || filters.monetaryRange}`);
      }

      if (filters.searchQuery) {
        descriptions.push(`Search: "${filters.searchQuery}"`);
      }

      return descriptions.length > 0 ? descriptions.join(', ') : 'All Cases';
    };

    const filterDescription = generateFilterDescription(filters);

    let pdfBytes: Uint8Array;

    if (useSimplifiedApproach) {
      console.log('[Filtered Cases PDF API] Using simplified PDF generation (no Puppeteer, no cover page)');

      // Create a simple PDF using pdf-lib directly
      const pdfDoc = await PDFDocument.create();
      let page = pdfDoc.addPage();
      const { width, height } = page.getSize();
      let yPosition = height - 50;

      // Add title
      page.drawText(`${filterDescription}`, {
        x: 50,
        y: yPosition,
        size: 16,
        font: await pdfDoc.embedFont('Helvetica-Bold'),
      });
      yPosition -= 40;

      page.drawText(`Total Cases: ${cases.length}`, {
        x: 50,
        y: yPosition,
        size: 12,
      });
      yPosition -= 30;

      // Add cases (simplified format)
      for (const caseItem of cases) {
        if (yPosition < 100) {
          page = pdfDoc.addPage();
          yPosition = height - 50;
        }

        const caseId = caseItem.CaseID || caseItem.id || 'N/A';
        const suitNo = caseItem.SuitNo || caseItem.suitNo || 'N/A';
        const parties = caseItem.Parties || caseItem.parties || 'N/A';
        const status = caseItem.CaseStatus || caseItem.caseStatus || 'N/A';

        page.drawText(`Case ${caseId}`, {
          x: 50,
          y: yPosition,
          size: 11,
          font: await pdfDoc.embedFont('Helvetica-Bold'),
        });
        yPosition -= 15;

        if (suitNo !== 'N/A') {
          page.drawText(`Suit No: ${suitNo}`, { x: 50, y: yPosition, size: 9 });
          yPosition -= 12;
        }

        page.drawText(`Parties: ${parties.substring(0, 60)}${parties.length > 60 ? '...' : ''}`, {
          x: 50,
          y: yPosition,
          size: 9
        });
        yPosition -= 12;

        page.drawText(`Status: ${status}`, { x: 50, y: yPosition, size: 9 });
        yPosition -= 20;
      }

      pdfBytes = await pdfDoc.save();
      console.log('[Filtered Cases PDF API] Simplified PDF created successfully, size:', pdfBytes.length, 'bytes');

    } else {
      // Use full Puppeteer approach for smaller case sets
      console.log('[Filtered Cases PDF API] Using full PDF generation with Puppeteer and cover page');

      // Generate HTML content for all cases
      console.log('[Filtered Cases PDF API] Generating HTML content for cases');
      const casesHTML = cases.map(caseItem => renderCaseDetailsHTML(caseItem)).join('');

      // Create HTML document for cases only (no cover page)
      const casesHTMLContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${filterDescription} - Ecobank Litigation Audit</title>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              margin: 0;
              padding: 15px;
              background-color: #ffffff;
              color: #111827;
              font-size: 11px;
              line-height: 1.3;
            }
            .cases-section {
              margin-top: 20px;
            }
            .section-title {
              font-size: 18px;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 15px;
              border-bottom: 2px solid #e5e7eb;
              padding-bottom: 8px;
            }
          </style>
        </head>
        <body>
          <div class="cases-section">
            <h2 class="section-title">Case Details</h2>
            ${casesHTML}
          </div>
        </body>
        </html>
      `;

      // Launch Puppeteer and generate PDF
      console.log('[Filtered Cases PDF API] Launching Puppeteer for PDF generation');
      const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });

      const page = await browser.newPage();
      await page.setContent(casesHTMLContent, { waitUntil: 'networkidle0' });

      // Generate PDF
      console.log('[Filtered Cases PDF API] Generating PDF buffer');
      const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
          top: '20px',
          right: '20px',
          bottom: '20px',
          left: '20px'
        }
      });

      await browser.close();
      console.log('[Filtered Cases PDF API] Cases PDF generated successfully, size:', pdfBuffer.length, 'bytes');

      // Try to load the cover PDF and merge
      try {
        console.log('[Filtered Cases PDF API] Loading cover PDF');
        const coverPdfPath = path.join(process.cwd(), 'public', 'litigation_audit_dashboard_cover.pdf');
        const coverPdfBytes = fs.readFileSync(coverPdfPath);

        // Load both PDFs
        const coverPdfDoc = await PDFDocument.load(coverPdfBytes);
        const casesPdfDoc = await PDFDocument.load(pdfBuffer);

        // Create a new PDF document
        const mergedPdf = await PDFDocument.create();

        // Add all pages from cover PDF
        const coverPages = await mergedPdf.copyPages(coverPdfDoc, coverPdfDoc.getPageIndices());
        coverPages.forEach(page => mergedPdf.addPage(page));

        // Add all pages from cases PDF
        const casesPages = await mergedPdf.copyPages(casesPdfDoc, casesPdfDoc.getPageIndices());
        casesPages.forEach(page => mergedPdf.addPage(page));

        // Save the merged PDF
        pdfBytes = await mergedPdf.save();
        console.log('[Filtered Cases PDF API] Merged PDF created successfully, size:', pdfBytes.length, 'bytes');
      } catch (coverError) {
        console.warn('[Filtered Cases PDF API] Cover PDF merging failed, using cases PDF only:', coverError);
        pdfBytes = pdfBuffer;
      }
    }

    // Return the PDF as a response
    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`
      }
    });

  } catch (error) {
    console.error('[Filtered Cases PDF API] Error generating filtered cases PDF:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to generate PDF: ' + (error as Error).message
    }, { status: 500 });
  }
}