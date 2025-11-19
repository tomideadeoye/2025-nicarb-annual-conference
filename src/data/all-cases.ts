import { mattersAgainstBank } from './matters-against-bank';
import { casesByEcobank } from './cases-instituted-by-ecobank';
import { appeals } from './appeals';
import { highClaimCases } from './high-claim-cases';

// Define types for our case data
export interface CaseData {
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

export const getAllCases = (): CaseData[] => {
  // Type assertion for imported data
  const mattersAgainstTheBank = mattersAgainstBank as unknown as CaseData[];
  const casesInstitutedByTheBank = casesByEcobank as unknown as CaseData[];
  const appealsData = appeals as unknown as CaseData[];
  const highClaimCasesData = highClaimCases as unknown as CaseData[];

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
    ...appealsData.map(item => ({ 
      ...item, 
      section: 'appeals', 
      uniqueId: `appeals-${item.CaseID}` 
    }))
  ];
  return combined;
};
