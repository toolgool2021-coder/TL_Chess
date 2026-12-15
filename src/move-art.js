import { CLASSIFICATIONS } from './annotations.js';

// Files are bundled automatically when added to image/moves/.
const artwork=import.meta.glob('/image/moves/*.{png,webp,svg}',{eager:true,query:'?url',import:'default'});
for(const mark of CLASSIFICATIONS) {
  for(const ext of ['png','webp','svg']) {
    const url=artwork['/image/moves/'+mark.id+'.'+ext];
    if(url) {mark.image=url;break;}
  }
}
