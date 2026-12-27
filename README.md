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

## GitHub Pages

The GitHub Pages copy uses JSONP to call the Apps Script deployment configured in `index.html`. After changing Apps Script `Code.gs`, create a new Apps Script deployment version. GitHub Pages and Apps Script must both be updated to the new code:

1. Paste the repository `Code.gs` into Apps Script and add/update the `index` HTML file.
2. Deploy or manage the deployment and select **New version**.
3. If the deployment URL changed, replace `GOOGLE_SCRIPT_URL` in `index.html` with the new `/exec` URL.
4. Push [index.html](/workspaces/Data-Test-Form/index.html) to the GitHub Pages branch.

Opening the GitHub Pages page does not provide `google.script.run`; that API is available only on the Apps Script web-app page. The Pages copy therefore uses Apps Script JSONP requests.
