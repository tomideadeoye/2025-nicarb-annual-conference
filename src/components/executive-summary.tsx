'use client';

import React from 'react';

export function ExecutiveSummary() {
  const handleDownloadPDF = async () => {
    try {
      const response = await fetch('/api/generate-executive-summary-pdf');
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Executive-Summary-Ecobank.pdf';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6" style={{ color: '#000000' }}>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={handleDownloadPDF}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Download PDF
        </button>
      </div>

      <div id="executive-summary-content" className="prose max-w-none" style={{ color: '#000000' }}>
        <h1 className="text-2xl font-bold text-center mb-6">EXECUTIVE SUMMARY</h1>
        <h2 className="text-xl font-semibold text-center mb-8">PROJECT COMPASS - Litigation Audit Report – Ecobank Nigeria Limited</h2>
        <p className="text-center font-semibold mb-8 text-justify">
          Prepared by Jackson, Etti & Edu
        </p>

        <hr className="my-8" />

        <h3 className="text-lg font-semibold">Introduction</h3>
        <p className="mb-4 text-justify">
          This Executive Summary presents the key findings, insights, and priority risks arising from the litigation audit conducted for <strong>Ecobank Nigeria Limited (&quot;the Bank&quot;)</strong>. Undertaken pursuant to the Bank&apos;s engagement instructions of 28 July 2025, the audit provides an independent, comprehensive, and data-driven assessment of the Bank&apos;s litigation posture across 348 matters.
        </p>
        <p className="mb-4 text-justify">
          The review cut across multiple courts, subject-matter categories, and timelines, including long-standing commercial disputes, regulatory-related matters, legacy Oceanic Bank cases, and pre-emptory suits instituted to frustrate loan recovery. The findings distill the litigation landscape into a structured, management-level overview, highlighting systemic risks, strategic exposure areas, and opportunities for improved governance and case management.
        </p>
        <p className="mb-4 text-justify">
          This Executive Summary is intended to guide the Bank&apos;s Legal, Risk, Compliance, Remedial, and Executive Management Teams.
        </p>

        <h3 className="text-lg font-semibold mt-8">Purpose of the Litigation Audit</h3>
        <p className="mb-4 text-justify">
          The audit was undertaken to provide the Bank with a clear, independent, and strategic evaluation of its litigation portfolio, consistent with the Bank&apos;s instructions of 14 July 2025. The core objectives were to assess:
        </p>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li>The strength of the Bank&apos;s defence or claims in each matter.</li>
          <li>The sufficiency and completeness of supporting documentation.</li>
          <li>Legal, financial, procedural, operational, and reputational risks across the portfolio.</li>
          <li>The accuracy of case statuses reported to the Bank.</li>
          <li>Areas requiring immediate intervention; and</li>
          <li>Improvements needed in litigation governance, counsel oversight, and documentation management.</li>
        </ul>
        <p className="mb-4 text-justify">
          The audit further sought to evaluate external counsel performance, confirm procedural compliance, and develop recommendations that support a more proactive, structured, and risk-sensitive approach to litigation management.
        </p>

        <h3 className="text-lg font-semibold mt-8">Scope of Work</h3>
        <p className="mb-4 text-justify">
          The scope of the audit encompassed the full breadth of the Bank&apos;s 348 litigation matters, including:
        </p>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li><strong>190 matters</strong> before the High Court of Lagos State;</li>
          <li><strong>134 matters</strong> before the Court of Appeal; and</li>
          <li><strong>24 matters</strong> instituted by the Bank.</li>
        </ul>
        <p className="mb-4 text-justify">
          The review covered active, dormant, legacy, and EndSARS-affected matters. It involved an examination of pleadings, motions, rulings, judgments, appeal records, facility and security documents, internal correspondence, and counsel reports. Particular attention was given to procedural posture, including pending appeals, the need for stays of proceedings, consolidation opportunities, dismissal applications, and reactivation of dormant matters.
        </p>
        <p className="mb-4 text-justify">
          Counsel performance, reporting quality, strategic input, and filings were assessed, and each matter was evaluated for legal, financial, and reputational exposure. Clusters of related disputes, systemic issues, and high-priority cases were identified for focused management attention.
        </p>

        <h3 className="text-lg font-semibold mt-8">Methodology</h3>
        <p className="mb-4 text-justify">
          The audit was executed using a structured framework designed to ensure independence, accuracy, and alignment with the Bank&apos;s strategic objectives. The methodology comprised the following elements:
        </p>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li><strong>Engagement with the Bank:</strong> Initial engagements with the Legal and Remedial Units provided documentary baselines, clarified expectations, and established reporting protocols.</li>
          <li><strong>Engagement with External Counsel:</strong> Information was obtained from the Bank&apos;s panel of law firms, including Punuka, F.O. Akinrele, Bayo Osipitan & Co., Kunle Ogunba & Associates, Pinheiro LP, G. Elias, Templars, Aluko & Oyebode, Paul Usoro & Co., among others.</li>
          <li><strong>Court Verification and Independent Case Status Confirmation:</strong> Where discrepancies or gaps were identified, the audit team undertook court registry verification to obtain certified rulings and confirm case statuses.</li>
          <li><strong>Consolidation, Case Profiling, and Risk Assessment:</strong> All information was consolidated into a unified database to assess documentary strength, procedural posture, prospects of success, and exposure.</li>
          <li><strong>Reporting Framework:</strong> Findings were compiled into this Executive Summary, a detailed status report, and recommendations.</li>
        </ul>

        <hr className="my-8" />

        <h3 className="text-lg font-semibold">Portfolio Overview, Litigation Themes, and Key Statistics</h3>
        <p className="mb-4 text-justify">
          The Bank&apos;s litigation portfolio reflects the breadth of its operations and the lasting impact of legacy obligations. While the Bank generally maintains a strong defence position supported by executed facility letters and perfected securities, several matters exhibit structural challenges including documentation gaps, inconsistent external counsel reporting, and dormant cases.
        </p>

        <h4 className="text-md font-semibold mt-6">Key Litigation Themes</h4>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li><strong>Loan Related Claims/Pre-Emptory Actions to Forestall Debt Recovery:</strong> The most common disputes involve suits from defaulting borrowers to restrain recovery efforts.</li>
          <li><strong>High-Value Commercial Disputes:</strong> A smaller subset of matters involving large corporate facilities and structured finance contribute significantly to total exposure.</li>
          <li><strong>Legacy Oceanic Bank and AMCON/ESRC-Mapped Matters:</strong> These cases often exhibit prolonged dormancy and missing records.</li>
          <li><strong>Employment and Ex-Staff Class Actions:</strong> While individual exposure is modest, aggregated liability and reputational sensitivity are high.</li>
          <li><strong>Operational Negligence and Reputational-Sensitive Claims:</strong> Matters involving regulatory correspondence or collateral handling require carefully managed responses.</li>
          <li><strong>Real Property and Mortgage Litigation:</strong> Delays and competing title claims create operational complexity.</li>
        </ul>

        <h4 className="text-md font-semibold mt-6">Key Statistics</h4>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li>A substantial proportion of cases are defensive actions aimed at restraining enforcement.</li>
          <li>Legacy matters display significant dormancy or procedural stagnation.</li>
          <li>Many cases include strong Bank counterclaims.</li>
          <li><strong>14 matters</strong> account for over <strong>₦150 billion</strong> in financial exposure.</li>
          <li>Several matters present opportunities for discharge due to AMCON/ESRC assignments.</li>
        </ul>

        <hr className="my-8" />

        <h3 className="text-lg font-semibold">Key Findings and Systemic Risks Identified</h3>
        <p className="mb-4 text-justify">
          The audit reveals a generally strong litigation posture. However, systemic risks persist across five dimensions:
        </p>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li><strong>Borrower Financial Distress and Market Conditions:</strong> Macroeconomic volatility has driven borrower defaults and litigation.</li>
          <li><strong>Legacy Mergers and Consolidation Effects:</strong> Oceanic Bank-era matters contribute to weak documentation and procedural uncertainty.</li>
          <li><strong>Litigation as a Negotiation Tool:</strong> Many suits are instituted to gain leverage in restructuring negotiations.</li>
          <li><strong>Procedural Vulnerabilities:</strong> Risks include appeals without corresponding stay applications and inconsistent counsel reporting.</li>
          <li><strong>Dormancy and Judicial Delays:</strong> Multiple matters adjourned <em>sine die</em> or awaiting reassignment pose contingent liability risks.</li>
          <li><strong>High Financial Exposure:</strong> Fourteen matters exceed ₦150 billion in claims; class actions involve reputational sensitivity.</li>
        </ul>

        <h3 className="text-lg font-semibold mt-8">Strategic Observations</h3>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li>The Bank&apos;s strongest cases are recovery-based and supported by robust documentation.</li>
          <li>Exposure is heavily concentrated in fourteen matters requiring elevated oversight.</li>
          <li>A unified litigation governance structure is necessary to mitigate reporting gaps.</li>
          <li>Several matters are suitable for discharge, settlement, or rationalisation.</li>
          <li>Employment and class-action matters require sensitive handling due to reputational implications.</li>
          <li>Related matters require a unified strategy to avoid inconsistency.</li>
        </ul>

        <h3 className="text-lg font-semibold mt-8">Immediate Priority Themes</h3>
        <ul className="list-disc pl-6 mb-4 text-justify">
          <li><strong>High-value matters</strong> exceeding ₦150 billion require bi-weekly reporting.</li>
          <li><strong>Dormant and EndSARS-affected matters</strong> require reconstitution or dismissal strategies.</li>
          <li><strong>Appeals without stays</strong> require immediate applications to avoid prejudicial trial court activity.</li>
          <li><strong>AMCON/ESRC matters</strong> require discharge applications where the Bank is no longer a proper party.</li>
          <li><strong>Class actions and staff-related claims</strong> require careful oversight.</li>
          <li><strong>Counsel performance gaps</strong> require immediate escalation or reassignment.</li>
        </ul>

        <hr className="my-8" />

        <h3 className="text-lg font-semibold">High Priority Matters and Exposure</h3>
        <p className="mb-4 text-justify">
          The Bank&apos;s highest financial, procedural, and reputational exposure is concentrated in fourteen matters with combined claims exceeding <strong>₦150 billion</strong>.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No.</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Claim Value (₦)</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Court</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Honeywell Flour Mills Plc v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">72,291,990,705</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Loan-related / Damages</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC / CA</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">High</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Energy Shield Petrochemical Ltd v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">58,004,533,138</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FX Facility Dispute</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">High</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">3</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Suru Worldwide Ventures (FHC)</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">36,581,478,352</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Loan / AMCON-linked</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">High</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">4</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Broad Communications Ltd v. Ecobank & Ors</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">22,500,000,000</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Corporate / Shares</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC / SC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">5</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Chief Ebi Odeigah v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">17,022,603,940</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Security / Shares</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">6</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Suru Worldwide Ventures (Lagos HC)</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">20,000,000,000</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Loan / AMCON</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Lagos HC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">7</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Osigwe Foods v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">9,317,006,897</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Excess Charges / AMCON</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">8</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Wellsmart Drilling v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">6,171,000,000</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Recovery / Regulatory</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Lagos HC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">9</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Bissados Nigeria Ltd v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">3,779,129,317</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Excess Charges / AMCON</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Xath Resources Ltd v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">3,104,336,250</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Agric Credit Scheme</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FHC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">11</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Nocids Investment Nigeria Ltd v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">3,009,833,876</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Credit / BOI Funds</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Lagos HC</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">12</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Olumayowa Vincent Ayoade v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2,783,112,917</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Employment</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">NICN</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Medium</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">13</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Kingsley Ubani & 221 Ors v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2,230,000,000</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Staff Class Action</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">NICN</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">High (Reputational)</span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">14</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Uzoma Ihediohanma & 1,742 Ors v. Ecobank</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1,146,470,394</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Legacy Staff Action</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">NICN</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Medium–High</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-semibold mt-8">Strategic Recommendations</h3>
        <ol className="list-decimal pl-6 mb-4 text-justify">
          <li className="mb-3">
            <strong>Establishment of a Central Litigation Governance Framework:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Adopt a unified governance structure with a central Litigation Management Committee.</li>
              <li>Implement a monthly portfolio review cycle and a centralised litigation dashboard.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Strengthening of External Counsel Management:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Enforce standardised service thresholds and a clear escalation regime for non-performance.</li>
              <li>Reassign high-value matters to specialist firms where necessary.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Prioritisation and Active Management of High-Value Litigation:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Assign a dedicated case team and document a litigation strategy for each of the fourteen high-value matters.</li>
              <li>Conduct bi-monthly reviews and scenario planning for these cases.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Rationalisation of the Litigation Portfolio:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Pursue negotiated settlements for low-value claims and file applications to strike out improperly constituted suits.</li>
              <li>Seek discharge in matters where liabilities have been assigned to AMCON or ESRC.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Strengthened Appellate and Procedural Risk Management:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Adopt a mandatory protocol for immediate applications for stay of proceedings in all appealed matters.</li>
              <li>Maintain a consolidated appellate tracker to monitor deadlines and progress.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Addressing Dormant, Lost-File, and Sine Die Matters:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Establish a dedicated task team to engage with courts to reconstitute files and relist appropriate matters.</li>
              <li>Pursue summary or default judgments where claimants have abandoned their suits.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Improved Internal Coordination and Records Management:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Foster stronger coordination between Legal, Remedial, Risk, and Business Units.</li>
              <li>Implement a unified document-management protocol for centrally stored case records.</li>
            </ul>
          </li>
          <li className="mb-3">
            <strong>Formal Litigation Risk Framework:</strong>
            <ul className="list-disc pl-6 mt-1 text-justify">
              <li>Adopt a formal framework for litigation risk assessment and reporting.</li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  );
}