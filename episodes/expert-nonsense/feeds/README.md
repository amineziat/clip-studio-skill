# TV feeds: real frames of this film on the TV screens

`lecture/` (27 frames) is the hall lecture, film frames 1066–1118, every 2nd frame. `roast/` (20 frames) is the kitchen show, frames 1638–1676.

- They are played at 15 fps by `sets/kit70.js` `drawTV(..., { feed })`.
- `loadFeed` loads them for the tape room, the classroom and the living room.

Rebuild them after any change to the hall or kitchen shots:

    node ../../templates/threejs_film/render.mjs film.json --frames <list> --scale 0.5 --no-captions --stills-dir /tmp/feedsrc

Then crop each frame (540x960) to 540x405 and resize it to 400x300 (JPEG, quality 82):
- lecture: y 290–695
- roast: y 120–525
