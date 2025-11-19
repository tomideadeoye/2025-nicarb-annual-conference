'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExecutiveSummary } from '../components/executive-summary';

// Import data
import { mattersAgainstBank } from '../data/matters-against-bank';
import { casesByEcobank } from '../data/cases-instituted-by-ecobank';
import { appeals } from '../data/appeals';
import { highClaimCases } from '../data/high-claim-cases';
import { getAllCases, CaseData } from '../data/all-cases';

// Import PDF generator
import { generateAllCasesPDFServer } from '../lib/pdf-generator';

export default function Home() {
  const [activeView, setActiveView] = useState<'executive-summary' | 'dashboard' | 'external-counsel'>('executive-summary');
  const router = useRouter();
  
  // Redirect to external counsel page when that view is selected
  useEffect(() => {
    if (activeView === 'external-counsel') {
      router.push('/external-counsel');
    }
  }, [activeView, router]);

  // Helper functions for view comparisons
  const isExecutiveSummaryView = activeView === 'executive-summary';
  const isDashboardView = activeView === 'dashboard';
  const isExternalCounselView = activeView === 'external-counsel';

  // State for filters (moved to top level to comply with React hooks rules)
  const [selectedRisk, setSelectedRisk] = useState<string>('All');
  const [activeSection, setActiveSection] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [monetaryRange, setMonetaryRange] = useState<string>('all');
  const [orderBy, setOrderBy] = useState<string>('default');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Type assertion for imported data
  const mattersAgainstTheBank = mattersAgainstBank as unknown as CaseData[];
  const casesInstitutedByTheBank = casesByEcobank as unknown as CaseData[];
  const appealsData = appeals as unknown as CaseData[];
  const highClaimCasesData = highClaimCases as unknown as CaseData[];

  // Combine all cases for filtering
  const allCases = useMemo(() => {
    return getAllCases() as unknown as (CaseData & { section: string; uniqueId: string })[];
  }, []);

  // Filter cases based on selected filters
  const filteredCases = useMemo(() => {
    return allCases.filter(caseItem => {
      // Filter by risk level
      const risk = caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A';
      if (selectedRisk !== 'All' && risk !== selectedRisk) {
        return false;
      }

      // Filter by section
      if (activeSection !== 'all' && caseItem.section !== activeSection) {
        return false;
      }

      // Filter by category
      if (categoryFilter !== 'all' && caseItem.category !== categoryFilter) {
        return false;
      }

      // Filter by status
      if (statusFilter !== 'all') {
        const caseStatus = caseItem.CaseStatus || caseItem.caseStatus || 'N/A';
        // Map the status filter options to actual case statuses
        const statusMapping: Record<string, string[]> = {
          'Pending Matters': ['Pending', 'Active', 'Ongoing'],
          'Dormant Matters': ['Dormant', 'Inactive', 'Stalled'],
          'Inconclusive Matters': ['Inconclusive', 'Undecided', 'Pending Decision'],
          'Concluded Matters': ['Concluded', 'Closed', 'Settled', 'Resolved']
        };

        const mappedStatuses = statusMapping[statusFilter] || [statusFilter];
        if (!mappedStatuses.includes(caseStatus)) {
          return false;
        }
      }

      // Filter by monetary range
      const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0;
      if (monetaryRange !== 'all') {
        if (monetaryRange === 'none') {
          if (monetaryClaim > 0) return false;
        } else {
          const [min, max] = monetaryRange.split('-');
          if (max) {
            if (monetaryClaim < Number(min) || monetaryClaim > Number(max)) return false;
          } else {
            if (monetaryClaim < Number(min.replace('+', ''))) return false;
          }
        }
      }

      // Search across all fields if search query exists
      if (searchQuery) {
        const searchString = searchQuery.toLowerCase();
        const caseValues = Object.values(caseItem).join(' ').toLowerCase();
        return caseValues.includes(searchString);
      }

      return true;
    });
  }, [allCases, selectedRisk, activeSection, categoryFilter, statusFilter, monetaryRange, searchQuery]);

  // Apply ordering
  const orderedCases = useMemo(() => {
    const cases = [...filteredCases];
    if (orderBy === 'highest') {
      cases.sort((a, b) => {
        const claimA = a.ClaimantMonetaryClaim || a.claimsMonetary || 0;
        const claimB = b.ClaimantMonetaryClaim || b.claimsMonetary || 0;
        return claimB - claimA;
      });
    } else if (orderBy === 'lowest') {
      cases.sort((a, b) => {
        const claimA = a.ClaimantMonetaryClaim || a.claimsMonetary || 0;
        const claimB = b.ClaimantMonetaryClaim || b.claimsMonetary || 0;
        return claimA - claimB;
      });
    }
    return cases;
  }, [filteredCases, orderBy]);

  // Get unique risk levels for filter dropdown
  const riskLevels = useMemo(() => {
    return ['All', ...new Set(allCases.map(caseItem => caseItem.RiskAssessment || caseItem.riskAssessment || 'N/A'))];
  }, [allCases]);

  // Define the categories
  const categories = [
    'all',
    'Debt Recovery',
    'Pre-emptory actions against Debt Recovery Actions the Bank',
    'Labour and Employment-Related matters',
    'Property Disputes',
    'Fundamental Right Actions',
    'Defamation',
    'Intellectual Property Disputes',
    'Contractual Disputes',
    'Banker/Customer Relationship',
    'Action by/against Regulators',
    'Garnishee Proceedings'
  ];

  // Define the status options
  const statusOptions = [
    'all',
    'Pending Matters',
    'Dormant Matters',
    'Inconclusive Matters',
    'Concluded Matters'
  ];

  // Calculate section counts for badges
  const sectionCounts = useMemo(() => {
    return {
      all: allCases.length,
      'high-claim-cases': allCases.filter(item => item.section === 'high-claim-cases').length,
      'matters-against': allCases.filter(item => item.section === 'matters-against').length,
      'cases-by-bank': allCases.filter(item => item.section === 'cases-by-bank').length,
      appeals: allCases.filter(item => item.section === 'appeals').length
    };
  }, [allCases]);

  // Function to generate PDF for all cases
  const handleGenerateAllCasesPDF = async () => {
    try {
      // Fetch all cases data from API
      const response = await fetch('/api/generate-all-cases-pdf');
      const data = await response.json();
      
      if (data.success && data.cases) {
        // Generate PDF using the fetched data
        await generateAllCasesPDFServer(data.cases, 'all-cases-report');
      } else {
        console.error('Failed to fetch cases data for PDF generation');
      }
    } catch (error) {
      console.error('Error generating all cases PDF:', error);
    }
  };

  // Function to render a case card
  const renderCaseCard = (caseItem: CaseData & { section: string }, index: number) => {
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

    // Create a unique identifier for the case using ID and parties
    // This ensures we have a reliable way to link to the detail page
    // We need to be more careful with special characters that might cause URL issues
    const encodedSuitNo = encodeURIComponent(suitNo);

    // Ensure uniqueId is a string
    const uniqueId = caseItem.uniqueId || `case-${caseId}`;

    return (
      <Link href={`/cases/${encodeURIComponent(uniqueId)}`} className="block h-full">
        <div
          className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col overflow-hidden"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1 min-w-0">
              {caseItem.section === 'appeals' && appealNo !== 'N/A' ? (
                <h3 className="font-semibold text-lg text-gray-900 truncate">Appeal No: {appealNo}</h3>
              ) : suitNo !== 'N/A' ? (
                <h3 className="font-semibold text-lg text-gray-900 truncate">Suit No: {suitNo}</h3>
              ) : (
                <h3 className="font-semibold text-lg text-gray-900 truncate">Case ID: {caseId}</h3>
              )}
              <p className="text-sm text-gray-600 mt-1 truncate">Case ID: {caseId}</p>
              <p className="text-sm text-gray-600 mt-1 truncate">Parties: {parties}</p>
            </div>
            <div className="flex flex-col items-end space-y-1">
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                sectionName === 'High Claim Cases' ? 'bg-purple-100 text-purple-800' :
                sectionName === 'Matters Against Bank' ? 'bg-red-100 text-red-800' :
                sectionName === 'Appeals' ? 'bg-yellow-100 text-yellow-800' :
                sectionName === 'Cases By Bank' ? 'bg-green-100 text-green-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {sectionName}
              </span>
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                risk === 'Low' ? 'bg-green-100 text-green-800' :
                risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                risk === 'High' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {risk} Risk
              </span>
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex-1 overflow-hidden">
              <p className="text-sm text-gray-600 mb-2 line-clamp-2 overflow-hidden">Cause of Action: {causeOfAction}</p>
              <p className="text-sm text-gray-600 mb-3">
                Claim: {currency} {monetaryClaim.toLocaleString()}
              </p>
            </div>

            <div className="flex justify-between items-center text-sm pt-3 border-t border-gray-100 overflow-hidden">
              <span className="text-gray-600 truncate max-w-[50%] overflow-hidden">Court: {court}</span>
              <span className={`font-medium whitespace-nowrap ml-2 ${
                status === 'Active' || status === 'Pending' ? 'text-blue-600' :
                status === 'Concluded' ? 'text-green-600' :
                'text-gray-600'
              }`}>
                {status}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  };

  // For external counsel view, we'll redirect to the external counsel page
  if (activeView === 'external-counsel') {
    return null;
  }

  // Dashboard view
  if (activeView === 'dashboard') {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Toggle Buttons */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button
                type="button"
                onClick={() => setActiveView('executive-summary')}
                className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                  isExecutiveSummaryView
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                Executive Summary
              </button>
              <button
                type="button"
                onClick={() => setActiveView('dashboard')}
                className={`px-4 py-2 text-sm font-medium ${
                  isDashboardView
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border-t border-b border-gray-200'
                }`}
              >
                Final Report Dashboard
              </button>
              <button
                type="button"
                onClick={() => setActiveView('external-counsel')}
                className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                  isExternalCounselView
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                Schedule of External Counsel
              </button>
            </div>
          </div>

          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Compass – Ecobank Litigation Audit Dashboard</h1>
            {/* Add button to generate PDF for all cases */}
            <button
              onClick={handleGenerateAllCasesPDF}
              className="mt-4 inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Generate All Cases PDF
            </button>
          </div>

          {/* Filters Section */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search cases (by case ID, suit number, parties, court, etc.)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveSection('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                    activeSection === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All Cases
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    activeSection === 'all'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {sectionCounts.all}
                  </span>
                </button>
                <button
                  onClick={() => setActiveSection('high-claim-cases')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                    activeSection === 'high-claim-cases'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  High Claim Cases
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    activeSection === 'high-claim-cases'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {sectionCounts['high-claim-cases']}
                  </span>
                </button>
                <button
                  onClick={() => setActiveSection('matters-against')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                    activeSection === 'matters-against'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Matters Against Bank
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    activeSection === 'matters-against'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {sectionCounts['matters-against']}
                  </span>
                </button>

                <button
                  onClick={() => setActiveSection('appeals')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                    activeSection === 'appeals'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Appeals
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    activeSection === 'appeals'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {sectionCounts.appeals}
                  </span>
                </button>
                <button
                  onClick={() => setActiveSection('cases-by-bank')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                    activeSection === 'cases-by-bank'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Cases By Bank
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    activeSection === 'cases-by-bank'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {sectionCounts['cases-by-bank']}
                  </span>
                </button>
              </div>

              <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
                <div className="flex items-center">
                  <label htmlFor="category-filter" className="mr-2 text-sm font-medium text-gray-700">
                    Category:
                  </label>
                  <select
                    id="category-filter"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="block w-full px-3 py-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <label htmlFor="status-filter" className="mr-2 text-sm font-medium text-gray-700">
                    Status:
                  </label>
                  <select
                    id="status-filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="block w-full px-3 py-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status === 'all' ? 'All Statuses' : status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <label htmlFor="risk-filter" className="mr-2 text-sm font-medium text-gray-700">
                      Risk Level:
                    </label>
                    <select
                      id="risk-filter"
                      value={selectedRisk}
                      onChange={(e) => setSelectedRisk(e.target.value)}
                      className="block w-full px-3 py-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    >
                      {riskLevels.map((risk) => (
                        <option key={risk} value={risk}>
                          {risk}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center">
                    <label htmlFor="order-filter" className="mr-2 text-sm font-medium text-gray-700">
                      Order By:
                    </label>
                    <select
                      id="order-filter"
                      value={orderBy}
                      onChange={(e) => setOrderBy(e.target.value)}
                      className="block w-full px-3 py-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    >
                      <option value="default">Default</option>
                      <option value="highest">Highest Claims</option>
                      <option value="lowest">Lowest Claims</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center">
                <label htmlFor="monetary-filter" className="mr-2 text-sm font-medium text-gray-700">
                  Monetary Claim:
                </label>
                <select
                  id="monetary-filter"
                  value={monetaryRange}
                  onChange={(e) => setMonetaryRange(e.target.value)}
                  className="block w-full px-3 py-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                >
                  <option value="all">All Claims</option>
                  <option value="none">No Monetary Claim</option>
                  <option value="0-10000000">Under ₦10M</option>
                  <option value="10000000-50000000">₦10M - ₦50M</option>
                  <option value="50000000-100000000">₦50M - ₦100M</option>
                  <option value="100000000-500000000">₦100M - ₦500M</option>
                  <option value="500000000+">Over ₦500M</option>
                </select>
              </div>

              <div className="text-sm text-gray-600">
                Showing {orderedCases.length} of {allCases.length} cases
                {searchQuery && (
                  <span> for &quot;{searchQuery}&quot;</span>
                )}
              </div>
            </div>
          </div>

          {/* Cases Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orderedCases.map((caseItem, index) =>
              <div key={`${caseItem.section}-${index}`}>
                {renderCaseCard(caseItem, index)}
              </div>
            )}
          </div>

          {orderedCases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                {searchQuery
                  ? `No cases match your search for "${searchQuery}".`
                  : "No cases match the current filters."}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default to Executive Summary view
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toggle Buttons */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              onClick={() => setActiveView('executive-summary')}
              className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                isExecutiveSummaryView
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Executive Summary
            </button>
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className={`px-4 py-2 text-sm font-medium ${
                isDashboardView
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border-t border-b border-gray-200'
              }`}
            >
              Final Report Dashboard
            </button>
            <button
              type="button"
              onClick={() => setActiveView('external-counsel')}
              className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                isExternalCounselView
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Schedule of External Counsel
            </button>
          </div>
        </div>

        {/* Executive Summary Content */}
        <ExecutiveSummary />
      </div>
    </div>
  );
}