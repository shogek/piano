# Piano Key Learning Game Requirements

This document is the product source of truth. When code or tests disagree with a requirement here, change the code or tests. Behavior that exists only in code is not a requirement.

## Goal

Teach which piano key plays which note, by name: Do, Re, Mi, Fa, Sol, La, Si, and the black keys between them, each by both its names: Do♯ or Re♭, Re♯ or Mi♭, Fa♯ or Sol♭, Sol♯ or La♭, La♯ or Si♭. The game is played by touch on a Samsung Galaxy S22, whose screen is 360 × 780 CSS px, in portrait or landscape. A mouse works too. The game does not have to work with a computer keyboard or a screen reader.

## Layout

1. The top third of the screen shows the note to find. The piano keys fill the full width of the bottom two thirds. This is the same in both orientations.
2. Portrait shows one octave, from Do to Si. Landscape shows two. Turning the phone switches between them and keeps the current note.
3. The black keys are drawn where a piano has them. No key shows its name.
4. Playing the keys never scrolls or zooms the page, and never selects text.

## Finding a note

5. The game asks for a random key out of the twelve, white and black ones equally often, and never the same key twice in a row. It asks for a black key by one of its two names, picked at random.
6. A key counts as pressed when the finger touches it, not when it lifts. It sinks and changes shade while it is held.
7. In landscape, the key with the right name counts in either octave.
8. After the right key, the top third turns green and shows a check mark. The next note comes 0.5 seconds later; keys pressed before that sound, but do not count.
9. After a wrong key, the top third turns red, shows a cross and names the pressed key, for example "That was Fa". A black key is named by both its names: "That was Do♯ / Re♭". The same note stays until its key is pressed.

## Sound, vibration and movement

10. Every key plays its own pitch when it is touched, wrong ones too. Portrait plays the octave from the Do in the middle of a piano, and the second octave of landscape is one higher.
11. The right key turns green and throws sparks from where the finger is, the note jumps, the green spreads across the top third, and the phone vibrates briefly. The sparks may still fly when the next note comes.
12. A wrong key turns red for a moment and shakes, as does the note, and the phone vibrates twice.
13. If the phone asks for less motion, nothing shakes, jumps, spreads or throws sparks. The colors, the sound and the vibration stay.
14. Browsers block sound and vibration until the first finger lifts, so those of the first touch come then.

## Streak

15. The top left corner counts the notes found in a row on the first try: "3 in a row". A wrong key ends the streak, and finding that note afterwards does not count.
16. Below it stands the longest streak ever: "Best 12", or "New best!" while the streak is longer than any before it. Neither line shows while it would say 0.
17. The sparks are more and fly further at 10, 25 and 50 in a row, and once when a streak beats the best one.
18. The best streak is saved on the phone. The current one ends when the game is closed.

## Logo and home screen

19. The logo is three white keys and two black ones on a dark rounded square, with the middle white key green. It is the icon of the browser tab and of the phone's home screen. The game itself does not show it.
20. Opened from the phone's home screen, the game hides the browser's address bar.

## Settings

21. A button showing a cog, in the top right corner, opens a small dialog with a checkbox that turns the **Sound** of the keys off and on, which is on at first, and the theme as three radio buttons: **Light**, **Dark** and **System**. A choice applies at once, is remembered, and leaves the dialog open. Escape, the phone's back gesture or a tap outside the dialog closes it.
22. **System** is the default theme. It follows the phone's setting, also when that changes while the game is open.
23. In the dark theme the whole screen is dark: the white keys are dark grey, and the black keys are darker still. The browser's address bar takes the color of the page in both themes.
24. Opened from the phone's home screen, the game starts with a dark screen in either theme, because that color cannot follow the theme.

## Not part of the game

Points, time limits and progress for each key.
