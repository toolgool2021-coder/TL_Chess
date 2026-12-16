import { CLASSIFICATIONS } from './annotations.js';
// Optimized WebP copies keep the move picker light on mobile connections.
const artwork=import.meta.glob('../image/optimized/moves/*.webp',{eager:true,query:'?url',import:'default'});
for(const mark of CLASSIFICATIONS) {
  const file=mark.id[0].toUpperCase()+mark.id.slice(1)+'_Default.webp';
  mark.image=artwork['../image/optimized/moves/'+file] || null;
}
