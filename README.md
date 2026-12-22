# Dentwise Surgery website

A simple one-page site in plain HTML, CSS and JS, with no build step.

## Preview
Open `index.html` in a browser, or run:
```
python3 -m http.server 8000
```
and go to http://localhost:8000

## Edit practice details
All contact details are in **`js/config.js`**: WhatsApp number, phone, email, address, map and opening hours.
Change them there and every button and link on the page updates.

- **WhatsApp number**: digits only, in international format. No `+`, no spaces and no leading `0`.
  For example, `071 234 5678` in South Africa becomes `27712345678`.
- **Map**: in Google Maps, search for the practice and click Share, then Embed a map. Copy the URL inside `src="..."` into `mapsEmbedUrl`.

## Logo & photos
- The logo is `assets/logo.jpg`. To swap it, replace that file and keep the same name.
- Put photos in `assets/img/`. In `index.html`, replace each `<figure class="ph ...">` in the Gallery with
  `<figure><img src="assets/img/photo1.jpg" alt="Reception area"></figure>`.
- Brand colours are the CSS variables at the top of `css/styles.css`.

## Still to replace (marked `TODO` / `[ ]` in the files)
WhatsApp number, phone, email, address, hours, dentist names and photos, gallery photos, and the patient reviews. Use real reviews only, with the patient's permission.

## Deploy (free)
- **Netlify**: drag and drop this folder at https://app.netlify.com/drop
- **GitHub Pages**: push to GitHub, then go to Settings → Pages → deploy from the `main` branch
