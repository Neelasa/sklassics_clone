/*
  Google Apps Script: Read "projects" and "stats" tabs from a Google Sheet
  and return JSON via ContentService.MimeType.JSON.

  1. Open your Google Sheet.
  2. Go to Extensions > Apps Script.
  3. Delete the default code and paste this entire script.
  4. Save.
  5. Deploy: Publish > Deploy as web app → Set "Who has access" to "Anyone".
  6. Copy the deployed URL — use it as VITE_PROJECTS_API_URL.
*/

/**
 * Structure of the "projects" tab:
 * Headers in row 1: id, title, subtitle, year, status, category, tech, image, cta, href, external, badge
 * Each subsequent row is a project record.
 *
 * Structure of the "stats" tab:
 * Headers in row 1: icon, value, label
 * Each subsequent row is a stat record.
 */

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet()

  // --- Read projects tab ---
  const projectsSheet = ss.getSheetByName('projects')
  let projects = []

  if (projectsSheet) {
    const rows = projectsSheet.getDataRange()
    const values = rows.getValues()

    // First row is headers
    const headers = values[0]
    for (let i = 1; i < values.length; i++) {
      const row = values[i]
      const project = {}
      for (let j = 0; j < headers.length; j++) {
        project[headers[j]] = row[j] || ''
      }
      projects.push(project)
    }
  }

  // --- Read stats tab ---
  const statsSheet = ss.getSheetByName('stats')
  let stats = []

  if (statsSheet) {
    const rows = statsSheet.getDataRange()
    const values = rows.getValues()

    const headers = values[0]
    for (let i = 1; i < values.length; i++) {
      const row = values[i]
      const stat = {}
      for (let j = 0; j < headers.length; j++) {
        stat[headers[j]] = row[j] || ''
      }
      stats.push(stat)
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ projects, stats }))
    .setMimeType(ContentService.MimeType.JSON)
}