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

    // Generate CSV content
    console.log('[Export Filtered Cases API] Generating CSV content');

    // Define CSV headers - include all possible fields
    const headers = [
      'CaseID', 'SuitNo', 'AppealNo', 'Parties', 'CauseOfAction', 'ClaimantMonetaryClaim',
      'Currency', 'Court', 'CaseStatus', 'RiskAssessment', 'ExternalCounsel', 'Section'
    ];

    let csvContent = headers.join(',') + '\n';

    // Add each case as a CSV row
    cases.forEach((caseItem) => {
      const row = [
        `"${String(caseItem.CaseID || caseItem.id || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.SuitNo || caseItem.suitNo || 'N/A').replace(/"/g, '""')}"`,
        `"${String((caseItem as unknown as { AppealNo?: string }).AppealNo || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.Parties || caseItem.parties || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.CauseOfAction || caseItem.causeOfAction || 'N/A').replace(/"/g, '""')}"`,
        `"${caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0}"`,
        `"${String(caseItem.Currency || caseItem.currency || 'N/A')}"`,
        `"${String(caseItem.Court || caseItem.court || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.CaseStatus || caseItem.caseStatus || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.externalCounsel || (caseItem as unknown as { ExternalCounsel?: string }).ExternalCounsel || 'N/A').replace(/"/g, '""')}"`,
        `"${String(caseItem.section || 'N/A')}"`
      ];

      csvContent += row.join(',') + '\n';
    });

    console.log('[Export Filtered Cases API] CSV generation completed, size:', csvContent.length, 'characters');

    // Generate descriptive filename
    const dateStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    const filename = `Ecobank-Litigation-Audit-Filtered-Cases-${cases.length}-${dateStr}.csv`;

    // Return the CSV file
    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${filename}"`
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