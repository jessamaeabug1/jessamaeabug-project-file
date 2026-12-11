# Pawtastic

Static booking page built from the provided Figma file (Web Development Exam) using only HTML, CSS and vanilla JS.

## Run

Open `index.html` in Chrome from this folder (keep all files together), or serve the folder with any static server / GitHub Pages.

## Structure

* `index.html` – markup
* `styles.css` – styles (mobile first; breakpoints at 768px, 1100px and 1600px for Tablet, Desktop-Mid and Desktop-Large)
* `script.js` – form behaviour
* `images/` – dog photos and logo (original images from the Figma file)

## What was implemented

* Layout, spacing, font sizes, line heights and colors taken from the Figma Dev Mode values for the Mobile (375), Tablet (820), Desktop-Mid (1280) and Desktop-Large (1920) frames. Section heights match the frames (e.g. mobile 703 + 795, tablet 598 + 731).
* Fluid widths ("expand to container width"), per the Figma comments.
* Phone field: digits only, numeric keypad on mobile, `+63` is read-only.
* Date field: native date input.
* Frequency / Time selectors: the pink background slides to the chosen option.
* Notes: grows from 2 to 3 lines.
* Schedule button: animated loading dots (Loading Option 2), then the success message. Nothing is sent anywhere and there is no client-side validation, as instructed.
* Photo grid: staggered entrance animation and hover effect.
* Field states from the Figma component sheet, built into the booking form: **Error** (14px `#DE2E2E` message under the field) appears when Schedule is pressed with a required field empty (name, email, phone, date) and clears as soon as the user edits the field. **Disabled** (50% white fill) is shown on all fields while the button is loading.

