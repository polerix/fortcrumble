# Fort Crumble

Two gingerbread castles, one cookie war. A silly turn-based artillery game for one or two players, with a very hungry walrus.

**Play:** https://polerix.github.io/fortcrumble/

On iPhone or iPad, tap Share, then Add to Home Screen, and it opens full screen.

## Running it

There is no build step. Serve the folder and open it:

```
python3 -m http.server
```

| File | What it is |
| --- | --- |
| `index.html` | Page, intro film overlay, Home Screen bar |
| `game.js` | Rules, computer player, walrus school, sound chip, drawing |
| `art.js` | Characters and scenery, all drawn in code |
| `skins.js` | Seasonal skins, worn by date or picked from the title screen. See `SEASONS.md` |
| `bed.mp3`, `bed-normal.mp3`, `bed-hard.mp3` | Music for Easy, Normal and Hard, made with Suno |
| `intro.mp4`, `film-*.mp4` | The film, once per skin |
| `sw.js` | Offline play. Raise the number in `CACHE` with each release |
| `tools/film/` | Source for the film. `tools/film/render.sh <skin>` renders one |
| `tools/test.js` | Plays every lesson, full matches and every skin in a phone-sized browser |
| `tools/claude/index.html` | The same page without the Home Screen parts, for the Claude copy |

Balance numbers (map width, unit speed, shells, star levels) sit together at the top of `game.js` in `TUNE` and `LV`.

Scores, the mute button and "Skip at launch" are saved on each device.

The Titan One font is under the SIL Open Font License (`fonts/OFL.txt`).
