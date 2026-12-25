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
| `bed.mp3` | Two-minute ambient loop, made with Suno |
| `intro.mp4` | The film |
| `sw.js` | Offline play. Raise the number in `CACHE` if you rename or remove files |
| `tools/film/` | Source for the film and its sound effects |

Scores, the mute button and "Skip at launch" are saved on each device.

The Titan One font is under the SIL Open Font License (`fonts/OFL.txt`).
