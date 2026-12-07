# Book or Bust: chess opening trainer

A meme-powered chess opening trainer. Pick an opening, play the moves yourself, and Claude plays back as a human-like opponent who sometimes goes off-book to surprise you.

- **3,865 named openings** from the Lichess chess-openings database (CC0), in a searchable library sorted into categories (Open, Semi-open, Closed, Indian, English, Réti, Flank), then by family (149 families) and variation, with ECO codes, side and gambit filters.
- **9 featured courses** with hand-picked surprise lines: Italian, Ruy Lopez, Queen's Gambit, London (as White); Sicilian Najdorf, Caro-Kann, French, King's Indian, Stafford Gambit (as Black).
- **Four modes**:
  - *Play*: you play the opening, Claude replies with book moves and known sidelines from the database, sometimes going fully off-book.
  - *Learn*: step through a line move by move or guess each move; an explorer lists every named continuation from the current position.
  - *Review*: spaced repetition. Star openings to build a deck; a perfect run pushes the next review out (1, 3, 7, 16, 35, 80 days), a miss brings it back in 10 minutes.
  - *Speed run*: 60 seconds of random openings from a pool you choose.
- **Live opening names**: the status bar names the position after every move.
- **Surprise level slider**: how often the opponent leaves the book.
- **Claude as opponent**: when opened as a Claude artifact, Claude picks off-book moves and trash-talks. Elsewhere a small local engine fills in.
- **Real SVG pieces**, six board themes, slide animations, drag-and-drop, promotion picker, captured-pieces tray with material count.
- **Arrows**: last-move arrow (blue for you, orange for Claude), right-click drag to draw your own arrows and circles.
- **Sound effects** made live with WebAudio (moves, captures, checks, castling, fanfares, sad trombone), with a mute button.
- **Keyboard shortcuts**: H hint, U undo, F flip, N new game, M mute.
- **Hint button**: first press makes the right piece glow, second press shows the move with an arrow and a coach explanation from Claude.
- **Meme reaction cards**, confetti, XP, a book-move streak with milestones and a best record, a daily streak, and mastered lines.
- **Training wheels** to show the book move before you play it.

Open `index.html` in a browser to play locally. `chess.js` is chess.js 0.10.3 by Jeff Hlywa (BSD-2-Clause).
