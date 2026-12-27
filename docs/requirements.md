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
6. A key counts as pressed when the finger touches it, not when it lifts. It looks darker (a black key lighter) while it is held.
7. In landscape, the key with the right name counts in either octave.
8. After the right key, the top third turns green and shows a check mark. The next note comes 0.8 seconds later; keys pressed before that do nothing.
9. After a wrong key, the top third turns red, shows a cross and names the pressed key, for example "That was Fa". A black key is named by both its names: "That was Do♯ / Re♭". The same note stays until its key is pressed.

## Logo and home screen

10. The logo is three white keys and two black ones on a dark rounded square, with the middle white key green. It is the icon of the browser tab and of the phone's home screen. The game itself does not show it.
11. Opened from the phone's home screen, the game hides the browser's address bar.

## Not part of the game

Sound, scores, saved progress, settings and a dark theme. On a phone in dark mode, the game keeps its light colors.
