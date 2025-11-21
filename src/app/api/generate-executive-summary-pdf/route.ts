import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { PDFDocument } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

export async function GET() {
  console.log('[Executive Summary API] Generating executive summary PDF dynamically with cover page');

  let browser;
  
  try {
    // Generate HTML content for the executive summary
    const htmlContent = generateExecutiveSummaryHTML();
    
    // Launch browser for PDF generation
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Set the HTML content
    await page.setContent(htmlContent, { timeout: 60000 });
    
    // Generate PDF
    console.log('[Executive Summary API] Generating PDF from HTML content');
    const contentPdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      },
      timeout: 60000
    });
    
    console.log('[Executive Summary API] Executive summary content PDF generated successfully, size:', contentPdfBuffer.length, 'bytes');
    
    // Load the cover page PDF
    const coverPagePath = path.join(process.cwd(), 'public', 'ecobank_executive_summary_cover_puppeteer.pdf');
    if (!fs.existsSync(coverPagePath)) {
      console.error('[Executive Summary API] Cover page PDF not found:', coverPagePath);
      throw new Error('Cover page PDF not found');
    }
    
    const coverPdfBuffer = fs.readFileSync(coverPagePath);
    console.log('[Executive Summary API] Cover page PDF loaded, size:', coverPdfBuffer.length, 'bytes');
    
    // Merge the PDFs
    const coverPdf = await PDFDocument.load(coverPdfBuffer);
    const contentPdf = await PDFDocument.load(contentPdfBuffer);
    
    // Create a new PDF document
    const mergedPdf = await PDFDocument.create();
    
    // Copy pages from cover PDF
    const coverPages = await mergedPdf.copyPages(coverPdf, coverPdf.getPageIndices());
    coverPages.forEach(page => mergedPdf.addPage(page));
    
    // Copy pages from content PDF
    const contentPages = await mergedPdf.copyPages(contentPdf, contentPdf.getPageIndices());
    contentPages.forEach(page => mergedPdf.addPage(page));
    
    // Save the merged PDF
    const mergedPdfBuffer = await mergedPdf.save();
    
    console.log('[Executive Summary API] Merged PDF created successfully, size:', mergedPdfBuffer.length, 'bytes');
    
    // Return the merged PDF as a response
    return new NextResponse(mergedPdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Executive-Summary-Ecobank.pdf"'
      }
    });

  } catch (error) {
    console.error('[Executive Summary API] Error generating executive summary PDF:', error);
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

// Function to generate HTML for executive summary
function generateExecutiveSummaryHTML(): string {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Executive Summary - Ecobank Litigation Audit</title>
      <style>
        body {
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.2;
          color: #111827;
          background-color: #ffffff;
          margin: 0;
          padding: 15px;
          font-size: 0.7rem;
        }
        @page {
          size: A4;
          margin: 15px;
        }
        .prose {
          max-width: none;
        }
        .text-center {
          text-align: center;
        }
        .text-justify {
          text-align: justify;
        }
        .text-2xl {
          font-size: 1.05rem;
        }
        .text-xl {
          font-size: 0.875rem;
        }
        .text-lg {
          font-size: 0.7875rem;
        }
        .text-md {
          font-size: 0.6125rem;
        }
        .text-xs {
          font-size: 0.525rem;
        }
        .font-bold {
          font-weight: 700;
        }
        .font-semibold {
          font-weight: 600;
        }
        .font-medium {
          font-weight: 500;
        }
        .mb-4 {
          margin-bottom: 1rem;
        }
        .mb-6 {
          margin-bottom: 1.5rem;
        }
        .mb-8 {
          margin-bottom: 2rem;
        }
        .mt-6 {
          margin-top: 1.5rem;
        }
        .mt-8 {
          margin-top: 2rem;
        }
        .my-8 {
          margin-top: 2rem;
          margin-bottom: 2rem;
        }
        .pl-6 {
          padding-left: 1.5rem;
        }
        .list-disc {
          list-style-type: disc;
        }
        .list-decimal {
          list-style-type: decimal;
        }
        .hr {
          border: 0;
          border-top: 1px solid #e5e7eb;
          margin: 2rem 0;
        }
        .table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 2rem;
        }
        .table th,
        .table td {
          padding: 0.5rem 1rem;
          text-align: left;
          border-bottom: 1px solid #e5e7eb;
        }
        .table th {
          background-color: #f9fafb;
          font-weight: 600;
          color: #374151;
          font-size: 0.525rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .table td {
          font-size: 0.6125rem;
          color: #374151;
        }
        .overflow-x-auto {
          overflow-x: auto;
        }
        .bg-gray-50 {
          background-color: #f9fafb;
        }
        .bg-white {
          background-color: #ffffff;
        }
        .bg-red-100 {
          background-color: #fee2e2;
        }
        .bg-yellow-100 {
          background-color: #fef9c3;
        }
        .bg-gray-100 {
          background-color: #f3f4f6;
        }
        .text-gray-500 {
          color: #6b7280;
        }
        .text-gray-900 {
          color: #111827;
        }
        .text-red-800 {
          color: #991b1b;
        }
        .text-yellow-800 {
          color: #92400e;
        }
        .text-gray-800 {
          color: #1f2937;
        }
        .px-2 {
          padding-left: 0.5rem;
          padding-right: 0.5rem;
        }
        .px-6 {
          padding-left: 1.5rem;
          padding-right: 1.5rem;
        }
        .py-3 {
          padding-top: 0.75rem;
          padding-bottom: 0.75rem;
        }
        .py-4 {
          padding-top: 1rem;
          padding-bottom: 1rem;
        }
        .inline-flex {
          display: inline-flex;
        }
        .leading-5 {
          line-height: 1.25rem;
        }
        .font-semibold {
          font-weight: 600;
        }
        .rounded-full {
          border-radius: 9999px;
        }
        .divide-y {
          border-top: 1px solid #e5e7eb;
          border-bottom: 1px solid #e5e7eb;
        }
        .divide-y > * + * {
          border-top: 1px solid #e5e7eb;
        }
        .whitespace-nowrap {
          white-space: nowrap;
        }
        .scope-col {
          text-align: left;
        }
      </style>
    </head>
    <body>
      <div class="prose max-w-none">


        <h3 class="text-lg font-semibold">Introduction</h3>
        <p class="mb-4 text-justify">
          This Executive Summary presents the key findings, insights, and priority risks arising from the litigation audit conducted for <strong>Ecobank Nigeria Limited ("the Bank")</strong>. Undertaken pursuant to the Bank's engagement instructions of 28 July 2025, the audit provides an independent, comprehensive, and data-driven assessment of the Bank's litigation posture across 348 matters.
        </p>
        <p class="mb-4 text-justify">
          The review cut across multiple courts, subject-matter categories, and timelines, including long-standing commercial disputes, regulatory-related matters, legacy Oceanic Bank cases, and pre-emptory suits instituted to frustrate loan recovery. The findings distill the litigation landscape into a structured, management-level overview, highlighting systemic risks, strategic exposure areas, and opportunities for improved governance and case management.
        </p>
        <p class="mb-4 text-justify">
          This Executive Summary is intended to guide the Bank's Legal, Risk, Compliance, Remedial, and Executive Management Teams.
        </p>

        <h3 class="text-lg font-semibold mt-8">Purpose of the Litigation Audit</h3>
        <p class="mb-4 text-justify">
          The audit was undertaken to provide the Bank with a clear, independent, and strategic evaluation of its litigation portfolio, consistent with the Bank's instructions of 14 July 2025. The core objectives were to assess:
        </p>
        <ul class="list-disc pl-6 mb-4">
          <li>The strength of the Bank's defence or claims in each matter.</li>
          <li>The sufficiency and completeness of supporting documentation.</li>
          <li>Legal, financial, procedural, operational, and reputational risks across the portfolio.</li>
          <li>The accuracy of case statuses reported to the Bank.</li>
          <li>Areas requiring immediate intervention; and</li>
          <li>Improvements needed in litigation governance, counsel oversight, and documentation management.</li>
        </ul>
        <p class="mb-4 text-justify">
          The audit further sought to evaluate external counsel performance, confirm procedural compliance, and develop recommendations that support a more proactive, structured, and risk-sensitive approach to litigation management.
        </p>

        <h3 class="text-lg font-semibold mt-8">Scope of Work</h3>
        <p class="mb-4 text-justify">
          The scope of the audit encompassed the full breadth of the Bank's 348 litigation matters, including:
        </p>
        <ul class="list-disc pl-6 mb-4">
          <li><strong>190 matters</strong> before the High Court of Lagos State;</li>
          <li><strong>134 matters</strong> before the Court of Appeal; and</li>
          <li><strong>24 matters</strong> instituted by the Bank.</li>
        </ul>
        <p class="mb-4 text-justify">
          The review covered active, dormant, legacy, and EndSARS-affected matters. It involved an examination of pleadings, motions, rulings, judgments, appeal records, facility and security documents, internal correspondence, and counsel reports. Particular attention was given to procedural posture, including pending appeals, the need for stays of proceedings, consolidation opportunities, dismissal applications, and reactivation of dormant matters.
        </p>
        <p class="mb-4 text-justify">
          Counsel performance, reporting quality, strategic input, and filings were assessed, and each matter was evaluated for legal, financial, and reputational exposure. Clusters of related disputes, systemic issues, and high-priority cases were identified for focused management attention.
        </p>

        <h3 class="text-lg font-semibold mt-8">Methodology</h3>
        <p class="mb-4 text-justify">
          The audit was executed using a structured framework designed to ensure independence, accuracy, and alignment with the Bank's strategic objectives. The methodology comprised the following elements:
        </p>
        <ul class="list-disc pl-6 mb-4">
          <li><strong>Engagement with the Bank:</strong> Initial engagements with the Legal and Remedial Units provided documentary baselines, clarified expectations, and established reporting protocols.</li>
          <li><strong>Engagement with External Counsel:</strong> Information was obtained from the Bank's panel of law firms, including Punuka, F.O. Akinrele, Bayo Osipitan & Co., Kunle Ogunba & Associates, Pinheiro LP, G. Elias, Templars, Aluko & Oyebode, Paul Usoro & Co., among others.</li>
          <li><strong>Court Verification and Independent Case Status Confirmation:</strong> Where discrepancies or gaps were identified, the audit team undertook court registry verification to obtain certified rulings and confirm case statuses.</li>
          <li><strong>Consolidation, Case Profiling, and Risk Assessment:</strong> All information was consolidated into a unified database to assess documentary strength, procedural posture, prospects of success, and exposure.</li>
          <li><strong>Reporting Framework:</strong> Findings were compiled into this Executive Summary, a detailed status report, and recommendations.</li>
        </ul>

        <hr class="my-8" />

        <h3 class="text-lg font-semibold">Portfolio Overview, Litigation Themes, and Key Statistics</h3>
        <p class="mb-4 text-justify">
          The Bank's litigation portfolio reflects the breadth of its operations and the lasting impact of legacy obligations. While the Bank generally maintains a strong defence position supported by executed facility letters and perfected securities, several matters exhibit structural challenges including documentation gaps, inconsistent external counsel reporting, and dormant cases.
        </p>

        <h4 class="text-md font-semibold mt-6">Key Litigation Themes</h4>
        <ul class="list-disc pl-6 mb-4">
          <li><strong>Loan Related Claims/Pre-Emptory Actions to Forestall Debt Recovery:</strong> The most common disputes involve suits from defaulting borrowers to restrain recovery efforts.</li>
          <li><strong>High-Value Commercial Disputes:</strong> A smaller subset of matters involving large corporate facilities and structured finance contribute significantly to total exposure.</li>
          <li><strong>Legacy Oceanic Bank and AMCON/ESRC-Mapped Matters:</strong> These cases often exhibit prolonged dormancy and missing records.</li>
          <li><strong>Employment and Ex-Staff Class Actions:</strong> While individual exposure is modest, aggregated liability and reputational sensitivity are high.</li>
          <li><strong>Operational Negligence and Reputational-Sensitive Claims:</strong> Matters involving regulatory correspondence or collateral handling require carefully managed responses.</li>
          <li><strong>Real Property and Mortgage Litigation:</strong> Delays and competing title claims create operational complexity.</li>
        </ul>

        <h4 class="text-md font-semibold mt-6">Key Statistics</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>A substantial proportion of cases are defensive actions aimed at restraining enforcement.</li>
          <li>Legacy matters display significant dormancy or procedural stagnation.</li>
          <li>Many cases include strong Bank counterclaims.</li>
          <li><strong>14 matters</strong> account for over <strong>₦150 billion</strong> in financial exposure.</li>
          <li>Several matters present opportunities for discharge due to AMCON/ESRC assignments.</li>
        </ul>

        <hr class="my-8" />

        <h3 class="text-lg font-semibold">Key Findings and Systemic Risks Identified</h3>
        <p class="mb-4 text-justify">
          The audit reveals a generally strong litigation posture. However, systemic risks persist across five dimensions:
        </p>
        <ul class="list-disc pl-6 mb-4">
          <li><strong>Borrower Financial Distress and Market Conditions:</strong> Macroeconomic volatility has driven borrower defaults and litigation.</li>
          <li><strong>Legacy Mergers and Consolidation Effects:</strong> Oceanic Bank-era matters contribute to weak documentation and procedural uncertainty.</li>
          <li><strong>Litigation as a Negotiation Tool:</strong> Many suits are instituted to gain leverage in restructuring negotiations.</li>
          <li><strong>Procedural Vulnerabilities:</strong> Risks include appeals without corresponding stay applications and inconsistent counsel reporting.</li>
          <li><strong>Dormancy and Judicial Delays:</strong> Multiple matters adjourned <em>sine die</em> or awaiting reassignment pose contingent liability risks.</li>
          <li><strong>High Financial Exposure:</strong> Fourteen matters exceed ₦150 billion in claims; class actions involve reputational sensitivity.</li>
        </ul>

        <h3 class="text-lg font-semibold mt-8">Strategic Observations</h3>
        <ul class="list-disc pl-6 mb-4">
          <li>The Bank's strongest cases are recovery-based and supported by robust documentation.</li>
          <li>Exposure is heavily concentrated in fourteen matters requiring elevated oversight.</li>
          <li>A unified litigation governance structure is necessary to mitigate reporting gaps.</li>
          <li>Several matters are suitable for discharge, settlement, or rationalisation.</li>
          <li>Employment and class-action matters require sensitive handling due to reputational implications.</li>
          <li>Related matters require a unified strategy to avoid inconsistency.</li>
        </ul>

        <h3 class="text-lg font-semibold mt-8">Immediate Priority Themes</h3>
        <ul class="list-disc pl-6 mb-4">
          <li><strong>High-value matters</strong> exceeding ₦150 billion require bi-weekly reporting.</li>
          <li><strong>Dormant and EndSARS-affected matters</strong> require reconstitution or dismissal strategies.</li>
          <li><strong>Appeals without stays</strong> require immediate applications to avoid prejudicial trial court activity.</li>
          <li><strong>AMCON/ESRC matters</strong> require discharge applications where the Bank is no longer a proper party.</li>
          <li><strong>Class actions and staff-related claims</strong> require careful oversight.</li>
          <li><strong>Counsel performance gaps</strong> require immediate escalation or reassignment.</li>
        </ul>

        <hr class="my-8" />

        <h3 class="text-lg font-semibold">High Priority Matters and Exposure</h3>
        <p class="mb-4 text-justify">
          The Bank's highest financial, procedural, and reputational exposure is concentrated in fourteen matters with combined claims exceeding <strong>₦150 billion</strong>.
        </p>

        <div class="overflow-x-auto mb-8">
          <table class="table" style="font-size: 0.5rem; width: 100%; table-layout: fixed;">
            <thead class="bg-gray-50">
              <tr>
                <th scope="col" class="px-1 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 5%;">No.</th>
                <th scope="col" class="px-1 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 35%;">Case Name</th>
                <th scope="col" class="px-1 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 15%;">Claim Value (₦)</th>
                <th scope="col" class="px-1 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 20%;">Category</th>
                <th scope="col" class="px-1 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 15%;">Court</th>
                <th scope="col" class="px-1 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style="width: 10%;">Risk Level</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">1</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Honeywell Flour Mills Plc v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">72,291,990,705</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Loan-related / Damages</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC / CA</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-red-100 text-red-800">High</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">2</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Energy Shield Petrochemical Ltd v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">58,004,533,138</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FX Facility Dispute</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-red-100 text-red-800">High</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">3</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Suru Worldwide Ventures (FHC)</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">36,581,478,352</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Loan / AMCON-linked</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-red-100 text-red-800">High</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">4</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Broad Communications Ltd v. Ecobank & Ors</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">22,500,000,000</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Corporate / Shares</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC / SC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">5</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Chief Ebi Odeigah v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">17,022,603,940</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Security / Shares</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">6</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Suru Worldwide Ventures (Lagos HC)</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">20,000,000,000</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Loan / AMCON</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Lagos HC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">7</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Osigwe Foods v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">9,317,006,897</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Excess Charges / AMCON</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">8</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Wellsmart Drilling v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">6,171,000,000</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Recovery / Regulatory</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Lagos HC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">9</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Bissados Nigeria Ltd v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">3,779,129,317</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Excess Charges / AMCON</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">10</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Xath Resources Ltd v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">3,104,336,250</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Agric Credit Scheme</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">FHC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">11</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Nocids Investment Nigeria Ltd v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">3,009,833,876</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Credit / BOI Funds</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Lagos HC</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">12</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Olumayowa Vincent Ayoade v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">2,783,112,917</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Employment</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">NICN</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">13</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Kingsley Ubani & 221 Ors v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">2,230,000,000</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Staff Class Action</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">NICN</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-red-100 text-red-800">High (Reputational)</span>
                </td>
              </tr>
              <tr>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">14</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs font-medium text-gray-900" style="overflow: hidden; text-overflow: ellipsis;">Uzoma Ihediohanma & 1,742 Ors v. Ecobank</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">1,146,470,394</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">Legacy Staff Action</td>
                <td class="px-1 py-1 whitespace-nowrap text-xs text-gray-500">NICN</td>
                <td class="px-1 py-1 whitespace-nowrap">
                  <span class="px-1 inline-flex text-xs leading-3 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-lg font-semibold mt-8">Strategic Recommendations</h3>
        <ol class="list-decimal pl-6 mb-4">
          <li class="mb-3">
            <strong>Establishment of a Central Litigation Governance Framework:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Adopt a unified governance structure with a central Litigation Management Committee.</li>
              <li>Implement a monthly portfolio review cycle and a centralised litigation dashboard.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Strengthening of External Counsel Management:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Enforce standardised service thresholds and a clear escalation regime for non-performance.</li>
              <li>Reassign high-value matters to specialist firms where necessary.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Prioritisation and Active Management of High-Value Litigation:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Assign a dedicated case team and document a litigation strategy for each of the fourteen high-value matters.</li>
              <li>Conduct bi-monthly reviews and scenario planning for these cases.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Rationalisation of the Litigation Portfolio:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Pursue negotiated settlements for low-value claims and file applications to strike out improperly constituted suits.</li>
              <li>Seek discharge in matters where liabilities have been assigned to AMCON or ESRC.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Strengthened Appellate and Procedural Risk Management:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Adopt a mandatory protocol for immediate applications for stay of proceedings in all appealed matters.</li>
              <li>Maintain a consolidated appellate tracker to monitor deadlines and progress.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Addressing Dormant, Lost-File, and Sine Die Matters:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Establish a dedicated task team to engage with courts to reconstitute files and relist appropriate matters.</li>
              <li>Pursue summary or default judgments where claimants have abandoned their suits.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Improved Internal Coordination and Records Management:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Foster stronger coordination between Legal, Remedial, Risk, and Business Units.</li>
              <li>Implement a unified document-management protocol for centrally stored case records.</li>
            </ul>
          </li>
          <li class="mb-3">
            <strong>Formal Litigation Risk Framework:</strong>
            <ul class="list-disc pl-6 mt-1">
              <li>Adopt a formal framework for litigation risk assessment and reporting.</li>
            </ul>
          </li>
        </ol>
      </div>
    </body>
    </html>
  `;

  console.log('[Executive Summary API] Completed generating HTML for executive summary');
  return html;
}