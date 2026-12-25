# Weidman LLC

Andrew Weidman's website: a photo gallery of jobs, a short intro, and buttons to text or email.

There are two versions of the same page. Titles are the only difference.

- `index.html`: each job has a title, a sentence and its photos
- `no-titles.html`: each job has just the sentence and its photos

To use the version without titles, replace `index.html` with `no-titles.html`. Until one is picked, make text changes in both.

## Look at it

Open `index.html` in a browser. There is nothing to install or build.

## Change it

- **Words:** edit the text in the HTML. The enlarged photo view reads its title and sentence from the page.
- **Photos:** put the file in `photos/`, then copy a `<figure class="photo">` block and change the file name (in both places), the `alt` text, `width` and `height`. In its `style`, `--r` is width divided by height, and `--min` is the narrowest the photo gets before the row wraps.
- **Colors and spacing:** `site.css`, with the colors at the top.
- **Zoom:** `gallery.js`.

## Before it goes live

- [ ] Pick a version
- [ ] Names for the two `[Project name]` jobs (wood ceiling, walk-in shower), if using titles
- [ ] `[home town]` in the footer
- [ ] Original photos from Andrew's phone. These came from the old website at about 720 pixels wide, and the header photo (`fishscale-tile.jpg`) was enlarged from 1280.
- [ ] Try the text and email buttons from a phone
