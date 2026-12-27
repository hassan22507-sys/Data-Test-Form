# Data-Test-Form

A Google Apps Script web form that reads the headers from the first tab (gid 0) of the referenced spreadsheet and creates a matching form. Submitted rows are appended to that tab.

## Set up the Apps Script web app

1. Open the spreadsheet and choose **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with this repository's `Code.gs`.
3. In Apps Script, add an **HTML** file named `index` and paste in this repository's `index.html`.
4. Save, select `authorizeSheetAccess` in the function menu, click **Run**, and approve the spreadsheet access prompt. This checks that the target tab exists and can be read.
5. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account, and set **Who has access** to the audience appropriate for the form (for example, your Google Workspace organization).
6. Deploy and share the resulting web app URL. Users must be authorized by the deployment and have any spreadsheet access required by the deployment settings.

The script dynamically reads headers from row 1, validates every required value, and appends fields in that header order. The form must be served from the Apps Script web app for submissions to work; opening `index.html` directly or from GitHub Pages will not connect to Google Sheets.

The sheet currently has four headers: `Name of PO`, `PS`, `MO`, and `UB`. Apps Script deployment and authorization must be completed in a Google account that can edit the spreadsheet; this cannot be completed solely from the local repository environment.
