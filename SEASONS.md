# Seasonal skins

One skin gets built per session, in the order below. A skin goes on by date, or when a player picks it from Skins on the title screen.

| Skin | id | In season | Status |
| --- | --- | --- | --- |
| Winter | `winter` | Every other day of the year | done |
| Christmas | `xmas` | December 1 to 26 | done |
| New Year | `newyear` | December 27 to January 3 | done |
| Valentine's Day | `valentine` | February 1 to 14 | to do |
| Saint Patrick's Day | `stpatrick` | March 1 to 17 | to do |
| Mother's Day | `mothersday` | The week ending on the second Sunday of May | to do |
| Father's Day | `fathersday` | The week ending on the third Sunday of June | to do |
| Canada Day | `canadaday` | June 24 to July 2 | to do |
| Summer beach | `summer` | July 3 to August 31 | to do |
| Halloween | `halloween` | October 1 to 31 | to do |

## Rules

- Original art only. No film, TV, game or brand characters, logos or product shapes, even as candy.
- Candy version of the season, in the same flat vector style: thick `#4b2512` outlines, flat fills, one hard shadow shape.
- The two teams stay red and blue. Never change `K.red` or `K.blue`.
- Text on the title, cards and mini-map has to stay readable, and units have to stand out from the hills behind them.
- Tunes come from the built-in chip: a traditional or public-domain melody, or an original one. Nothing under copyright.
- No family names, ages or other personal details in the code, the films or commit messages.
- Leave rules, balance and other skins alone. A bug that blocks the skin is the only exception.
- January 4 stays plain winter: it has its own surprise.

## Building one

1. Read the comment at the top of `skins.js`, then `xmas` and `newyear` as models.
2. Add the skin to `SKINS`, keeping the list in the order of the table. Use `md()` for fixed dates and `weekTo()` for the two Sundays. Give it every one of: `K`, `sky`, `sun`, `cloud`, `peaks` or `peak`, `cake`, `top`, `flake`, `air` if it suits, `hat` (two kinds), `walrusHat`, `moose`, `fort`, `tree` (film scenery), `banner`, `tune`, `film`, `poster`, `open`, `greet`, `swatch`.
3. `node tools/test.js <id>` and look at `/tmp/fc-<id>-title.png`, `-match.png` and `-walrus.png`. Fix what looks wrong, not only what fails.
4. `tools/film/render.sh <id>` and look at `/tmp/film-<id>/sheet.jpg`. The film keeps its story and gets the new clothes.
5. Raise the number in `CACHE` in `sw.js`, mark the skin done in the table, and run the whole `node tools/test.js`. It has to say ALL PASSED.

## Briefs

- **Valentine's Day.** Warm pink and raspberry dusk. Hills of heart-shaped meringue, strawberry and dark chocolate cake layers, falling candy hearts with no words on them. Hats: a heart-bobble headband and a beret. Walrus: an oversized satin bow. Moose: a rose in his teeth. Castle: heart garland. Tree: a rose bush of frosting. Tune: an original waltz. Greeting: Happy Valentine's Day to all cookie chompers.
- **Saint Patrick's Day.** Fresh morning greens with a candy rainbow in the sky. Rolling clover hills, mint and chocolate layers, falling shamrocks. Hats: a green top hat with a gold buckle and a flat cap. Walrus: a tall green hat and a small orange beard. Moose: a clover garland. Castle: a pot of chocolate gold coins by the gate. The flood can run mint green through `K.co`, `coL`, `coD` and `foam`. Tune: The Irish Washerwoman, traditional.
- **Mother's Day.** Soft spring morning, peach and lilac. Hills of piped buttercream roses, lemon and raspberry layers, drifting petals. Hats: a flower crown and a sun hat. Walrus: a wide garden hat with flowers. Moose: a bouquet. Castle: bunting and flower boxes. Tree: a blossom tree. Tune: an original lullaby, gentle. Greeting: Happy Mother's Day to all cookie chompers.
- **Father's Day.** Late-afternoon backyard, teal and warm orange. Hills of waffle and burger-bun biscuits, caramel and coffee layers, drifting barbecue smoke puffs. Hats: a chef hat and a bucket fishing hat. Walrus: a chef hat and a striped necktie if the hook allows. Moose: a mug. Castle: a grill with candy skewers. Tune: an original strut. Greeting: Happy Father's Day to all cookie chompers.
- **Canada Day.** Bright July evening turning to dusk, red and white fireworks in `air`. Hills of maple-sugar peaks, red velvet and vanilla layers, falling maple leaves. Hats: a tuque in the team colour and a wide park-ranger style hat of our own design. Walrus: a maple-leaf headband. Moose: a small paper flag in his antlers. Castle: red and white bunting. Tree: a maple. Tune: O Canada, the 1880 melody by Calixa Lavallée. Greeting in both languages if it fits: Happy Canada Day, bonne fête du Canada.
- **Summer beach.** Turquoise sea horizon and a big candy sun with sunglasses. Hills of brown-sugar dunes, some shaped like ice-cream scoops, sorbet layers, drifting bubbles. Hats: a sun hat and sunglasses with a visor. Walrus: a snorkel and mask. Moose: an inflatable ring round his neck. Castle: a sandcastle trim of shells and a beach umbrella. The flood can run sea blue through `K.co`, `coL`, `coD` and `foam`. Tree: a candy palm. Tune: an original surf riff.
- **Halloween.** Purple and orange night, a huge toffee moon. Hills of candy-corn stripes and licorice, pumpkin and black-sugar layers, falling candy bats. Hats: a witch hat and a pumpkin cap. Walrus: a bat-wing headband and a cape collar. Moose: antlers hung with candy cobweb. Castle: carved gumdrop pumpkins and an orange garland. Tree: a bare licorice tree. Funny, never gory or frightening. Tune: an original spooky creep in a minor key. Greeting: Happy Halloween to all cookie chompers.
