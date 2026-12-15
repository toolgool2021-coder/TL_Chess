export function visibleSkin(color, selected, ownColor) {
  return color===ownColor ? selected : 'classic';
}
export function ownPieceColor(game, uid, reviewing=false) {
  if(!game) return 'w'; // Local practice uses White as the player's side.
  if(reviewing || !uid) return null;
  return game.white===uid ? 'w' : game.black===uid ? 'b' : null;
}
