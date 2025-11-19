import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { CaseData } from '@/data/all-cases';

export const generateCasePDF = async (elementId: string, fileName: string, returnPdfInstance: boolean = false) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error('Element not found for PDF generation');
    return null; // Return null if element not found
  }

  let loadingIndicator: HTMLDivElement | null = null;

  try {
    // Show a loading indicator only if not returning PDF instance (i.e., saving directly)
    if (!returnPdfInstance) {
      loadingIndicator = document.createElement('div');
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
    }

    // Generate canvas from the element
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true,
      logging: false
    });

    // Remove loading indicator if it was created
    if (loadingIndicator) {
      document.body.removeChild(loadingIndicator);
    }

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add new pages if content is taller than one page
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    if (returnPdfInstance) {
      return pdf; // Return the jsPDF instance
    } else {
      pdf.save(`${fileName}.pdf`); // Save the PDF
      return null;
    }
  } catch (error) {
    console.error('Error generating PDF:', error);
    // Remove loading indicator if there was an error
    if (loadingIndicator) {
      document.body.removeChild(loadingIndicator);
    }
    return null; // Return null on error
  }
};

// New function to generate a single PDF containing all case details
export const generateAllCasesPDF = async (caseElements: HTMLElement[], fileName: string) => {
  let loadingIndicator: HTMLDivElement | null = null;

  try {
    // Show a loading indicator
    loadingIndicator = document.createElement('div');
    loadingIndicator.innerText = 'Generating All Cases PDF... This may take a moment.';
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

    // Create a new PDF document
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm

    // Process each case element
    for (let i = 0; i < caseElements.length; i++) {
      const element = caseElements[i];
      
      // Skip if element is null
      if (!element) continue;

      // Add a page break before each case (except the first one)
      if (i > 0) {
        pdf.addPage();
      }

      // Generate canvas from the element
      const canvas = await html2canvas(element, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add the first page of this case
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages if content is taller than one page
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    // Remove loading indicator
    if (loadingIndicator) {
      document.body.removeChild(loadingIndicator);
    }

    // Save the PDF
    pdf.save(`${fileName}.pdf`);
    return true;
  } catch (error) {
    console.error('Error generating all cases PDF:', error);
    // Remove loading indicator if there was an error
    if (loadingIndicator) {
      document.body.removeChild(loadingIndicator);
    }
    return false;
  }
};

// Function to generate PDF from case data directly
export const generateAllCasesPDFServer = async (casesData: CaseData[], fileName: string) => {
  let loadingIndicator: HTMLDivElement | null = null;

  try {
    // Show a loading indicator
    loadingIndicator = document.createElement('div');
    loadingIndicator.innerText = 'Generating All Cases PDF... This may take a moment.';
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

    // Create a new PDF document
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm

    // Process each case
    for (let i = 0; i < casesData.length; i++) {
      const caseItem = casesData[i];
      
      // Create a temporary element to render the case details
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.width = '210mm'; // A4 width
      tempContainer.style.padding = '20px';
      tempContainer.style.backgroundColor = 'white';
      tempContainer.style.fontFamily = 'Arial, sans-serif';
      
      // Render case details in the temporary container
      tempContainer.innerHTML = renderCaseDetailsHTML(caseItem);
      
      // Add to document body
      document.body.appendChild(tempContainer);
      
      // Add a page break before each case (except the first one)
      if (i > 0) {
        pdf.addPage();
      }

      // Generate canvas from the element
      const canvas = await html2canvas(tempContainer, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false
      });

      // Remove the temporary container
      document.body.removeChild(tempContainer);

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add the first page of this case
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages if content is taller than one page
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    // Remove loading indicator
    if (loadingIndicator) {
      document.body.removeChild(loadingIndicator);
    }

    // Save the PDF
    pdf.save(`${fileName}.pdf`);
    return true;
  } catch (error) {
    console.error('Error generating all cases PDF:', error);
    // Remove loading indicator if there was an error
    if (loadingIndicator) {
      document.body.removeChild(loadingIndicator);
    }
    return false;
  }
};

// Helper function to render case details as HTML
const renderCaseDetailsHTML = (caseItem: CaseData) => {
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
  const externalCounsel = caseItem.externalCounsel || (caseItem as unknown as { ExternalCounsel?: string }).ExternalCounsel || 'N/A';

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

  // Get all properties of the case item to display additional details
  const additionalDetails = Object.entries(caseItem).filter(([key]) =>
    !['CaseID', 'id', 'suitNo', 'SuitNo', 'parties', 'Parties', 'causeOfAction',
      'CauseOfAction', 'claimsMonetary', 'ClaimantMonetaryClaim', 'currency',
      'Currency', 'claimsCurrency', 'court', 'Court', 'caseStatus', 'CaseStatus', 'riskAssessment',
      'RiskAssessment', 'ReportSection', 'uniqueId', 'section', 'externalCounsel', 'ExternalCounsel'].includes(key)
  );

  // Format additional details
  const additionalDetailsHTML = additionalDetails
    .filter(([key, value]) => 
      value !== null && 
      value !== undefined && 
      value !== 'null' && 
      value !== 'N/A' && 
      value !== ''
    )
    .map(([key, value]) => {
      // Check if the key contains 'Monetary' or 'Counterclaim' to apply currency formatting
      const isMonetaryValue = key.toLowerCase().includes('monetary') || 
                              key.toLowerCase().includes('counterclaim') ||
                              key.toLowerCase().includes('claim');
      
      // Format monetary values with commas and 2 decimal places
      let displayValue = String(value);
      if (isMonetaryValue && typeof value === 'number' && !isNaN(value)) {
        // Find currency for this case
        const currency = (caseItem as unknown as { Currency?: string }).Currency || (caseItem as unknown as { currency?: string }).currency || '₦';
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

      return `
        <div style="border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 8px;">
          <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">${key.replace(/([A-Z])/g, ' $1').trim()}</dt>
          <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${displayValue}</dd>
        </div>
      `;
    })
    .join('');

  return `
    <div style="border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
      <div style="padding: 20px 24px; border-bottom: 1px solid #e5e7eb;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h1 style="font-size: 24px; font-weight: 700; color: #111827;">Case ${caseId}</h1>
            ${suitNo !== 'N/A' ? `<p style="color: #6b7280; margin-top: 4px;">Suit No: ${suitNo}</p>` : ''}
            ${caseItem.section === 'appeals' && appealNo !== 'N/A' ? `<p style="color: #6b7280; margin-top: 4px;">Appeal No: ${appealNo}</p>` : ''}
          </div>
          <span style="padding: 4px 12px; border-radius: 9999px; font-size: 14px; font-weight: 500; ${
            risk === 'Low' ? 'background-color: #dcfce7; color: #166534;' :
            risk === 'Medium' ? 'background-color: #fef9c3; color: #854d0e;' :
            risk === 'High' ? 'background-color: #fee2e2; color: #991b1b;' :
            'background-color: #f3f4f6; color: #1f2937;'
          }">
            ${risk} Risk
          </span>
        </div>
      </div>

      <div style="padding: 20px 24px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div>
            <h2 style="font-size: 18px; font-weight: 500; color: #111827; margin-bottom: 16px;">Case Information</h2>
            <dl style="display: flex; flex-direction: column; gap: 16px;">
              ${parties !== 'N/A' ? `
                <div>
                  <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Parties</dt>
                  <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${parties}</dd>
                </div>
              ` : ''}
              ${causeOfAction !== 'N/A' ? `
                <div>
                  <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Cause of Action</dt>
                  <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${causeOfAction}</dd>
                </div>
              ` : ''}
              ${monetaryClaim > 0 ? `
                <div>
                  <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Monetary Claim</dt>
                  <dd style="margin-top: 4px; font-size: 14px; color: #111827;">
                    ${currency} ${monetaryClaim.toLocaleString()}
                  </dd>
                </div>
              ` : ''}
            </dl>
          </div>

          <div>
            <h2 style="font-size: 18px; font-weight: 500; color: #111827; margin-bottom: 16px;">Court Information</h2>
            <dl style="display: flex; flex-direction: column; gap: 16px;">
              ${court !== 'N/A' ? `
                <div>
                  <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Court</dt>
                  <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${court}</dd>
                </div>
              ` : ''}
              ${status !== 'N/A' ? `
                <div>
                  <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">Status</dt>
                  <dd style="margin-top: 4px; font-size: 14px; color: #111827;">${status}</dd>
                </div>
              ` : ''}
              ${externalCounsel !== 'N/A' ? `
                <div>
                  <dt style="font-size: 14px; font-weight: 600; color: #6b7280;">External Counsel</dt>
                  <dd style="margin-top: 4px; font-size: 14px; color: #111827;">
                    ${externalCounsel}
                  </dd>
                </div>
              ` : ''}
            </dl>
          </div>
        </div>

        ${additionalDetails.length > 0 ? `
          <div style="margin-top: 32px;">
            <h2 style="font-size: 18px; font-weight: 500; color: #111827; margin-bottom: 16px;">Additional Details</h2>
            <div style="background-color: #f9fafb; border-radius: 8px; padding: 16px;">
              <dl style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                ${additionalDetailsHTML}
              </dl>
            </div>
          </div>
        ` : ''}

        <!-- Logos Section -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
          <div style="width: 96px; height: auto;">
            <img 
              src="/law-firm-logo/jackson etti and edu logo.png" 
              alt="Jackson Etti & Edu Logo" 
              style="max-width: 100%; height: auto; object-fit: contain;"
            />
          </div>
          <div style="width: 96px; height: auto;">
            <img 
              src="/client-logo/Ecobank_Logo.svg.png" 
              alt="Ecobank Logo" 
              style="max-width: 100%; height: auto; object-fit: contain;"
            />
          </div>
        </div>
      </div>
    </div>
  `;
};