# Video goes here

Empty on purpose. The site shows "Audition reel in production" until real
footage lands, rather than playing something that isn't Rameen's.

When the reel is ready:

1. Drop `reel.mp4` and `reel-poster.jpg` in this folder.
2. Uncomment the `reel` object in `content/site.ts`.
3. `npm run build && npm run downloads`, then commit and push.

Additional clips go in the `clips` array in the same file, as
`clip-01.mp4` + `clip-01-poster.jpg` and so on.

Export at 1080p or smaller, H.264, with `-movflags +faststart` so it begins
playing before it has fully downloaded. Keep the reel under about 15 MB;
casting will often be on a phone.
