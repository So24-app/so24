# So24 improvements

So24 is a companion app for a two-player board game. It keeps the time, the turns and the score.

This file is where we agree what to improve before any code changes. Items 1 to 9 are the owner's list, and item 10 comes from the design notes. The order and the "done when" notes are proposals until we confirm them.

## Start here

**Where we are (18 December 2026)**
- The live app has been played through and compared with the Figma design.
- Steps 1 and 2 were reviewed by the owner and released on 18 December 2026. They are on `main` and on the live site.
- Step 3 was reviewed by the owner and released on 18 December 2026 too.
- Step 4 was reviewed by the owner on 18 December 2026, and the larger touch areas and "Pass" button on 19 December 2026. Both are on `main`, but not on the live site yet.
- Next: release step 4 when the owner asks, then choose from "Not decided yet".

**How we work**
- Agree on an item here before changing code, and build one step at a time.
- Work on a branch. The live site, https://so24-app.github.io/so24/, is served from the `docs/` folder on `main`, so pushing a new build there updates it for everyone.
- `npm run deploy` deletes and replaces `docs/`, so keep notes like this one out of that folder.
- Show the owner each step in the browser, at 360 x 780 and 320 x 568, before committing it.
- Ask the owner before pushing or merging.

**About the code**
- React, TypeScript and Vite, with SCSS styles. Nearly all game logic is in `src/stores/gameState.ts`, and each screen is a file in `src/screens/`.
- Run it with `npm install`, then `npm run dev`. Run the tests with `npm test`.

## Game rules: do not change

Confirmed by the owner on 18 December 2026. The live app works this way. The tie (item 1) and one penalty case (item 10) were fixed in step 1.

- **No dice** is not a penalty in itself. Once a player taps it and passes, the other player keeps playing turn after turn.
- **Extra turns** cost the player who keeps playing: 1 point in total after one extra turn, 3 after two, 5 after three, and so on.
- **The game ends** when both players have tapped "No dice", or when everyone still playing has finished their 24th turn.
- **A tie** is when the final scores, after penalties, are equal. The final screen says "Tie".

## Proposed order

### Step 1: Fixes (done and live)

"Now" below describes the app before these fixes.

**1. Tie screen**
- Now: equal scores show "WINNER, Player 2".
- Design: already in Figma. The title reads "TIE", and the rest matches the winner screen without the player diamond. Use the new scoreboard from the small winner screen (see item 3).
- Done when: equal final scores show the Figma tie screen.

**2. Ticking sound carries on after passing**
- Now: the ticking is a single 8-second clip, and passing the turn doesn't stop it.
- Done when: the ticking stops as soon as the turn is passed or the game ends, and starts from the beginning the next time. Pausing and continuing picks it up where it left off.

**10. Unfair penalty when both run out of dice in the same turn**
- From the design notes, and confirmed in the live app on 18 December 2026.
- Now: on Player 1's turn 2, Player 1 taps "No dice" and then Player 2 does too, before passing. Player 1 loses 1 point. If Player 1 passes first and Player 2 then taps, nobody loses a point.
- Cause: Player 2 hasn't started turn 2 yet, so the app counts Player 1's normal turn as an extra one.
- Fix: both players always get the same number of normal turns, and only turns beyond that are extra. If Player 2 runs out during Player 1's turn 15, that turn is normal and turn 16 is the first extra one.
- This also lowers the penalty by 2 points when Player 2 taps "No dice" during Player 1's turn and Player 1 keeps playing: one extra turn now costs 1 point, where the app took 3.

**Also needed here**
- Fix the type error that stops `npm run build`, otherwise we can't release anything.
- Add automated tests for scoring, penalties and turn order, so later work can't change the rules by accident.

**Notes from building step 1**
- The end screens are `src/screens/Ending.tsx`, with the scoreboard in `src/components/ScoreBoard/ScoreBoard.tsx`.
- The ticking length per mode is `tickingSeconds` in `src/stores/gameState.ts`. The rule tests are in `src/stores/gameState.test.ts`, and should keep passing unchanged through step 2.
- Still to check: listen to the ticking on a real phone. The tie screen's spacing matches the step 2 mockup, but was not compared with Figma itself.

### Step 2: Design clean-up (done and live)

"Now" and "Live app" below describe the app before this step.

Already done in step 1: the new scoreboard (labels and numbers) on the winner and tie screens, their 40 SemiBold title, and loading the SemiBold font. The owner also asked for the content of both screens to be centred vertically, so keep that even where Figma differs.

The owner prefers the original final score row: the number with a coloured label under it, the die in the middle, and clear space above the Score and Penalty rows. Don't change that layout without asking.

**3. Match the Figma design**
- Needs: nothing more for most screens. Exact values are under "Design reference" below.
- Done when: colours, fonts, sizes and spacing come from the design reference and are defined once, and each screen has been compared with its design.

| Where | Live app | Figma |
|---|---|---|
| Player colours | `#CD218A` and `#217BCD` | `#CE1787` and `#0C85C8` |
| Button background | Same as the page | Lighter navy, `#1C3251` |
| Button corners | Square | Rounded: 4px on rectangular and undo buttons, 2px on the others |
| Font weights | Only Regular is loaded | Medium on buttons, SemiBold on big titles |
| Timer | Empty outline | Fills with a pink and blue gradient, reversed for Player 2 |
| Top corners (opponent) | "No dice" left, score right | Score left, "No dice" right, so each player sees the same layout |
| Undo | Small plain arrow | 48px button |
| Penalties during play | Not shown until the end | Shown in red above the score |
| Winner screen labels | "Score" and "Points" | "Final score" and "Score" |
| Winner screen numbers | Plain score, and "- 0" when there is no penalty | White score with a plus ("+13"), red penalty with a minus ("-3"), white dash when there is none |

The scoreboard was redesigned on 18 December 2026, so far only on the small winner screen (`1321:5754`). The large winner screen and both tie screens still show the old one. Unless told otherwise, use the new one everywhere.

**Decided with the owner on the step 2 mockup (18 December 2026).** These win over Figma and the table above.
- Every button and player name is Regular, except "Pass", which is Medium.
- "TIME'S UP!" and its message keep their current size and weight (48 and 24 Regular). "No dice" stays tappable there for both players, because disabling it would change some scores.
- The timer, Start and Countdown keep an outline on a solid background. The gradient fill comes with its animation in step 3.
- Position the phone: at least 24px between the instruction and Start.
- Playing: the last points and undo sit exactly halfway between the timer and the point buttons, on any phone.
- Point buttons are always square. They grow with the screen width from 48px (320 wide) to at most 72px (440 wide and up), with 12px between them and at least 16px at the sides.
- Penalty during play: the digit is centred over the score, with the minus sign to its left.
- "No dice" when on: the player's light colour, crossed-out die, undo arrow and the label "Undo".
- "New game" goes to the first screen. "Restart" keeps the same mode and goes to Position the phone.
- Pause, in order: Continue (gradient fill), New game (grey border), Restart (no border).
- Winner and Tie: Restart (gradient fill) and New game (grey border) side by side and equally wide (136px), with 16px between them, and 16px more space under the final score row. Three centred columns: Player 1's scores, the die with "Score" and "Penalty", and Player 2's scores. "Final score" lines up with the outer edges of the buttons.
- Playing and TIME'S UP! share the code for the corners and the Pass button.

**4. Cleaner Text and Button components**
- Now: every Text has to spell out its size, weight and colour. Button mixes shape, colour and border options, and screens override it with their own styles.
- Done when: there is a small set of named text styles and button types taken from Figma, and screens no longer override them.

**5. Flexible layout everywhere**
- Now: the Landing, Starting and Game screens place items at fixed positions, and several screens use fixed widths and heights. This is why Player 1's score floats mid-screen on "TIME'S UP!" on a tall phone.
- Done when: screens use flex layout and look right on small, medium and tall phones. Decorative backgrounds can still be positioned freely.

**Notes from building step 2**
- Every screen was measured against the mockup at 360 x 780 and 320 x 568. Nothing overflows.
- Accepted differences from the mockup: the die on Winner and Tie, and the play and pause icons, sit 1.5 to 2px higher. The "TIME'S UP!" message is left-aligned under its centred title, as in the mockup.
- On a 320 x 480 screen, smaller than the smallest target, Position the phone is too tight. Left as it is.
- Still to check on a real phone: that the buttons on Winner and Tie stay clear of the browser's address bar.

### Step 3: Clearer play (done and live)

**Decided with the owner on the step 3 mockup (18 December 2026).** These win over Figma and the notes below.
- Gradient borders: the colours flow around the button, on the three mode buttons, Start and the 3 second countdown.
- Timer during play: the border and the fill are blue towards Player 2 and pink towards Player 1, on both players' turns. The fill runs out like an hourglass, towards the player whose turn it is, so it ends in their own colour. The border stays.
- Adding points: a "+X" with the points of that tap appears above the player's score, flies up, shrinks and disappears, with a short sound like picking up an item in a video game: two quick rising notes ("Video game pick-up" in the mockup). The score changes at once. Undo has no sound.
- Points added this turn: the last points added in the middle, with all the taps under it ("+3", then "5 + 3"), and no total. A single tap shows no list. The owner first chose a total and changed it after seeing it in the app. When there is no more room, the oldest taps become "…".
- Confetti when the match ends, none on a tie. It is based on the winner's primary colour, with close shades from dark to nearly white (orange tones for pink, turquoise and violet for blue). It bursts from outside both sides of the screen, up and inwards, as if two people set it off, and then falls. The pieces are curly streamers, circles, squares, diamonds and rectangles.
- No mute button.
- No "out of dice" message: the "No dice" button from step 2 is enough (item 6).
- With motion turned off on the device: the borders stand still, there is no confetti, "+X" fades without flying, and the timer empties once a second.

**Notes from building step 3**
- Styles: the flowing border and the timer are in `src/styles/components/_button.scss`, the flying points and confetti in `src/styles/components/_layout.scss`. Everything is animated with CSS transforms, so it doesn't wait for the app's code.
- Flowing border: a disc of colour turns behind a solid inside, once every 4 seconds.
- Timer: the button itself has the gradient, and `.timer-empty` covers it as time runs out. Player 2's middle is rotated as a whole, so "towards the player" is always down.
- Flying points: `src/components/FlyingPoints/FlyingPoints.tsx`. Taps from before a pause don't fly again.
- The points sound is made in the browser, in `src/sounds/pointsSound.ts`, so there is no sound file.
- Points added this turn: at most 10 taps are shown, which is what fits at 320px. Undo has a fixed place, so it doesn't move while tapping it. The last points and the taps are centred together between the timer and the point buttons, so the point buttons sit slightly lower than in step 2.
- At 320 x 568 with a penalty showing, "+X" passes in front of the "5" button for a moment. It doesn't block taps.
- Still to check on a real phone: that the animations are smooth. On an iPhone, silent mode probably mutes the points sound.

**6. "No dice" button**
- Before step 2: after tapping, the label changed to "Have dice", which read like a status instead of an action.
- Design: off is navy with a crossed-out die and "No dice". On is filled with the player's light colour, with the crossed-out die, an undo arrow and the label "Annull".
- Wording: "Undo", not "Annull" (see Q3). The new look was built in step 2, and the owner decided in step 3 that it needs nothing more.
- Done when: both players can tell at a glance who is out of dice.

**9. Feedback when adding points**
- Now: only the last tap is shown (add 5 then 3, and you see "+3").
- Design: Figma also shows only the last points added, so this needs a small design addition.
- Done when: the points added this turn are visible (for example "+5 +3 = 8"), and each tap gives a small animation and a short sound.

**7. Animations**
- Design: the timer's gradient fill is in Figma, and should go down as time runs out.
- Idea: the gradient borders move subtly.
- Done when: the chosen animations run smoothly on a phone, don't delay any tap, and are reduced for people who have turned off motion on their device.

### Step 4: Onboarding (done, not released)

**8. Short, skippable introduction**
- Covers: what the app does, passing and the timer, adding points, "No dice" and extra turns.
- Done when: it appears on first use, can be skipped at any point, doesn't come back once skipped or finished, and can be reopened from the first screen.
- Comes last so that it shows the final design.

**Decided with the owner on the step 4 mockup (18 December 2026).**
- Five pages, each with one idea: one phone for both, pass the turn, add your points, out of dice, extra turns. The owner compared them with hints on a greyed-out play screen and chose the pages.
- The picture is in the centre of the screen. The text is above it, halfway between "Skip tutorial" and the picture.
- "Pass the turn" shows only the Pass button, without the timer.
- "Skip tutorial", with an arrow to the right, is at the top right.
- At the bottom of the first screen there is a "Skip tutorial" checkbox, which stays ticked for the next matches. When it isn't ticked, the tutorial opens after choosing a mode, before Position the phone.
- The current page is marked by the coloured So24 die (the app icon without its background), 32px high, which rolls a quarter turn per page: clockwise forwards, the other way backwards. There are 24px between it and "Next". The other pages are small grey diamonds (8px squares). Larger ones were tried and rejected.
- Short texts. They are under `tutorial` in `src/locale/en.json`. The owner wrote the text of "Extra turns".
- Skipping or finishing the tutorial ticks the box. Unticking it is how the tutorial is reopened.

- Language: English by default, and Italian. A button with the flag and "EN" or "IT" at the top right of the first screen shows the current language, and a tap changes to the other one. The choice is remembered.

**Notes from building step 4**
- The Italian texts are in `src/locale/it.json`, and a test checks that both languages have the same texts. The language is set up in `src/i18n.ts`.
- In Italian, player names in the diamonds are 20px instead of 24px, because "Giocatore 1" is longer. "Final score" is "Totale".
- The flags are drawings, not emoji, because Windows doesn't show flag emoji.
- The pages are in `src/screens/Tutorial.tsx`, the pictures in `src/components/TutorialPicture/TutorialPicture.tsx` and the styles in `src/styles/components/_tutorial.scss`.
- The checkbox is saved in the browser by `src/stores/tutorial.ts`, separately from the game, so the game rules don't know about the tutorial. If the browser blocks storage, it is remembered until the page closes.
- Next, a swipe or the small diamonds change the page.
- The pictures of "Add your points" and "Extra turns" move, except for people who turned off motion.
- At 320 x 568 the first page is the tightest, with 9px above and below the text. A longer text there would not fit.
- Still to check on a real phone: swiping, that the checkbox stays clear of the browser's address bar, and that the pictures stand still with motion turned off.

## Not decided yet

Found in the first review, and not on the owner's list.

- Save the game, so that refreshing or closing the page doesn't lose it.
- Prevent an accidental "No dice" tap from ending the game when the other player is already out of dice.
- Auto-format the code: the linter reports 1,616 errors, almost all formatting.
- Replace the default README with a real one.

## Open questions

Answered by the owner on 18 December 2026:
- **Q1.** Fix the unfair penalty in item 10? Yes. Penalties only count extra turns, and there is none when both players run out in the same turn number.
- **Q2.** How long should the ticking last? 8 seconds in Tactical, 5 in Standard and Frenetic. It pauses with the game and stops when the turn is passed.
- **Q3.** On the "No dice" button, "Undo" instead of "Annull"? Yes.
- **Q5.** With more sounds being added, do we want a mute button? No.
- The modes are renamed: Easy is now Tactical, and Hard is now Frenetic.

Needed later:
- **Q4.** The Figma logo uses the font Agency FB and the app uses Agdasima, a similar free font. Keep Agdasima?
- **Q6.** Which of the "Not decided yet" items do we want?

## Design reference

Read from Figma on 18 December 2026. The free Figma plan's monthly limit was reached that day, so check here first.

**Colours**

| Name | Value |
|---|---|
| Background | `#111D2E` |
| Background light (buttons) | `#1C3251` |
| Stroke ("No dice" border) | `#3D4858` |
| Light (text) | `#F0F2F9` |
| Grey | `#CBCBCB` |
| Penalty | `#EA5454` |
| Player 1 primary / secondary | `#CE1787` / `#F6A8D8` |
| Player 2 primary / secondary | `#0C85C8` / `#93D3F7` |

**Text** (Barlow Condensed)

| Use | Size and weight |
|---|---|
| Timer number | 64 Regular |
| Last points added | 48 Regular |
| WINNER, TIE | 40 SemiBold |
| Start | 40 Regular |
| Score number during play | 32 Regular |
| Final score number | 30 Regular |
| Point buttons | 30 Regular |
| Pass, penalty | 24 Medium |
| Other buttons, player names | 24 Regular |
| Position the phone instruction | 23 Regular |
| "Final score", and the Score and Penalty numbers on Winner and Tie | 24 Regular |
| "Score" and other labels | 20 Regular |
| Turn count | 16 Regular |
| "No dice" label | 14 Regular |
| "Turn" label | 13 Regular |
| So24 title (Agdasima) | 48 Regular |
| "TIME'S UP!" | 48 Regular |

**Sizes**

- Screen edges: 16px at the sides. 8px top and bottom, or 32px on the end screens.
- Diamond buttons: 80px square, rotated, 1px border in the player's secondary colour.
- "Pass": 100px square, the same as the timer (80px in Figma, but the owner asked for a bigger one).
- Touch areas are larger than the buttons look. Point buttons: 12px more above and below (24px on screens at least 700px high), half of the gap between them, and 16px at the outer sides. "No dice": 16px more, into the corner of the screen. "Pass": the whole upright square around the diamond, down to the edge of the screen. They must not overlap.
- Timer: 100px square, rotated, 3px border. In Figma it fills top to bottom with `#CE1787` at -25% to `#0C85C8` at 92%, swapped for Player 2. The owner chose other colours in step 3.
- Filled button: 160 degree gradient, `#217BCD` at 9% to `#CD218A` at 93%.
- Light gradient (button borders, Start and Countdown): left to right, `#3DADDC` to `#FF59BF`.
- Undo button: 48px square. "No dice" button: 56px square (48px in Figma, but the owner asked for a bigger one). Point buttons: 48 to 72px square. Point buttons have a 2px border, "No dice" 1px.
- Rectangular buttons: at least 49px high (41px in Figma, but the owner asked for taller ones), 24px side padding, and a 2px gradient or 1.5px grey border.

**Screens in Figma** (file `4esfmb8glh05RVCG8rHTyG`, 360 x 780 versions; each also has a 320 x 568 version)

| Screen | Node | Read in detail |
|---|---|---|
| First screen | `1466:863` | Yes |
| Position the phone | `1466:874` | Yes |
| Countdown | `1466:1009` | Not yet |
| Pause | `1466:882` | Before the owner's latest update |
| Playing | `1466:951` | Yes |
| Playing, with penalty | `1321:5427` (320 x 568) | Yes |
| Time's up | `1466:993` | Yes |
| Winner | `1321:5754` (320 x 568, newest scoreboard) | Yes |
| Winner, old scoreboard | `1466:889` | Yes |
| Tie, old scoreboard | `1466:920` | Yes |
| Components | page `901:931` | Image only |

On the screens with the old scoreboard, scores are red with a minus sign. Ignore that and follow the new one.
