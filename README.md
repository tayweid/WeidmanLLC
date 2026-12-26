# Weidman LLC

Andrew Weidman's website: a photo gallery of jobs, a short intro, and his phone and email.

## Look at it

Open `index.html` in a browser. There is nothing to install or build.

## Change it

- **Words:** edit the text in `index.html`. The enlarged photo view reads its sentence from the page. The phone and email appear at the top and the bottom.
- **Photos:** save a JPEG about 1400 pixels wide in `photos/`, then copy a `<figure class="photo">` line and change the file name (in both places), the `alt` text, `width` and `height`. In its `style`, `--r` is width divided by height, and `--min` is the narrowest the photo gets before the row wraps.
- **Videos:** save an MP4 (H.264) in `videos/` and copy one of the lines with `data-video`. Its photo is what shows before it plays.
- **Colors and spacing:** `site.css`, with the colors at the top.
- **Zoom and video player:** `gallery.js`.

Phone photos can carry the location where they were taken. Export copies without it. Full-size originals go in `originals/`, which `.gitignore` keeps out of the repo.

## Before it goes live

- [ ] Andrew reads the sentences, above all the six written from the photos: dark floor, striped tub, framing and concrete, shower template, four niches, hexagon floor
- [ ] Try the phone, text and email links from a phone

An earlier version with a title on each job is in the first commit.
