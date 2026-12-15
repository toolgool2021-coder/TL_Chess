import { CLASSIFICATIONS } from './annotations.js';
// The original PNGs remain in image/moves. These small copies keep the board fast.
const artwork=import.meta.glob('../image/optimized/moves/*.webp',{eager:true,query:'?url',import:'default'});
for(const mark of CLASSIFICATIONS) {
  const file=mark.id[0].toUpperCase()+mark.id.slice(1)+'_Default.webp';
  mark.image=artwork['../image/optimized/moves/'+file] || null;
}
