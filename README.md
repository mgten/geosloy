# Geosloy

[Open the live portal](https://mgten.github.io/geosloy/)

Geosloy is a student project about geological exploration in Siberia. The map shows three training wells in the Irkutsk Region. The gallery compares six examples of drilling, seismic surveying and mapping across three regions.

## Try the site

1. Select a numbered well to see its depth and purpose. You can also use Tab and Enter. Press Escape to close the panel.
2. Open **Projects**, choose **Irkutsk** and reload the page. If browser storage is available, the gallery remembers your selection and shows two projects.
3. Open **Details** and press Escape to return to the same project. Choose **All** to restore the full gallery.
4. In **Contact**, select **Check fields** to try local validation. The form does not send messages.

## Run locally

Open the top-level `index.html` in a browser with the project files in place. To test the production build and saved preferences over HTTP, use the preview commands below.

## Build and publish

With Node.js 24 and npm installed, run these commands from the project directory.

```sh
npm ci
npm run build
npm run preview
```

For development, run `npm run dev` and `npm run watch:css` in separate terminals. To publish, run `npm run pages` and commit the source and `docs` together. GitHub Pages serves `/docs` on `main`.

## Data

The region outline is adapted from [Natural Earth Admin 1](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/). Well locations, depths and projects are illustrative. Map IDs and gallery numbers are independent.
