# Google Sheets RSVP Setup

Google Sheet:
https://docs.google.com/spreadsheets/d/1OO1th_f4baMH_eiR2ZmHLT2etz0ni8EqrFR3oIeUVD4/edit

## 1. Create Apps Script endpoint

1. Open the Google Sheet.
2. Go to Extensions -> Apps Script.
3. Replace the default code with the contents of `apps-script.gs`.
4. Click Save.
5. Click Deploy -> New deployment.
6. Select type: Web app.
7. Execute as: Me.
8. Who has access: Anyone.
9. Click Deploy and copy the Web app URL.

## 2. Connect the website form

Open `script.js` and replace:

```js
const RSVP_ENDPOINT = "";
```

with:

```js
const RSVP_ENDPOINT = "YOUR_WEB_APP_URL";
```

After that, new RSVP submissions will be appended to the Google Sheet.
