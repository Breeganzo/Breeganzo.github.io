# Update the published resume

The website always downloads one file:

`public/Anthony_Breeganzo_Thomas_Resume.pdf`

Replacing that file updates the existing public URL. No React or TypeScript edit is required.

## GitHub web workflow

1. Sign in to the personal GitHub account `Breeganzo`.
2. Open `Breeganzo/Breeganzo.github.io` and browse to `public/`.
3. Open `Anthony_Breeganzo_Thomas_Resume.pdf`, choose **Add file** > **Upload files**, and upload the replacement with the exact same filename.
4. Confirm GitHub shows the existing PDF as replaced, not a second dated file.
5. Commit directly to `main` using the personal account.
6. Open the repository's **Actions** tab and wait for the Pages workflow to pass.
7. Open `https://breeganzo.github.io/Anthony_Breeganzo_Thomas_Resume.pdf` in a signed-out browser window and verify the new document.

## Release checks

The Pages workflow rejects a replacement when:

- the canonical PDF is missing;
- the file is larger than 2 MB;
- text extraction cannot find the expected name and personal email;
- the PDF is not exactly two pages;
- confidential, discontinued, or retired claims are present;
- another public link on the portfolio is broken.

Use Times New Roman and preserve an ATS-readable text layer before uploading.
