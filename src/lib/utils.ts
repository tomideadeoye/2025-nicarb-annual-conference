import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Law firm mappings type
interface LawFirmMappings {
  mappings: Record<string, string[]>
  defaultMappings: Record<string, string>
  unidentifiedMappings?: string[]
}

// Function to standardize law firm names
export function standardizeLawFirmName(counselName: string, mappings: LawFirmMappings): string {
  // Handle null, undefined or empty names
  if (!counselName || counselName.trim() === '') {
    return 'Not Specified'
  }
  
  // Clean the input name
  const cleanName = counselName.trim()
  
  // Check if it's already a standardized name (case-insensitive)
  for (const standardName of Object.keys(mappings.mappings)) {
    if (cleanName.toLowerCase() === standardName.toLowerCase()) {
      return standardName
    }
  }
  
  // Check if it's a default mapping (case-insensitive)
  for (const defaultName of Object.keys(mappings.defaultMappings)) {
    if (cleanName.toLowerCase() === defaultName.toLowerCase()) {
      return mappings.defaultMappings[defaultName]
    }
  }
  
  // Check if it's an unidentified mapping
  if (mappings.unidentifiedMappings && mappings.unidentifiedMappings.some(unidentified => 
    cleanName.toLowerCase() === unidentified.toLowerCase()
  )) {
    return 'Unidentified'
  }
  
  // Look for matching variations
  for (const [standardName, variations] of Object.entries(mappings.mappings)) {
    if (variations.some(variation => 
      cleanName.toLowerCase() === variation.toLowerCase()
    )) {
      return standardName
    }
  }
  
  // If no match found, return the original name
  return cleanName
}

// Function to handle multiple law firms in a single entry
export function handleMultipleLawFirms(counselName: string, mappings: LawFirmMappings): string[] {
  // Handle null, undefined or empty names
  if (!counselName || counselName.trim() === '') {
    return ['Not Specified']
  }
  
  // Clean the input name
  const cleanName = counselName.trim()
  
  // Check if it contains multiple firms (separated by semicolon)
  if (cleanName.includes(';')) {
    const firms = cleanName.split(';').map(firm => firm.trim());
    return firms.map(firm => standardizeLawFirmName(firm, mappings));
  }
  
  // Single firm case
  return [standardizeLawFirmName(cleanName, mappings)];
}

// Function to get all unique standardized law firm names
export function getUniqueStandardizedLawFirms(counselNames: string[], mappings: LawFirmMappings): string[] {
  const standardizedNames = counselNames.map(name => standardizeLawFirmName(name, mappings))
  return Array.from(new Set(standardizedNames))
}