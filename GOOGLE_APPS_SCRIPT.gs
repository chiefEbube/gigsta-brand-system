// Google Apps Script for Gigsta Service Requests
// Deploy at: https://script.google.com/home/my
// 1. Create new project
// 2. Paste this entire code
// 3. Save
// 4. Deploy > New Deployment > Web app
//    - Execute as: [Your Email]
//    - Who has access: Anyone
// 5. Copy the deployment URL and paste in .env.local

const SHEET_NAME = "Service Requests";

function doPost(e) {
  try {
    // Parse JSON from request body
    const data = JSON.parse(e.postData.contents);
    
    // Get or create the sheet
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      const headers = ["Timestamp", "First Name", "Last Name", "Phone", "Email", "Service Type", "Location", "Details"];
      sheet.appendRow(headers);
    }
    
    // Append the form data
    const row = [
      data.timestamp,
      data.firstName,
      data.lastName,
      data.phone,
      data.email,
      data.service,
      data.location,
      data.details
    ];
    sheet.appendRow(row);
    
    return ContentService.createTextOutput(JSON.stringify({ success: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function to verify script works
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ message: "Service Request API Ready" })).setMimeType(ContentService.MimeType.JSON);
}
