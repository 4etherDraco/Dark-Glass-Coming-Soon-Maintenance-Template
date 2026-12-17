# Setup Guide — Subscription Form with Google Sheets

This project connects the HTML form directly to your own **Google Sheets** spreadsheet using **Google Apps Script**, with no external servers, extra dependencies, or paid databases required.

---

## 1. Prerequisites
* A free Google account (Gmail or Google Workspace).
* A code editor (such as VS Code, Sublime Text, or Notepad++) to paste your connection URL into the JavaScript file.

---

## 2. How to Connect Your Own Google Sheet

### Step 1: Make a copy of the Google Sheets template
1. Open the master spreadsheet link included in your package and click **Make a copy** (or go to **File > Make a copy**).
2. This creates a standalone file in your own Google Drive. **Your data is private**, and no one else will have access to your spreadsheet or the emails you collect.
3. In your copy of Google Sheets, verify two things before continuing:
   * That the bottom tab where data will be stored matches the exact name specified in `<input type="hidden" name="sheet_name" value="Hoja 1" />` inside your HTML file (default is `Hoja 1`; if `sheet_name` is omitted, the script will look for a tab named `Sheet1`).
   * That cell **A1** has the exact header **`Email`**. *(Optional: if you add columns with the headers `id` or `timestamp` in row 1, the script will populate them automatically).*

### Step 2: Initialize the script
1. Inside your copy of Google Sheets, open the top menu **Extensions > Apps Script**.
2. In the top toolbar of the script editor, select the **`initialSetup`** function from the dropdown menu and click **Run** (this links your new spreadsheet ID to the script).
3. The first time you run it, Google will ask for authorization:
   * Click **Review permissions** and select your Google account.
   * If a *"Google hasn’t verified this app"* warning appears, click **Advanced** > **Go to [project name] (unsafe)** > **Allow**.

### Step 3: Deploy the script as a Web App
1. In the Apps Script editor, click the blue **Deploy > New deployment** button (top right).
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Configure the fields as follows:
   * **Description:** `Web Form` (or any name you prefer).
   * **Execute as:** `Me (your-email@gmail.com)`
   * **Who has access:** `Anyone`
4. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

### Step 4: Connect the URL in `notify-me.js`
1. Open the **`notify-me.js`** file in your web project.
2. Locate the `scriptURL` constant and replace the placeholder URL with the one you just copied:

```javascript
const scriptURL = 'PASTE_YOUR_APPS_SCRIPT_URL_ENDING_IN_EXEC_HERE';
