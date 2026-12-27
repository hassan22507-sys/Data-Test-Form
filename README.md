# Data-Test-Form

A Google Apps Script web form that appends the fields **Name of PO**, **PS**, **MO**, and **UB** to the first sheet tab (gid 0) in the referenced spreadsheet.

## Set up the Apps Script web app

1. Open the spreadsheet and choose **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with this repository's `Code.gs`.
3. In Apps Script, add an **HTML** file named `index` and paste in this repository's `index.html`.
4. Save, select `authorizeSheetAccess` in the function menu, click **Run**, and approve the spreadsheet access prompt. This checks that the target tab exists and its first four headers match exactly: `Name of PO`, `PS`, `MO`, `UB`.
5. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account, and restrict **Who has access** to your Google Workspace organization. Do not make the sheet or the web app public.
6. Deploy and share the resulting web app URL with office staff. They must be signed in to an account allowed by the deployment.

The script validates every required value and appends the four fields in the sheet's existing column order. The form must be served from the Apps Script web app for submissions to work; opening `index.html` directly or from GitHub Pages will not connect to Google Sheets.
