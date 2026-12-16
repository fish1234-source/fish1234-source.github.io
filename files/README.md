# Portfolio Files & Documents

Any PDF, resume, spreadsheet, or document uploaded into this `files/` folder via GitHub (**Add file** -> **Upload files**) can be linked directly on your portfolio site.

## How to add a downloadable file

1. Navigate to this `files/` folder in the repository.
2. Click **Add file** -> **Upload files**.
3. Drag and drop or select your file (for example, `Connor_Odenthal_Resume.pdf`), then click **Commit changes**.
4. Open `content.js` in the root of the repository, click the pencil (**Edit this file**) icon, and add a new entry under the `files` array:

```js
{
  title: "Resume (PDF)",
  description: "Current resume for Connor Odenthal.",
  path: "files/Connor_Odenthal_Resume.pdf",
  type: "PDF"
}
```

5. Click **Commit changes...** and your site will automatically display the new download card.
