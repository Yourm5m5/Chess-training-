// Opening book. First line of each opening is the main line; the rest are
// the "surprises" the opponent can throw at you.
var OPENINGS = [
 {id:"italian",name:"Italian Game",side:"w",level:"Beginner",blurb:"Bishop to c4, aim at f7, vibe hard. The classic first opening.",lines:[
  {name:"Giuoco Piano",moves:"e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5"},
  {name:"Two Knights, quiet d3",moves:"e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 c3"},
  {name:"Fried Liver attempt",moves:"e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6"},
  {name:"Hungarian Defense",moves:"e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 Nc3 Nf6"}]},
 {id:"ruy",name:"Ruy Lopez",side:"w",level:"Intermediate",blurb:"Pin-adjacent pressure on e5. 500 years old and still slaps.",lines:[
  {name:"Closed Morphy",moves:"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3"},
  {name:"Berlin Wall",moves:"e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8"},
  {name:"Schliemann Gambit",moves:"e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5"}]},
 {id:"qg",name:"Queen's Gambit",side:"w",level:"Beginner",blurb:"Offer a pawn, take the centre. Netflix made it famous.",lines:[
  {name:"Declined, Orthodox",moves:"d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6"},
  {name:"Accepted",moves:"d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6"},
  {name:"Slav",moves:"d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O"},
  {name:"Albin Countergambit",moves:"d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2"}]},
 {id:"london",name:"London System",side:"w",level:"Beginner",blurb:"Same setup every game. Boring? Maybe. Effective? Yes.",lines:[
  {name:"vs ...d5",moves:"d4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O Bd3"},
  {name:"vs King's Indian setup",moves:"d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3"},
  {name:"The b2 pawn grab",moves:"d4 Nf6 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nb5"}]},
 {id:"najdorf",name:"Sicilian Najdorf",side:"b",level:"Advanced",blurb:"Fight for a win from move one. Fischer and Kasparov's favourite.",lines:[
  {name:"English Attack",moves:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3"},
  {name:"Bg5 main line",moves:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7"},
  {name:"Alapin",moves:"e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6"},
  {name:"Smith-Morra Gambit",moves:"e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6"},
  {name:"Moscow Bb5+",moves:"e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6"}]},
 {id:"caro",name:"Caro-Kann",side:"b",level:"Beginner",blurb:"Solid as a rock. Your opponent will get bored before you crack.",lines:[
  {name:"Classical",moves:"e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7"},
  {name:"Advance",moves:"e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 O-O Nc6"},
  {name:"Exchange",moves:"e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4"},
  {name:"Fantasy Variation",moves:"e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 exd4 Bc4"}]},
 {id:"french",name:"French Defense",side:"b",level:"Intermediate",blurb:"e6 and d5. Cramped but sneaky. Counterpunch with ...c5.",lines:[
  {name:"Winawer",moves:"e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4"},
  {name:"Advance",moves:"e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3"},
  {name:"Exchange",moves:"e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O"},
  {name:"Tarrasch",moves:"e4 e6 d4 d5 Nd2 c5 exd5 Qxd5 Ngf3 cxd4 Bc4 Qd6 O-O Nf6"}]},
 {id:"kid",name:"King's Indian Defense",side:"b",level:"Intermediate",blurb:"Let White build a centre, then blow it up. Very spicy.",lines:[
  {name:"Classical",moves:"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7"},
  {name:"Four Pawns Attack",moves:"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6"},
  {name:"Fianchetto",moves:"d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6 c4"},
  {name:"vs London",moves:"d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 O-O"}]},
 {id:"stafford",name:"Stafford Gambit",side:"b",level:"Meme",blurb:"Objectively dubious. Practically a trap factory. Pure memes.",lines:[
  {name:"The famous trap (6.Bg5??)",moves:"e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#"},
  {name:"The e5 trap",moves:"e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+ Kxf2 Qxd1"},
  {name:"Careful defender",moves:"e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5"},
  {name:"White declines: Four Knights",moves:"e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5 Bb4 O-O O-O d3 d6"}]}
];
if (typeof module !== 'undefined') module.exports = OPENINGS;
