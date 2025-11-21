'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

// Import data
import { mattersAgainstBank } from '../../../data/matters-against-bank'
import { casesByEcobank } from '../../../data/cases-instituted-by-ecobank'
import { appeals } from '../../../data/appeals'
import { lawFirmMappings } from '../../../data/lawFirmMappings'

// Import utility functions
import { standardizeLawFirmName, handleMultipleLawFirms } from '../../../lib/utils'

// Import types
import { MattersAgainstBankItem, CasesByEcobankItem, AppealsItem } from '../../../data/types'

// Type for law firm mappings
interface LawFirmMappings {
  mappings: Record<string, string[]>
  defaultMappings: Record<string, string>
}

// Define types for our case data
interface CaseData {
  CaseID?: number
  id?: number
  suitNo?: string
  SuitNo?: string
  parties?: string
  Parties?: string
  causeOfAction?: string
  CauseOfAction?: string
  claimsMonetary?: number
  ClaimantMonetaryClaim?: number
  currency?: string
  Currency?: string
  court?: string
  Court?: string
  caseStatus?: string
  CaseStatus?: string
  riskAssessment?: string
  RiskAssessment?: string
  ReportSection?: string
  ExternalCounsel?: string
  externalCounsel?: string
  section?: string
  // Add other potential fields as needed
  [key: string]: string | number | undefined
}

export default function ExternalCounselDetailPage({ params }: { params: Promise<{ counselName: string }> }) {
  // Unwrap the params promise
  const unwrappedParams = React.use(params)
  
  // Type assertion for imported data
  const mattersAgainstTheBank = mattersAgainstBank as unknown as CaseData[]
  const casesInstitutedByTheBank = casesByEcobank as unknown as CaseData[]
  const allAppeals = appeals as unknown as CaseData[]
  const lawFirmMappingsData = lawFirmMappings as LawFirmMappings

  const decodedCounselName = decodeURIComponent(unwrappedParams.counselName)

  // Standardize the decoded counsel name from the URL
  const standardizedCounselName = useMemo(() => {
    return standardizeLawFirmName(decodedCounselName, lawFirmMappingsData)
  }, [decodedCounselName, lawFirmMappingsData])

  // Combine all cases
  const allCases = useMemo(() => {
    const combined = [
      ...mattersAgainstTheBank.map(item => ({
        ...item,
        section: 'matters-against'
      })),
      ...casesInstitutedByTheBank.map(item => ({
        ...item,
        section: 'cases-by-bank'
      })),
      ...allAppeals.map(item => ({
        ...item,
        section: 'appeals'
      }))
    ]
    return combined
  }, [])

  // Filter cases for this specific counsel
  const counselCases = useMemo(() => {
    return allCases.filter(caseItem => {
      const originalCounselName = caseItem.ExternalCounsel || caseItem.externalCounsel || 'Not Specified'
      const counselNames = handleMultipleLawFirms(originalCounselName, lawFirmMappingsData)
      
      // Check if any of the standardized counsel names match the standardized counsel name from the URL
      return counselNames.some((name: string) => {
        // Standardize the name from case data and compare with the standardized name from URL
        const standardizedName = standardizeLawFirmName(name, lawFirmMappingsData)
        console.log(`Comparing: "${standardizedName}" (from case data) with "${standardizedCounselName}" (from URL)`)
        return standardizedName === standardizedCounselName
      })
    })
  }, [allCases, standardizedCounselName, lawFirmMappingsData])

  // If no cases found for this counsel, show 404
  if (counselCases.length === 0 && decodedCounselName !== 'Not Specified') {
    notFound()
    return null
  }

  // Calculate statistics
  const casesAgainstBank = counselCases.filter(caseItem =>
    caseItem.section === 'matters-against' || caseItem.section === 'matters-against-101'
  ).length

  const casesByBank = counselCases.filter(caseItem =>
    caseItem.section === 'cases-by-bank'
  ).length

  const appealCount = counselCases.filter(caseItem =>
    caseItem.section === 'appeals'
  ).length

  const totalExposure = counselCases.reduce((sum, caseItem) => {
    const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0
    return sum + monetaryClaim
  }, 0)

  // Function to generate PDF for external counsel cases
  const handleGenerateExternalCounselPDF = async () => {
    console.log('[External Counsel] handleGenerateExternalCounselPDF called for', standardizedCounselName);
    try {
      // Show loading indicator
      const loadingIndicator = document.createElement('div');
      loadingIndicator.innerText = `Generating PDF for ${standardizedCounselName} cases... This may take a few moments.`;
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

      console.log('[External Counsel] Starting PDF generation via API for', counselCases.length, 'cases');

      // Send external counsel cases to the API
      const response = await fetch('/api/generate-external-counsel-cases-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cases: counselCases,
          counselName: standardizedCounselName
        }),
      });

      if (response.ok) {
        console.log('[External Counsel] External counsel cases PDF generation successful, downloading file');
        // Remove loading indicator
        document.body.removeChild(loadingIndicator);

        // Create a blob from the response
        const blob = await response.blob();

        // Create a download link
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${standardizedCounselName.replace(/[^a-zA-Z0-9]/g, '-')}-cases.pdf`;
        document.body.appendChild(a);
        a.click();

        // Clean up
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        console.log('[External Counsel] External counsel cases PDF download completed');
      } else {
        console.error('[External Counsel] Failed to generate external counsel cases PDF:', response.status);
        // Remove loading indicator
        document.body.removeChild(loadingIndicator);

        // Show error message
        const errorIndicator = document.createElement('div');
        errorIndicator.innerText = 'Failed to generate external counsel cases PDF. Please try again.';
        errorIndicator.style.position = 'fixed';
        errorIndicator.style.top = '50%';
        errorIndicator.style.left = '50%';
        errorIndicator.style.transform = 'translate(-50%, -50%)';
        errorIndicator.style.backgroundColor = 'rgba(255, 0, 0, 0.8)';
        errorIndicator.style.color = 'white';
        errorIndicator.style.padding = '20px';
        errorIndicator.style.borderRadius = '5px';
        errorIndicator.style.zIndex = '9999';
        document.body.appendChild(errorIndicator);

        // Remove error indicator after 3 seconds
        setTimeout(() => {
          document.body.removeChild(errorIndicator);
        }, 3000);
      }
    } catch (error) {
      console.error('[External Counsel] Error generating external counsel cases PDF:', error);

      // Remove any existing loading indicator
      const existingIndicator = document.querySelector('div[style*="z-index: 9999"]');
      if (existingIndicator) {
        document.body.removeChild(existingIndicator);
      }

      // Show error message
      const errorIndicator = document.createElement('div');
      errorIndicator.innerText = 'Error generating external counsel cases PDF. Please try again.';
      errorIndicator.style.position = 'fixed';
      errorIndicator.style.top = '50%';
      errorIndicator.style.left = '50%';
      errorIndicator.style.transform = 'translate(-50%, -50%)';
      errorIndicator.style.backgroundColor = 'rgba(255, 0, 0, 0.8)';
      errorIndicator.style.color = 'white';
      errorIndicator.style.padding = '20px';
      errorIndicator.style.borderRadius = '5px';
      errorIndicator.style.zIndex = '9999';
      document.body.appendChild(errorIndicator);

      // Remove error indicator after 3 seconds
      setTimeout(() => {
        document.body.removeChild(errorIndicator);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/external-counsel"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Schedule of External Counsel
          </Link>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{standardizedCounselName}</h1>
          <p className="text-gray-600 mb-4">Detailed view of cases handled by this counsel</p>
          {/* Add button to generate PDF for external counsel cases */}
          <button
            onClick={handleGenerateExternalCounselPDF}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Generate All Cases PDF
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-gray-900">{counselCases.length}</div>
            <div className="text-gray-600">Total Cases</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-red-600">{casesAgainstBank}</div>
            <div className="text-gray-600">Cases Against Bank</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-green-600">{casesByBank}</div>
            <div className="text-gray-600">Cases By Bank</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-blue-600">{appealCount}</div>
            <div className="text-gray-600">Appeals</div>
          </div>
        </div>

        {/* Total Exposure */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="text-lg font-semibold text-gray-900 mb-2">Total Financial Exposure</div>
          <div className="text-3xl font-bold text-gray-900">
            ₦{totalExposure.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        {/* Cases Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">Cases Handled</h2>
            <p className="text-gray-600 mt-1">Total cases: {counselCases.length}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Case ID
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Suit No
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Parties
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Section
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monetary Claim
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {counselCases.map((caseItem, index) => {
                  const caseId = caseItem.CaseID || caseItem.id || 'N/A'
                  const suitNo = caseItem.SuitNo || caseItem.suitNo || 'N/A'
                  const parties = caseItem.Parties || caseItem.parties || 'N/A'
                  const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0
                  const currency = caseItem.Currency || caseItem.currency || 'NGN'
                  const status = caseItem.CaseStatus || caseItem.caseStatus || 'N/A'

                  let sectionName = ''
                  switch (caseItem.section) {
                    case 'matters-against':
                      sectionName = 'Matters Against Bank'
                      break
                    case 'matters-against-101':
                      sectionName = 'Matters Against Bank (101+)'
                      break
                    case 'cases-by-bank':
                      sectionName = 'Cases By Bank'
                      break
                    case 'appeals':
                      sectionName = 'Appeals'
                      break
                    default:
                      sectionName = caseItem.section || 'Unknown'
                  }

                  // Extract caseId for linking to case details
                  const caseIdValue = caseItem.CaseID || caseItem.id || 'N/A';
                  const uniqueId = `${caseItem.section}-${caseIdValue}`;
                  
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link href={`/cases/${encodeURIComponent(uniqueId)}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                          {caseIdValue}
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link href={`/cases/${encodeURIComponent(uniqueId)}`} className="text-sm text-blue-600 hover:text-blue-800">
                          {suitNo}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <Link href={`/cases/${encodeURIComponent(uniqueId)}`} className="text-sm text-blue-600 hover:text-blue-800 max-w-xs truncate" title={parties}>
                          {parties}
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{sectionName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {currency} {monetaryClaim.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{status}</div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}