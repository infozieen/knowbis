# KNOWBIS website

Design preview for the rebuild of knowbis.net, by Zieen Web Services.

Live at https://knowbis.net, hosted on Namecheap and deployed from this repository through cPanel Git Version Control.

## Updating the live site

Push to `main`, then in cPanel open Git Version Control, choose Manage, press Update from Remote, then Deploy HEAD Commit. `.cpanel.yml` copies the pages and `assets/` into `public_html`.

## Files

- `index.html`, `about.html`, `services.html`, `training.html`, `profile.html`, `contact.html`, `privacy.html`: the website pages
- `style-guide.html`: logo, colours, type and components
- `assets/`: logo, portrait, shared styles and script

## Before launch

- Get Dr Kahtan's approval for everything on `profile.html`
- Have the privacy policy checked by the client before relying on it
- Add an enquiry form once support@knowbis.net exists
- Get approval for the founder's photo, biography and research list
- Confirm the services, phone number and email address

Do not commit passwords, API keys or client data.
