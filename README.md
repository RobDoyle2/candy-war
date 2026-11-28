# Candy War: first playable version

A 3D candy battle royale, built from Robert's *Candy War Game Design Document*.

## How to play it

**Easiest:** double-click `index.html`. It opens in your web browser (Chrome, Edge or Firefox work best).
Everything it needs is in this repository, so it works without the internet.

**Or with a little web server** (run this inside the downloaded folder):

```
python3 -m http.server 8080
```

then open <http://localhost:8080/> in your browser.

It works on a computer (keyboard and mouse) and on phones and tablets (touch controls). Click or tap **Drop in!** to start.

**On a phone or tablet:** turn it sideways. Move with the joystick on the left (push it all the way to run), drag the right side of the screen to look around, and use the **Swing**, **Jump** and swap buttons. The game uses lighter graphics on phones so it runs smoothly.

**On a computer:**

| Key | What it does |
| --- | --- |
| W A S D | Move (and steer your umbrella while you drop in) |
| Shift | Run |
| Mouse | Look around (if the mouse doesn't turn the camera, hold the right mouse button and drag) |
| Left click | Swing your weapon |
| Space | Jump |
| 1 to 9 and 0, Q, mouse wheel or click a slot | Pick a weapon. The weapon bar shows only the weapons you've found, numbered in order (1 is always your starter weapon). |
| Esc or P | Pause |
| M | Sound on/off |

## What's in this version

- **Sweet Island:** one small island. The ground is cake with frosting and sprinkles. The cliffs are cut cake, so you can see the layers: frosting, sponge, cream, jam and chocolate. Around the island is a sea of strawberry milk. If you fall in, it washes you back to shore and you lose a little health.
- **Cotton candy trees** grow all over the island, along with rock candy crystals and gumdrops.
- **Pip the Candy Shepherdess**, the Bo Peep-style starting character, with **4,320 health**. Her shepherd's crook is a candy cane, and it is her starting weapon.
- **The Giant Hammer Lollipop**, waiting on a glowing cake stand near where you land. It hits hard, hits everyone in front of you, and makes the ground shake.
- **The Pink Sticky Lollipop**, on a pink cake stand on top of the hill (a pink dot on the minimap). You get 3 at a time, and the stand refills after 25 seconds. Lick one (slurp!) and stick it in a rival's hair. While it's stuck they slow down and can't attack because they're busy trying to pull it off. After a couple of seconds they yank it off and their hair flies away in a puff (600 damage), and they stay bald for the rest of the match. No blood, just weird. Sticking one on someone who's already bald just goes *boing* (350 damage).
  - **Rivals can do it to you too!** Each rival starts with one sticky lollipop. Listen for a *slurp* and watch for "Slurp!" above a rival: that's your warning to get away. If one gets stuck in Pip's hair, she slows down and can't swing. Click or press **E** fast (on a phone, tap **SWING** fast) to pull it off sooner. When it comes off, Pip's hair comes with it (600 damage), and she stays bald for the rest of the match. Rivals use them on each other too.
- **The Mega Lollipop and the earthquake.** There are 14 kinds of lollipop to collect: the Giant Hammer Lollipop, the Pink Sticky Lollipop and twelve flavour lollipops hidden around the island (Rainbow Swirl, Sour Apple, Blue Raspberry, Golden Honey, Bubblegum, Fizzy Cola, Peppermint Swirl, Popping Candy, Ghost Mint, Chocolate Shield, Grape Jelly and Candy Magnet, shown as coloured dots on the minimap). The row of dots at the top of the screen shows which ones you have. Collect all 14 and you get the **Mega Lollipop**. Swing it to slam the ground and start an **earthquake**:
  - the ground shakes, and rivals close by are knocked off their feet (400 damage)
  - every cotton candy tree nearby wobbles and then falls over, the closest ones first
  - a pink zone on the ground shows where each tree will land, so run out of it! Anyone under a tree when it lands gets **squished** flat for a moment (800 damage). That includes you!
  - rivals try to dodge the falling trees too
  - you get one earthquake per match. The fallen trees stay down until the next match.
- **Twelve flavour lollipop weapons.** Each flavour lollipop you find is also a weapon with its own power (these are ideas for Robert to change):
  - **Rainbow Swirl:** makes a rival **dizzy** for 3 seconds. Stars spin round their head, they wander about and can't attack.
  - **Sour Apple:** so sour the rival puckers up and **shrinks** for 6 seconds: tiny, slower, and their hits do half damage.
  - **Blue Raspberry:** **freezes** a rival in a block of blue ice candy for 2.5 seconds.
  - **Golden Honey:** leaves a sticky **honey puddle** for 8 seconds. Rivals walking through it slow right down (you don't get stuck in your own honey).
  - **Bubblegum:** traps a rival in a giant pink **bubble** that floats them up into the air. After 3 seconds it goes **POP** and they drop back down. Hitting someone in a bubble pops it early.
  - **Fizzy Cola:** a fizzy **blast** that throws every rival in front of you backwards (it can knock them off a cliff into the milk).
  - **Peppermint Swirl:** Pip **spins** in a minty whirlwind and knocks back everyone around her, in every direction.
  - **Popping Candy:** the long-range lollipop. It **shoots** a crackling candy ball that flies over the cake and explodes ("POP POP!") when it hits someone or something, hitting everyone close by. It aims at a rival roughly in front of you.
  - **Chocolate Shield:** lick it for a chocolate **shell** that blocks the next 3 hits (or lasts 10 seconds). It takes 18 seconds to recharge. The slot shows how many hits are left, then the recharge countdown.
  - **Grape Jelly:** a huge **bounce** into the air (you can steer), then a **slam** when you land that knocks back and hurts everyone close by.
  - **Candy Magnet:** **pulls** rivals in front of you (up to 12 units away) towards you, and pulls nearby candy coins straight to you.
  - **Ghost Mint:** lick it to turn **see-through** for 6 seconds. Rivals can't find you and stop chasing you. Attacking with anything makes you visible again, and it takes 14 seconds to recharge (the slot shows the countdown).
  - **Rivals use them too!** Each rival carries one random flavour lollipop and sometimes swings it instead of a normal hit. Most rivals carry one of the newer lollipops: about 4 in 10 have Peppermint Swirl or Popping Candy, and about 3 in 10 have Bubblegum or Fizzy Cola. Those get 4 uses and are used about 2 swings in 5. A rival with Fizzy Cola can blast you from a bit further away, and one with Popping Candy shoots from up to 16 units. The older flavours (Rainbow Swirl, Sour Apple, Blue Raspberry, Golden Honey) get 2 uses and are used about 1 swing in 4. (Change this with the `RIVAL_FLAVOUR_*` and `RIVAL_NEW_*` settings near the top of `game.js`.) Watch which lollipop a rival is holding:
    - Rainbow Swirl makes Pip **dizzy**: she can't walk straight or swing for 3 seconds.
    - Sour Apple makes Pip **shrink**: she's slower and her hits do half damage for 6 seconds.
    - Blue Raspberry **freezes** Pip. Click or press **E** fast (on a phone, tap **SWING** fast) to crack the ice and break out sooner.
    - Golden Honey leaves a puddle that slows Pip down (and stops her jumping) while she's in it.
    - Bubblegum floats Pip up in a bubble. Click or press **E** fast (tap **SWING** on a phone) to pop it sooner.
    - Fizzy Cola blasts Pip backwards.
    - Peppermint Swirl knocks Pip back if she's standing near a spinning rival.
    - Popping Candy: rivals can shoot it at Pip from up to 16 units away, so keep moving!
    - Rivals can shield themselves with Chocolate Shield, jelly-slam you, or magnet-pull you towards them from up to 10 units away.
    - Rivals never get Ghost Mint (an invisible rival wouldn't be fair).
  The numbers for each power are near the top of `game.js` (`DIZZY_TIME`, `SOUR_TIME`, `FREEZE_TIME`, `HONEY_TIME` and so on).
- **100 characters.** Every character from the design document's health list is in the game, with their own health number. Click **Characters** on the start screen to see them all. Pick one to see them in 3D. Characters look different from each other (shepherdess girls and gummy bears in lots of candy colours), and ones with more health are a bit bigger. Each one starts with a candy cane crook, a candy cane or a lollipop.
  - You start with **Pip the Candy Shepherdess**. Every other character is locked.
  - **Try it out (60s):** play a free 60-second try-out with any locked character before you spend coins. Try-outs don't earn coins.
  - **Unlock:** each character costs coins (150 for #2, going up to 2,600 for #100). Having enough coins doesn't unlock anything by itself. You choose the character, click **Unlock**, and then confirm with **Yes, unlock**, so you can't do it by accident.
  - Your coins, unlocked characters and chosen character are saved automatically in the browser you play in.
- **Save code.** Click **Save code** on the start screen to see a short code like `CW-16J-15-…-9E` that holds your coins, unlocked characters and chosen character. Copy it or write it down. On any other browser, phone or copy of the game, open **Save code**, type it into **Load a save code** and confirm, and you carry on where you left off. It's also a backup in case the browser's data gets cleared.
  - The code never uses I, L, O or U, so it's easy to write down (typing O instead of 0, or lowercase letters, still works).
  - It has a built-in check, so a mistyped code is rejected instead of loading the wrong progress.
  - Loading a code replaces the progress in that browser, so it asks you to confirm first.
  - **Names:** #1 and #2 are from the design document. #3 to #8 have placeholder names. The rest show as "Character 9", "Character 10" and so on until Robert names them. To name a character, add it to `CHARACTER_NAMES` near the top of `game.js`.
- **7 rivals** to beat, picked at random from the 100 characters each match (never the one you're playing).
- **Kid-friendly:** no blood. When someone's health runs out they *pop* into a cloud of sprinkles and drop some candy.
- **Coins:** pick up wrapped candies (+5), pop a rival (+50), win (+200). Your coin count is always in the top-right corner. It's saved in your browser, and there's no real money.
- **The Sugar Storm:** a purple storm wall that slowly closes in so the match ends. Stay inside the circle on the minimap.

## Not built yet (from the design document)

- More lollipop weapons
- Names for characters 9 to 100, and special looks or weapons for each one
- Real online multiplayer. The rivals in this version are computer players.

## Files

- `index.html`: the page, the screen layout and the menus
- `game.js`: the whole game (island, characters, weapons, rivals, coins, storm)
- `vendor/three.min.js`: the [three.js](https://threejs.org) 3D library (MIT licence, see `vendor/three-LICENSE.txt`)
