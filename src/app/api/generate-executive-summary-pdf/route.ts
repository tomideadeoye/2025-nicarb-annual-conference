import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  console.log('[Executive Summary API] Serving pre-generated executive summary PDF');

  try {
    // Path to the pre-generated executive summary PDF
    const pdfPath = path.join(process.cwd(), 'public', 'Executive-Summary-Ecobank (16).pdf');

    // Check if the file exists
    if (!fs.existsSync(pdfPath)) {
      console.error('[Executive Summary API] Executive summary PDF not found:', pdfPath);
      return NextResponse.json({
        success: false,
        error: 'Executive summary PDF not found'
      }, { status: 404 });
    }

    // Read the PDF file
    const pdfBuffer = fs.readFileSync(pdfPath);
    console.log('[Executive Summary API] Executive summary PDF loaded successfully, size:', pdfBuffer.length, 'bytes');

    // Return the PDF as a response
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Executive-Summary-Ecobank.pdf"'
      }
    });

  } catch (error) {
    console.error('[Executive Summary API] Error serving executive summary PDF:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to serve PDF: ' + (error as Error).message
    }, { status: 500 });
  }
}
