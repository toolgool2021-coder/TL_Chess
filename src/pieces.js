const names = { k:'King', q:'Queen', r:'Rook', b:'Bishop', n:'Knight', p:'Pawn' };
const images = import.meta.glob('./assets/pieces/*.webp', { eager: true, query: '?url', import: 'default' });

export function pieceUrl(type, skin = 'default') {
  const suffix = skin === 'blue' ? 'Skin_1' : 'default';
  return images['./assets/pieces/' + names[type] + '_' + suffix + '.webp'];
}

export function pieceImage(piece, blackSkin) {
  const skin = piece.color === 'b' && blackSkin === 'blue' ? 'blue' : 'default';
  const img = document.createElement('img');
  img.src = pieceUrl(piece.type, skin);
  img.alt = '';
  img.draggable = false;
  img.className = 'chess-piece' + (piece.color === 'b' && skin === 'default' ? ' classic-black' : '');
  return img;
}
