import { NextResponse } from 'next/server';
import { getAllCases } from '@/data/all-cases';

export async function GET() {
  try {
    // Get all cases
    const allCases = getAllCases();
    
    // Return the cases data as JSON
    return NextResponse.json({ 
      success: true, 
      cases: allCases,
      count: allCases.length
    });
  } catch (error) {
    console.error('Error generating all cases PDF:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to generate PDF' 
    }, { status: 500 });
  }
}