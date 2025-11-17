'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'

// Import data
import mattersAgainstTheBankData from '../../../data/mattersAgainstTheBank.json'
import casesInstitutedByTheBankData from '../../../data/casesInstitutedByTheBank.json'
import appealsData from '../../../data/appeals.json'
import lawFirmMappingsData from '../../../data/lawFirmMappings.json'

// Import utility functions
import { standardizeLawFirmName, handleMultipleLawFirms } from '../../lib/utils'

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
  // Add category field
  category?: string
  // Add other potential fields as needed
  [key: string]: string | number | undefined
}

interface ExternalCounsel {
  name: string
  caseCount: number
  casesAgainstBank: number
  casesByBank: number
  appeals: number
  totalExposure: number
  // Add category tracking
  categories: Record<string, number>
}

export default function ExternalCounselsPage() {
  // State for sorting
  const [sortConfig, setSortConfig] = useState<{ key: keyof ExternalCounsel; direction: 'asc' | 'desc' } | null>(null);
  // State for category filter
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  
  // Type assertion for imported data
  const mattersAgainstTheBank = mattersAgainstTheBankData as CaseData[]
  const casesInstitutedByTheBank = casesInstitutedByTheBankData as CaseData[]
  const allAppeals = appealsData as CaseData[]
  const lawFirmMappings = lawFirmMappingsData as LawFirmMappings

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

  // Function to handle sorting
  const handleSort = (key: keyof ExternalCounsel) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Define the new categories
  const categories = [
    'all',
    'Debt Recovery',
    'Pre-emptory actions against Debt Recovery',
    'Labour or Property Disputes',
    'Fundamental Right Actions, Defamation, Action by/against Regulators',
    'Contractual Disputes, Banker/Customer Relationship or Intellectual Property Disputes'
  ];

  // Extract all unique external counsels and their case counts
  const externalCounsels = useMemo(() => {
    const counselMap: Record<string, ExternalCounsel> = {}
    
    allCases.forEach(caseItem => {
      // Apply category filter if not 'all'
      if (categoryFilter !== 'all' && caseItem.category !== categoryFilter) {
        return;
      }
      
      // Get the original counsel name
      const originalCounselName = caseItem.ExternalCounsel || caseItem.externalCounsel || 'Not Specified'
      
      // Handle multiple law firms
      const counselNames = handleMultipleLawFirms(originalCounselName, lawFirmMappings)
      
      counselNames.forEach(counselName => {
        if (!counselMap[counselName]) {
          counselMap[counselName] = {
            name: counselName,
            caseCount: 0,
            casesAgainstBank: 0,
            casesByBank: 0,
            appeals: 0,
            totalExposure: 0,
            categories: {}
          }
        }
        
        const counsel = counselMap[counselName]
        counsel.caseCount++
        
        // Categorize by section
        if (caseItem.section === 'matters-against' || caseItem.section === 'matters-against-101') {
          counsel.casesAgainstBank++
        } else if (caseItem.section === 'cases-by-bank') {
          counsel.casesByBank++
        } else if (caseItem.section === 'appeals') {
          counsel.appeals++
        }
        
        // Add monetary exposure
        const monetaryClaim = caseItem.ClaimantMonetaryClaim || caseItem.claimsMonetary || 0
        counsel.totalExposure += monetaryClaim
        
        // Track categories
        const caseCategory = caseItem.category || 'Uncategorized';
        if (!counsel.categories[caseCategory]) {
          counsel.categories[caseCategory] = 0;
        }
        counsel.categories[caseCategory]++;
      });
    })
    
    // Convert to array
    let sortedCounsels = Object.values(counselMap);
    
    // Apply sorting if configured
    if (sortConfig !== null) {
      sortedCounsels = [...sortedCounsels].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    } else {
      // Default sort by case count
      sortedCounsels = [...sortedCounsels].sort((a, b) => b.caseCount - a.caseCount);
    }
    
    return sortedCounsels;
  }, [allCases, sortConfig, categoryFilter])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">External Counsels</h1>
          <p className="text-gray-600">List of all external counsels and their case involvement</p>
        </div>
        
        {/* Category Filter */}
        <div className="mb-6 bg-white rounded-lg shadow p-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <label htmlFor="categoryFilter" className="block text-sm font-medium text-gray-700 mb-1">
                Filter by Category
              </label>
              <select
                id="categoryFilter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {externalCounsels.length} counsels
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">External Counsels Overview</h2>
            <p className="text-gray-600 mt-1">Total counsels: {externalCounsels.length}</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center">
                      Counsel Name
                      {sortConfig && sortConfig.key === 'name' && (
                        <span className="ml-1">
                          {sortConfig.direction === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('caseCount')}
                  >
                    <div className="flex items-center">
                      Total Cases
                      {sortConfig && sortConfig.key === 'caseCount' && (
                        <span className="ml-1">
                          {sortConfig.direction === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('casesAgainstBank')}
                  >
                    <div className="flex items-center">
                      Cases Against Bank
                      {sortConfig && sortConfig.key === 'casesAgainstBank' && (
                        <span className="ml-1">
                          {sortConfig.direction === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('casesByBank')}
                  >
                    <div className="flex items-center">
                      Cases By Bank
                      {sortConfig && sortConfig.key === 'casesByBank' && (
                        <span className="ml-1">
                          {sortConfig.direction === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('appeals')}
                  >
                    <div className="flex items-center">
                      Appeals
                      {sortConfig && sortConfig.key === 'appeals' && (
                        <span className="ml-1">
                          {sortConfig.direction === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('totalExposure')}
                  >
                    <div className="flex items-center">
                      Total Exposure (₦)
                      {sortConfig && sortConfig.key === 'totalExposure' && (
                        <span className="ml-1">
                          {sortConfig.direction === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {externalCounsels.map((counsel, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link href={`/external-counsels/${encodeURIComponent(counsel.name)}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                        {counsel.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{counsel.caseCount}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{counsel.casesAgainstBank}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{counsel.casesByBank}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{counsel.appeals}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        ₦{counsel.totalExposure.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}