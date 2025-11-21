import { NextResponse } from 'next/server';
import { CaseData } from '../../../data/all-cases';

export async function POST(request: Request) {
  console.log('[Export Filtered Cases API] Received request to export filtered cases as Markdown');

  try {
    // Parse the request body to get filtered cases
    const body = await request.json();
    const { cases }: { cases: CaseData[] } = body;

    console.log('[Export Filtered Cases API] Received', cases?.length || 0, 'filtered cases');

    if (!cases || !Array.isArray(cases) || cases.length === 0) {
      console.error('[Export Filtered Cases API] No cases provided or invalid format');
      return NextResponse.json({
        success: false,
        error: 'No cases provided or invalid format'
      }, { status: 400 });
    }

    // Generate Markdown content
    console.log('[Export Filtered Cases API] Generating Markdown content');

    let markdownContent = `# Ecobank Litigation Audit - Filtered Cases Report

**Generated on:** ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}
**Total Cases:** ${cases.length}

---

`;

    // Add each case
    cases.forEach((caseItem, index) => {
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

      // Determine section name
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

      markdownContent += `## Case ${index + 1}: ${caseId}

**Section:** ${sectionName}
**Risk Level:** ${risk}

### Case Information
- **Case ID:** ${caseId}
${suitNo !== 'N/A' ? `- **Suit Number:** ${suitNo}` : ''}
${caseItem.section === 'appeals' && appealNo !== 'N/A' ? `- **Appeal Number:** ${appealNo}` : ''}
- **Parties:** ${parties}
- **Cause of Action:** ${causeOfAction}
${monetaryClaim > 0 ? `- **Monetary Claim:** ${currency} ${monetaryClaim.toLocaleString()}` : ''}

### Court Information
- **Court:** ${court}
- **Status:** ${status}
${externalCounsel !== 'N/A' ? `- **External Counsel:** ${externalCounsel}` : ''}

`;

      // Add additional details
      const additionalDetails = Object.entries(caseItem).filter(([key]) =>
        !['CaseID', 'id', 'suitNo', 'SuitNo', 'parties', 'Parties', 'causeOfAction',
          'CauseOfAction', 'claimsMonetary', 'ClaimantMonetaryClaim', 'currency',
          'Currency', 'claimsCurrency', 'court', 'Court', 'caseStatus', 'CaseStatus', 'riskAssessment',
          'RiskAssessment', 'ReportSection', 'uniqueId', 'section', 'externalCounsel', 'ExternalCounsel'].includes(key)
      );

      if (additionalDetails.length > 0) {
        markdownContent += `### Additional Details
`;
        additionalDetails.forEach(([key, value]) => {
          if (value !== null && value !== undefined && value !== 'null' && value !== 'N/A' && value !== '') {
            // Format monetary values
            const isMonetaryValue = key.toLowerCase().includes('monetary') ||
                                  key.toLowerCase().includes('counterclaim') ||
                                  key.toLowerCase().includes('claim');

            let displayValue = String(value);
            if (isMonetaryValue && typeof value === 'number' && !isNaN(value)) {
              const currency = (caseItem as unknown as { Currency?: string }).Currency || (caseItem as unknown as { currency?: string }).currency || '₦';
              displayValue = `${currency} ${value.toLocaleString('en-NG', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}`;
            } else if (typeof value === 'number' && !isNaN(value)) {
              displayValue = value.toLocaleString('en-NG', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2
              });
            }

            const formattedKey = key.replace(/([A-Z])/g, ' $1').trim();
            markdownContent += `- **${formattedKey}:** ${displayValue}\n`;
          }
        });
      }

      markdownContent += `\n---\n\n`;
    });

    // Add footer
    markdownContent += `## Report Summary

- **Total Cases Exported:** ${cases.length}
- **Generated:** ${new Date().toLocaleString()}
- **Source:** Ecobank Litigation Audit Dashboard

---

*This report was generated from filtered case data. For PDF version, copy this content to a word processor and export as PDF.*`;

    console.log('[Export Filtered Cases API] Markdown generation completed, size:', markdownContent.length, 'characters');

    // Return the Markdown file
    return new NextResponse(markdownContent, {
      headers: {
        'Content-Type': 'text/markdown',
        'Content-Disposition': 'attachment; filename="filtered-cases-report.md"'
      }
    });

  } catch (error) {
    console.error('[Export Filtered Cases API] Error exporting filtered cases:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to export cases: ' + (error as Error).message
    }, { status: 500 });
  }
}