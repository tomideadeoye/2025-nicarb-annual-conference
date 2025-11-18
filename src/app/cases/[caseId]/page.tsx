'use client';

import React, { useMemo, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Import data
import mattersAgainstTheBankData from '../../../data/mattersAgainstTheBank.json';
import casesInstitutedByTheBankData from '../../../data/casesInstitutedByTheBank.json';
import appealsData from '../../../data/appeals.json';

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
  console.log('CaseDetailPage rendering with params:', params);
  
  const caseIdParam = params.caseId;

  console.log('Extracted caseIdParam:', caseIdParam);
  
  // Type assertion for imported data
  const mattersAgainstTheBank = mattersAgainstTheBankData as CaseData[];
  const casesInstitutedByTheBank = casesInstitutedByTheBankData as CaseData[];
  const appeals = appealsData as CaseData[];

  console.log('Data loaded for detail page:', {
    mattersAgainstTheBank: mattersAgainstTheBank.length,
    casesInstitutedByTheBank: casesInstitutedByTheBank.length,
    appeals: appeals.length
  });

  // Combine all cases with uniqueId
  const allCases = useMemo(() => {
    const combined = [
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
        uniqueId: `appeals-${item.CaseID || item.id}` 
      }))
    ];
    console.log('Combined cases for detail page:', combined.length);
    return combined;
  }, []);

  // Find the case with the matching uniqueId
  const decodedCaseId = caseIdParam ? decodeURIComponent(caseIdParam) : undefined;
  console.log('Decoded case ID:', decodedCaseId);
  
  const caseItem = useMemo(() => {
    if (!decodedCaseId) {
      console.log('No decoded case ID available');
      return undefined;
    }
    
    console.log('Searching for case with uniqueId:', decodedCaseId);
    console.log('Total cases to search through:', allCases.length);
    
    const found = allCases.find(item => {
      console.log('Comparing uniqueIds:', { itemUniqueId: item.uniqueId, decodedCaseId, match: item.uniqueId === decodedCaseId });
      return item.uniqueId === decodedCaseId;
    });
    
    console.log('Found case:', found);
    return found;
  }, [allCases, decodedCaseId]);

  // If case not found, show 404
  if (!caseItem || !decodedCaseId) {
    console.log('Case not found or no identifier, showing 404 page');
    console.log('Params were:', params);
    console.log('Decoded identifier was:', decodedCaseId);
    notFound();
    return null;
  }

  console.log('Rendering case details for:', caseItem);

  // Extract common fields with fallbacks for different data structures
  const caseId = caseItem.CaseID || caseItem.id || 'N/A';
  const suitNo = caseItem.SuitNo || caseItem.suitNo || 'N/A';
  const parties = caseItem.Parties || caseItem.parties || 'N/A';
  const causeOfAction = caseItem.CauseOfAction || caseItem.causeOfAction || 'N/A';
  const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0;
  const currency = caseItem.Currency || caseItem.currency || caseItem.claimsCurrency || 'N/A';
  const court = caseItem.Court || caseItem.court || 'N/A';
  const status = caseItem.CaseStatus || caseItem.caseStatus || 'N/A';
  const risk = caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A';
  const externalCounsel = caseItem.externalCounsel || 'N/A';

  console.log('Extracted case details:', {
    caseId, suitNo, parties, causeOfAction, monetaryClaim, currency, court, status, risk
  });

  // Get all properties of the case item to display additional details
  const additionalDetails = Object.entries(caseItem).filter(([key]) =>
    !['CaseID', 'id', 'suitNo', 'SuitNo', 'parties', 'Parties', 'causeOfAction',
      'CauseOfAction', 'claimsMonetary', 'ClaimantMonetaryClaim', 'currency',
      'Currency', 'claimsCurrency', 'court', 'Court', 'caseStatus', 'CaseStatus', 'riskAssessment',
      'RiskAssessment', 'ReportSection', 'uniqueId', 'section', 'externalCounsel'].includes(key)
  );
  
  console.log('Additional details count:', additionalDetails.length);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            onClick={() => console.log('Back to dashboard link clicked')}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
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
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Parties</dt>
                    <dd className="mt-1 text-sm text-gray-900">{parties}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Cause of Action</dt>
                    <dd className="mt-1 text-sm text-gray-900">{causeOfAction}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Monetary Claim</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {currency} {monetaryClaim.toLocaleString()}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Court Information</h2>
                <dl className="space-y-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Court</dt>
                    <dd className="mt-1 text-sm text-gray-900">{court}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Status</dt>
                    <dd className="mt-1 text-sm text-gray-900">{status}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">External Counsel</dt>
                    <dd className="mt-1 text-sm text-gray-900">{externalCounsel}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {additionalDetails.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Additional Details</h2>
                <div className="bg-gray-50 rounded-lg p-4">
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {additionalDetails.map(([key, value], index) => {
                      // Check if the key contains 'Monetary' or 'Counterclaim' to apply currency formatting
                      const isMonetaryValue = key.toLowerCase().includes('monetary') || 
                                              key.toLowerCase().includes('counterclaim') ||
                                              key.toLowerCase().includes('claim');
                      
                      // Format monetary values with commas and 2 decimal places
                      let displayValue = String(value);
                      if (isMonetaryValue && typeof value === 'number' && !isNaN(value)) {
                        // Find currency for this case
                        const currency = caseItem.Currency || caseItem.currency || '₦';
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