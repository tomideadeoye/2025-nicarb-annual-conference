import { NextResponse } from 'next/server';
import { getAllCases, CaseData } from '@/data/all-cases';
import puppeteer from 'puppeteer';

// Helper function to find a specific case by uniqueId
function findCaseByUniqueId(uniqueId: string): CaseData | null {
  const allCases = getAllCases();
  return allCases.find(caseItem => {
    const caseUniqueId = `${caseItem.section}-${caseItem.CaseID || caseItem.id}`;
    return caseUniqueId === uniqueId;
  }) || null;
}

// Function to generate PDF for a single case
async function generateSingleCasePDF(caseItem: CaseData): Promise<NextResponse> {
  console.log('[API Route] Generating single case PDF for:', caseItem.CaseID || caseItem.id);
  let browser;

  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Generate HTML content for the single case
    const htmlContent = generateSingleCaseHTML(caseItem);

    // Set the HTML content
    await page.setContent(htmlContent, { timeout: 60000 });

    // Generate PDF
    console.log('[API Route] Generating PDF from HTML content');
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '15px',
        right: '15px',
        bottom: '15px',
        left: '15px'
      },
      timeout: 60000
    });

    console.log('[API Route] Single case PDF generated successfully, size:', pdfBuffer.length, 'bytes');

    const caseId = caseItem.CaseID || caseItem.id || 'unknown';
    return new NextResponse(pdfBuffer as Uint8Array, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Case-${caseId}.pdf"`
      }
    });

  } catch (error) {
    console.error('[API Route] Error generating single case PDF:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to generate PDF: ' + (error as Error).message
    }, { status: 500 });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

export async function GET(request: Request) {
  console.log('[API Route] Received request for PDF generation');
  let browser;

  try {
    const url = new URL(request.url);
    const caseId = url.searchParams.get('caseId');

    if (caseId) {
      // Generate PDF for a single case
      console.log('[API Route] Generating PDF for single case:', caseId);
      const caseItem = findCaseByUniqueId(caseId);

      if (!caseItem) {
        return NextResponse.json({ success: false, error: 'Case not found' }, { status: 404 });
      }

      return await generateSingleCasePDF(caseItem);
    }
    else {
      // Generate PDF for all cases
      console.log('[API Route] Fetching all cases data');
      // Get all cases and sort them by case ID
      const allCases = getAllCases().sort((a, b) => {
        const idA = parseInt(String(a.CaseID || a.id || '0')) || 0;
        const idB = parseInt(String(b.CaseID || b.id || '0')) || 0;
        return idA - idB;
      });
      console.log('[API Route] Successfully fetched and sorted', allCases.length, 'cases for PDF generation');

      // Launch puppeteer browser
      console.log('[API Route] Launching puppeteer browser');
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
      });

      const page = await browser.newPage();

      // Generate HTML content for all cases
      console.log('[API Route] Generating HTML content for PDF');
      const htmlContent = generateAllCasesHTML(allCases);

      // Set the HTML content
      await page.setContent(htmlContent, { timeout: 60000 });

      // Generate PDF with increased timeout
      console.log('[API Route] Generating PDF from HTML content');
      const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
          top: '15px',
          right: '15px',
          bottom: '15px',
          left: '15px'
        },
        timeout: 60000
      });

      console.log('[API Route] PDF generation completed, size:', pdfBuffer.length, 'bytes');

      // Return the PDF as a response
      return new NextResponse(pdfBuffer as Uint8Array, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="JEE Ecobank Litigation Cases Report.pdf"'
        }
      });
    }
  } catch (error) {
    console.error('[API Route] Error generating PDF:', error);

    return NextResponse.json({
      success: false,
      error: 'Failed to generate PDF: ' + (error as Error).message
    }, { status: 500 });
  } finally {
    // Close browser if it was opened
    if (browser) {
      await browser.close();
    }
  }
}

// Function to generate HTML for a single case
function generateSingleCaseHTML(caseItem: CaseData): string {
  console.log('[API Route] Generating HTML for single case:', caseItem.CaseID || caseItem.id);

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
  const risk = caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A';
  const externalCounsel = caseItem.externalCounsel || (caseItem as unknown as { ExternalCounsel?: string }).ExternalCounsel || 'N/A';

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
        <div style="border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 8px;">
          <dt style="font-size: 12px; font-weight: 600; color: #6b7280;">${key.replace(/([A-Z])/g, ' $1').trim()}</dt>
          <dd style="margin-top: 4px; font-size: 12px; color: #111827;">${displayValue}</dd>
        </div>
      `;
    })
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Case ${caseId} - Ecobank Litigation</title>
      <style>
        body {
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.4;
          color: #111827;
          background-color: #ffffff;
          margin: 0;
          padding: 20px;
        }
        @page {
          size: A4;
          margin: 20px;
        }
      </style>
    </head>
    <body>
      <div style="border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <div style="padding: 20px 24px; border-bottom: 1px solid #e5e7eb;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <h1 style="font-size: 24px; font-weight: 700; color: #111827;">Case ${caseId}</h1>
              ${suitNo !== 'N/A' ? `<p style="color: #6b7280; margin-top: 4px;">Suit No: ${suitNo}</p>` : ''}
              ${caseItem.section === 'appeals' && appealNo !== 'N/A' ? `<p style="color: #6b7280; margin-top: 4px;">Appeal No: ${appealNo}</p>` : ''}
            </div>
            <span style="padding: 4px 12px; border-radius: 9999px; font-size: 14px; font-weight: 500; ${
              risk === 'Low' ? 'background-color: #dcfce7; color: #166534;' :
              risk === 'Medium' ? 'background-color: #fef9c3; color: #854d0e;' :
              risk === 'High' ? 'background-color: #fee2e2; color: #991b1b;' :
              'background-color: #f3f4f6; color: #1f2937;'
            }">
              ${risk} Risk
            </span>
          </div>
        </div>

        <div style="padding: 20px 24px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            <div>
              <h2 style="font-size: 18px; font-weight: 500; color: #111827; margin-bottom: 16px;">Case Information</h2>
              <dl style="display: flex; flex-direction: column; gap: 16px;">
                ${parties !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Parties</dt>
                    <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${parties}</dd>
                  </div>
                ` : ''}
                ${causeOfAction !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Cause of Action</dt>
                    <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${causeOfAction}</dd>
                  </div>
                ` : ''}
                ${monetaryClaim > 0 ? `
                  <div>
                    <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Monetary Claim</dt>
                    <dd style="margin-top: 4px; font-size: 14px; color: #111827;">
                      ${currency} ${monetaryClaim.toLocaleString()}
                    </dd>
                  </div>
                ` : ''}
              </dl>
            </div>

            <div>
              <h2 style="font-size: 18px; font-weight: 500; color: #111827; margin-bottom: 16px;">Court Information</h2>
              <dl style="display: flex; flex-direction: column; gap: 16px;">
                ${court !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Court</dt>
                    <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${court}</dd>
                  </div>
                ` : ''}
                ${status !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Status</dt>
                    <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${status}</dd>
                  </div>
                ` : ''}
                ${externalCounsel !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">External Counsel</dt>
                    <dd style="margin-top: 4px; font-size: 14px; color: #111827;">
                      ${externalCounsel}
                    </dd>
                  </div>
                ` : ''}
              </dl>
            </div>
          </div>

          ${additionalDetails.length > 0 ? `
            <div style="margin-top: 32px;">
              <h2 style="font-size: 18px; font-weight: 500; color: #111827; margin-bottom: 16px;">Additional Details</h2>
              <div style="background-color: #f9fafb; border-radius: 8px; padding: 16px;">
                <dl style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                  ${additionalDetailsHTML}
                </dl>
              </div>
            </div>
          ` : ''}

          <!-- Logos Section -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
            <div style="width: 96px; height: auto;">
              <img
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
                alt="Jackson Etti & Edu Logo"
                style="max-width: 100%; height: auto; object-fit: contain;"
              />
            </div>
            <div style="width: 96px; height: auto;">
              <img
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
                alt="Ecobank Logo"
                style="max-width: 100%; height: auto; object-fit: contain;"
              />
            </div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  console.log('[API Route] Completed generating HTML for single case');
  return html;
}

// Helper function to generate HTML for all cases
function generateAllCasesHTML(cases: CaseData[]): string {
  const casesHTML = cases.map((caseItem, index) => {
    // Extract common fields with fallbacks for different data structures
    const caseId = caseItem.CaseID || caseItem.id || 'N/A';
    const suitNo = caseItem.SuitNo || caseItem.suitNo || 'N/A';
    const appealNo = (caseItem as unknown as { AppealNo?: string }).AppealNo || 'N/A';
    const parties = caseItem.Parties || caseItem.parties || 'N/A';
    const causeOfAction = caseItem.CauseOfAction || caseItem.causeOfAction || 'N/A';
    const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0;
    const currency = caseItem.Currency || caseItem.currency || '₦';
    const court = caseItem.Court || caseItem.court || 'N/A';
    const status = caseItem.CaseStatus || caseItem.caseStatus || 'N/A';
    const risk = caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A';
    const externalCounsel = caseItem.externalCounsel || (caseItem as unknown as { ExternalCounsel?: string }).ExternalCounsel || 'N/A';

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
            <dd style="margin-top: 2px; font-size: 10px; color: #111827;">${displayValue}</dd>
          </div>
        `;
      })
      .join('');

    return `
      <div style="page-break-before: ${index > 0 ? 'always' : 'auto'}; border: 1px solid #e5e7eb; border-radius: 6px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 15px;">
        <div style="padding: 12px 16px; border-bottom: 1px solid #e5e7eb;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <h1 style="font-size: 16px; font-weight: 700; color: #111827; margin: 0;">Case ${index + 1}: ${caseId}</h1>
              ${suitNo !== 'N/A' ? `<p style="color: #6b7280; margin: 2px 0 0 0; font-size: 11px;">Suit No: ${suitNo}</p>` : ''}
              ${caseItem.section === 'appeals' && appealNo !== 'N/A' ? `<p style="color: #6b7280; margin: 2px 0 0 0; font-size: 11px;">Appeal No: ${appealNo}</p>` : ''}
            </div>
            <span style="padding: 2px 8px; border-radius: 9999px; font-size: 10px; font-weight: 500; ${
              risk === 'Low' ? 'background-color: #dcfce7; color: #166534;' :
              risk === 'Medium' ? 'background-color: #fef9c3; color: #854d0e;' :
              risk === 'High' ? 'background-color: #fee2e2; color: #991b1b;' :
              'background-color: #f3f4f6; color: #1f2937;'
            }">
              ${risk} Risk
            </span>
          </div>
        </div>

        <div style="padding: 12px 16px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div>
              <h2 style="font-size: 12px; font-weight: 500; color: #111827; margin-bottom: 8px;">Case Information</h2>
              <dl style="display: flex; flex-direction: column; gap: 8px;">
                ${parties !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Parties</dt>
                    <dd style="margin-top: 2px; font-size: 10px; color: #111827;">${parties}</dd>
                  </div>
                ` : ''}
                ${causeOfAction !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Cause of Action</dt>
                    <dd style="margin-top: 2px; font-size: 10px; color: #111827;">${causeOfAction}</dd>
                  </div>
                ` : ''}
                ${monetaryClaim > 0 ? `
                  <div>
                    <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Monetary Claim</dt>
                    <dd style="margin-top: 2px; font-size: 10px; color: #111827;">
                      ${currency} ${monetaryClaim.toLocaleString()}
                    </dd>
                  </div>
                ` : ''}
              </dl>
            </div>

            <div>
              <h2 style="font-size: 12px; font-weight: 500; color: #111827; margin-bottom: 8px;">Court Information</h2>
              <dl style="display: flex; flex-direction: column; gap: 8px;">
                ${court !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Court</dt>
                    <dd style="margin-top: 2px; font-size: 10px; color: #111827;">${court}</dd>
                  </div>
                ` : ''}
                ${status !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">Status</dt>
                    <dd style="margin-top: 2px; font-size: 10px; color: #111827;">${status}</dd>
                  </div>
                ` : ''}
                ${externalCounsel !== 'N/A' ? `
                  <div>
                    <dt style="font-size: 10px; font-weight: 600; color: #6b7280;">External Counsel</dt>
                    <dd style="margin-top: 2px; font-size: 10px; color: #111827;">
                      ${externalCounsel}
                    </dd>
                  </div>
                ` : ''}
              </dl>
            </div>
          </div>

          ${additionalDetails.length > 0 ? `
            <div style="margin-top: 16px;">
              <h2 style="font-size: 12px; font-weight: 500; color: #111827; margin-bottom: 8px;">Additional Details</h2>
              <div style="background-color: #f9fafb; border-radius: 6px; padding: 8px;">
                <dl style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                  ${additionalDetailsHTML}
                </dl>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ecobank Litigation Cases Report</title>
      <style>
        body {
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.4;
          color: #111827;
          background-color: #ffffff;
          margin: 0;
          padding: 15px;
        }
        @page {
          size: A4;
          margin: 15px;
        }
      </style>
    </head>
    <body>
      <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 15px;">
        <h1 style="font-size: 20px; font-weight: 700; color: #111827; margin: 0;">Ecobank Litigation Cases Report</h1>
        <p style="color: #6b7280; margin: 5px 0 0 0; font-size: 12px;">Generated on: ${new Date().toLocaleDateString()}</p>
        <p style="color: #6b7280; margin: 3px 0 0 0; font-size: 12px;">Total Cases: ${cases.length}</p>
      </div>

      ${casesHTML}
    </body>
    </html>
  `;
}
