'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useMemo, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Import data
import { mattersAgainstBank } from '../../../data/matters-against-bank';
import { casesByEcobank } from '../../../data/cases-instituted-by-ecobank';
import { appeals } from '../../../data/appeals';
import { highClaimCases } from '../../../data/high-claim-cases';

// PDF generation now handled via API

// Define types for our case data
interface CaseData {
  CaseID?: number;
  id?: number;
  suitNo?: string;
  SuitNo?: string;
  parties?: string;
  Parties?: string;
  causeOfAction?: string;
  CauseOfAction?: string;
  claimsMonetary?: number;
  ClaimantMonetaryClaim?: number;
  currency?: string;
  Currency?: string;
  claimsCurrency?: string;
  court?: string;
  Court?: string;
  caseStatus?: string;
  CaseStatus?: string;
  riskAssessment?: string;
  RiskAssessment?: string;
  ReportSection?: string;
  uniqueId?: string; // Add uniqueId to the interface
  externalCounsel?: string;
  // Add other potential fields as needed
  [key: string]: string | number | undefined;
}

export default function CaseDetailPage({ params: paramsPromise }: { params: Promise<{ caseId: string }> }) {
  const params = use(paramsPromise);
  console.log('[Case Detail] CaseDetailPage rendering with params:', params);
  
  const caseIdParam = params.caseId;

  console.log('[Case Detail] Extracted caseIdParam:', caseIdParam);
  
  // Type assertion for imported data
  const mattersAgainstTheBank = mattersAgainstBank as unknown as CaseData[];
  const casesInstitutedByTheBank = casesByEcobank as unknown as CaseData[];
  const appealsData = appeals as unknown as CaseData[];
  const highClaimCasesData = highClaimCases as unknown as CaseData[];

  console.log('[Case Detail] Data loaded for detail page:', {
    mattersAgainstBank: mattersAgainstTheBank.length,
    casesInstitutedByTheBank: casesInstitutedByTheBank.length,
    appeals: appeals.length
  });

  // Combine all cases with uniqueId
  const allCases = useMemo(() => {
    console.log('[Case Detail] useMemo - combining all cases');
    const combined = [
      ...highClaimCasesData.map(item => ({ 
        ...item, 
        section: 'high-claim-cases', 
        uniqueId: `high-claim-cases-${item.CaseID || item.id}` 
      })),
      ...mattersAgainstTheBank.map(item => ({ 
        ...item, 
        section: 'matters-against', 
        uniqueId: `matters-against-${item.CaseID || item.id}` 
      })),
      ...casesInstitutedByTheBank.map(item => ({ 
        ...item, 
        section: 'cases-by-bank', 
        uniqueId: `cases-by-bank-${item.CaseID || item.id}` 
      })),
      ...appeals.map(item => ({ 
        ...item, 
        section: 'appeals', 
        uniqueId: `appeals-${item.CaseID}` 
      }))
    ];
    console.log('[Case Detail] useMemo - combined cases for detail page:', combined.length);
    return combined;
  }, []);

  // Find the case with the matching uniqueId
  const decodedCaseId = caseIdParam ? decodeURIComponent(caseIdParam) : undefined;
  console.log('[Case Detail] Decoded case ID:', decodedCaseId);
  
  const caseItem = useMemo(() => {
    if (!decodedCaseId) {
      console.log('[Case Detail] No decoded case ID available');
      return undefined;
    }
    
    console.log('[Case Detail] Searching for case with uniqueId:', decodedCaseId);
    console.log('[Case Detail] Total cases to search through:', allCases.length);
    
    const found = allCases.find(item => {
      console.log('[Case Detail] Comparing uniqueIds:', { itemUniqueId: item.uniqueId, decodedCaseId, match: item.uniqueId === decodedCaseId });
      return item.uniqueId === decodedCaseId;
    });
    
    console.log('[Case Detail] Found case:', found);
    return found;
  }, [allCases, decodedCaseId]);

  // If case not found, show 404
  if (!caseItem || !decodedCaseId) {
    console.log('[Case Detail] Case not found or no identifier, showing 404 page');
    console.log('[Case Detail] Params were:', params);
    console.log('[Case Detail] Decoded identifier was:', decodedCaseId);
    notFound();
    return null;
  }

  console.log('[Case Detail] Rendering case details for:', caseItem);

  // Extract common fields with fallbacks for different data structures
  // Use type assertion to avoid TypeScript errors while maintaining functionality
  const caseId = (caseItem as any).CaseID ?? (caseItem as any).id ?? 'N/A';
  const suitNo = (caseItem as any).SuitNo ?? (caseItem as any).suitNo ?? (caseItem as any).AppealNo ?? (caseItem as any).OriginalSuitNo ?? 'N/A';
  const parties = (caseItem as any).Parties ?? (caseItem as any).parties ?? (caseItem as any).Appellant ?? 'N/A';
  const causeOfAction = (caseItem as any).CauseOfAction ?? (caseItem as any).causeOfAction ?? (caseItem as any).NatureOfAppeal ?? 'N/A';
  const monetaryClaim = (caseItem as any).ClaimantMonetaryClaim ?? (caseItem as any).claimsMonetary ?? (caseItem as any).CounterClaimAmount ?? 0;
  const currency = (caseItem as any).Currency ?? (caseItem as any).currency ?? (caseItem as any).claimsCurrency ?? 'N/A';
  const court = (caseItem as any).Court ?? (caseItem as any).court ?? (caseItem as any).CourtName ?? 'N/A';
  const status = (caseItem as any).CaseStatus ?? (caseItem as any).caseStatus ?? (caseItem as any).Status ?? 'N/A';
  const risk = (caseItem as any).RiskAssessment ?? (caseItem as any).riskAssessment ?? 'N/A';
  const externalCounsel = (caseItem as any).externalCounsel ?? (caseItem as any).ExternalCounsel ?? 'N/A';

  console.log('[Case Detail] Extracted case details:', {
    caseId, suitNo, parties, causeOfAction, monetaryClaim, currency, court, status, risk
  });

  // Get all properties of the case item to display additional details
  const additionalDetails = Object.entries(caseItem).filter(([key]) =>
    !['CaseID', 'id', 'suitNo', 'SuitNo', 'parties', 'Parties', 'causeOfAction',
      'CauseOfAction', 'claimsMonetary', 'ClaimantMonetaryClaim', 'currency',
      'Currency', 'claimsCurrency', 'court', 'Court', 'caseStatus', 'CaseStatus', 'riskAssessment',
      'RiskAssessment', 'ReportSection', 'uniqueId', 'section', 'externalCounsel', 'ExternalCounsel'].includes(key)
  );
  
  console.log('[Case Detail] Additional details count:', additionalDetails.length);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-between items-center">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            onClick={() => console.log('[Case Detail] Back to dashboard link clicked')}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
          <button
            onClick={async () => {
              console.log('[Case Detail] Generate PDF button clicked');
              try {
                // Show loading indicator
                const loadingIndicator = document.createElement('div');
                loadingIndicator.innerText = 'Generating PDF...';
                loadingIndicator.style.position = 'fixed';
                loadingIndicator.style.top = '50%';
                loadingIndicator.style.left = '50%';
                loadingIndicator.style.transform = 'translate(-50%, -50%)';
                loadingIndicator.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
                loadingIndicator.style.color = 'white';
                loadingIndicator.style.padding = '20px';
                loadingIndicator.style.borderRadius = '5px';
                loadingIndicator.style.zIndex = '9999';
                document.body.appendChild(loadingIndicator);

                // Generate PDF via API
                const response = await fetch(`/api/generate-all-cases-pdf?caseId=${encodeURIComponent(decodedCaseId || '')}`);

                if (response.ok) {
                  console.log('[Case Detail] PDF generation successful');
                  // Create a blob from the response
                  const blob = await response.blob();

                  // Create a download link
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Case-${caseId}.pdf`;
                  document.body.appendChild(a);
                  a.click();

                  // Clean up
                  window.URL.revokeObjectURL(url);
                  document.body.removeChild(a);
                } else {
                  console.error('[Case Detail] Failed to generate PDF:', response.status);
                  alert('Failed to generate PDF. Please try again.');
                }

                // Remove loading indicator
                document.body.removeChild(loadingIndicator);
              } catch (error) {
                console.error('[Case Detail] Error generating PDF:', error);
                // Remove loading indicator if it exists
                const existingIndicator = document.querySelector('div[style*="z-index: 9999"]');
                if (existingIndicator) {
                  document.body.removeChild(existingIndicator);
                }
                alert('Error generating PDF. Please try again.');
              }
            }}
            className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Generate PDF
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden" id="case-detail-content">
          <div className="px-6 py-5 border-b border-gray-200">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Case {caseId}</h1>
                {suitNo !== 'N/A' && (
                  <p className="text-gray-600 mt-1">Suit No: {suitNo}</p>
                )}
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                risk === 'Low' ? 'bg-green-100 text-green-800' :
                risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                risk === 'High' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {risk} Risk
              </span>
            </div>
          </div>

          <div className="px-6 py-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Case Information</h2>
                <dl className="space-y-4">
                  {parties !== 'N/A' && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Parties</dt>
                      <dd className="mt-1 text-sm text-gray-900">{parties}</dd>
                    </div>
                  )}
                  {causeOfAction !== 'N/A' && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Cause of Action</dt>
                      <dd className="mt-1 text-sm text-gray-900">{causeOfAction}</dd>
                    </div>
                  )}
                  {monetaryClaim > 0 && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Monetary Claim</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {currency} {monetaryClaim.toLocaleString()}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Court Information</h2>
                <dl className="space-y-4">
                  {court !== 'N/A' && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Court</dt>
                      <dd className="mt-1 text-sm text-gray-900">{court}</dd>
                    </div>
                  )}
                  {status !== 'N/A' && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Status</dt>
                      <dd className="mt-1 text-sm text-gray-900">{status}</dd>
                    </div>
                  )}
                  {externalCounsel !== 'N/A' && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">External Counsel</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        <Link 
                          href={`/external-counsel/${encodeURIComponent(externalCounsel)}`}
                          className="text-blue-600 hover:text-blue-800 hover:underline"
                          onClick={() => console.log('[Case Detail] External counsel link clicked:', externalCounsel)}
                        >
                          {externalCounsel}
                        </Link>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            {additionalDetails.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Additional Details</h2>
                <div className="bg-gray-50 rounded-lg p-4">
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {additionalDetails.filter(([key, value]) => 
                      value !== null && 
                      value !== undefined && 
                      value !== 'null' && 
                      value !== 'N/A' && 
                      value !== ''
                    ).map(([key, value], index) => {
                      console.log('[Case Detail] Processing additional detail:', key, value);
                      // Check if the key contains 'Monetary' or 'Counterclaim' to apply currency formatting
                      const isMonetaryValue = key.toLowerCase().includes('monetary') || 
                                              key.toLowerCase().includes('counterclaim') ||
                                              key.toLowerCase().includes('claim');
                      
                      // Format monetary values with commas and 2 decimal places
                      let displayValue = String(value);
                      if (isMonetaryValue && typeof value === 'number' && !isNaN(value)) {
                        // Find currency for this case
                        const currency = (caseItem as any).Currency || (caseItem as any).currency || '₦';
                        displayValue = `${currency} ${value.toLocaleString('en-NG', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}`;
                        console.log('[Case Detail] Formatted monetary value:', displayValue);
                      } else if (typeof value === 'number' && !isNaN(value)) {
                        // Format other numeric values with commas
                        displayValue = value.toLocaleString('en-NG', {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 2
                        });
                        console.log('[Case Detail] Formatted numeric value:', displayValue);
                      }

                      return (
                        <div key={index} className="border-b border-gray-200 pb-2">
                          <dt className="text-sm font-medium text-gray-500 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            {displayValue}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            )}
            
            {/* Logos Section */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
              <div className="w-24 h-auto">
                <img 
                  src="/law-firm-logo/jackson etti and edu logo.png" 
                  alt="Jackson Etti & Edu Logo" 
                  className="max-w-full h-auto object-contain"
                />
              </div>
              <div className="w-24 h-auto">
                <img 
                  src="/client-logo/Ecobank_Logo.svg.png" 
                  alt="Ecobank Logo" 
                  className="max-w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}