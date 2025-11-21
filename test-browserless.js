// Test script for Browserless API
import fetch from 'node-fetch';
import fs from 'fs';

async function testBrowserlessAPI() {
  console.log('🧪 Testing Browserless API key...');

  const apiKey = '2TSoNLtDjyQdVIO2c0614410f48f0bc5292910f4fae032bb6';

  // Simple HTML for testing
  const testHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Test PDF</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { color: #333; }
        p { font-size: 14px; line-height: 1.5; }
      </style>
    </head>
    <body>
      <h1>Browserless API Test</h1>
      <p>This is a test PDF generated using Browserless.io API.</p>
      <p>If you can read this, the API key is working correctly!</p>
      <p>Generated at: ${new Date().toISOString()}</p>
    </body>
    </html>
  `;

  try {
    console.log('📤 Testing Browserless API key validity...');

    // First, let's test if the API key is valid by making a simple request
    const statsResponse = await fetch('https://chrome.browserless.io/stats', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    if (statsResponse.ok) {
      console.log('✅ API key is valid - account accessible');
    } else {
      console.log('❌ API key invalid or account issue');
      console.log(`Status: ${statsResponse.status}`);
      return false;
    }

    console.log('📤 Sending PDF generation request to Browserless API...');

    const response = await fetch('https://chrome.browserless.io/pdf', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        html: testHTML,
        options: {
          format: 'A4',
          printBackground: true,
          margin: {
            top: '20px',
            right: '20px',
            bottom: '20px',
            left: '20px'
          }
        }
      })
    });

    if (response.ok) {
      const pdfBuffer = await response.arrayBuffer();
      console.log('✅ Browserless API test successful!');
      console.log(`📄 PDF generated successfully (${pdfBuffer.byteLength} bytes)`);
      console.log('💰 Cost: $0.005 (one page)');

      // Save test PDF
      fs.writeFileSync('browserless-test.pdf', Buffer.from(pdfBuffer));
      console.log('💾 Test PDF saved as: browserless-test.pdf');

      return true;
    } else {
      const errorText = await response.text();
      console.error('❌ Browserless API test failed:');
      console.error(`Status: ${response.status}`);
      console.error(`Response: ${errorText}`);
      return false;
    }

  } catch (error) {
    console.error('❌ Browserless API test error:', error.message);
    return false;
  }
}

// Run the test
testBrowserlessAPI().then(success => {
  if (success) {
    console.log('\n🎉 Browserless API key is working perfectly!');
    console.log('🚀 Ready for Vercel deployment with high-quality PDF generation.');
  } else {
    console.log('\n💥 Browserless API key test failed.');
    console.log('🔧 Please check your API key or contact Browserless support.');
  }
});