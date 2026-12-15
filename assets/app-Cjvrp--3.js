var Og=Object.defineProperty;var Mg=(n,e,t)=>e in n?Og(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ie=(n,e,t)=>Mg(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function Lg(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function xg(n,e,t,r,i){const s={move:n,variations:i};return e&&(s.suffix=e),t&&(s.nag=t),r!==null&&(s.comment=r),s}function Fg(...n){const[e,...t]=n;let r=e;for(const i of t)i!==null&&(r.variations=[i,...i.variations],i.variations=[],r=i);return e}function Ug(n,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const r=t.variations[0];if(!r){t.comment=e.marker.comment;break}t=r}}return{headers:n,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function qg(n,e){function t(){this.constructor=n}t.prototype=e.prototype,n.prototype=new t}function ri(n,e,t,r){var i=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(i,ri.prototype),i.expected=e,i.found=t,i.location=r,i.name="SyntaxError",i}qg(ri,Error);function ac(n,e,t){return t=t||" ",n.length>e?n:(e-=n.length,t+=t.repeat(e),n+t.slice(0,e))}ri.prototype.format=function(n){var e="Error: "+this.message;if(this.location){var t=null,r;for(r=0;r<n.length;r++)if(n[r].source===this.location.source){t=n[r].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,a=this.location.source+":"+s.line+":"+s.column;if(t){var c=this.location.end,l=ac("",s.line.toString().length," "),h=t[i.line-1],f=i.line===c.line?c.column:h.length+1,g=f-i.column||1;e+=`
 --> `+a+`
`+l+` |
`+s.line+" | "+h+`
`+l+" | "+ac("",i.column-1," ")+ac("",g,"^")}else e+=`
 at `+a}return e};ri.buildMessage=function(n,e){var t={literal:function(h){return'"'+i(h.text)+'"'},class:function(h){var f=h.parts.map(function(g){return Array.isArray(g)?s(g[0])+"-"+s(g[1]):s(g)});return"["+(h.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(h){return h.description}};function r(h){return h.charCodeAt(0).toString(16).toUpperCase()}function i(h){return h.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+r(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+r(f)})}function s(h){return h.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+r(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+r(f)})}function a(h){return t[h.type](h)}function c(h){var f=h.map(a),g,m;if(f.sort(),f.length>0){for(g=1,m=1;g<f.length;g++)f[g-1]!==f[g]&&(f[m]=f[g],m++);f.length=m}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(h){return h?'"'+i(h)+'"':"end of input"}return"Expected "+c(n)+" but "+l(e)+" found."};function $g(n,e){e=e!==void 0?e:{};var t={},r=e.grammarSource,i={pgn:Mt},s=Mt,a="[",c='"',l="]",h=".",f="O-O-O",g="O-O",m="0-0-0",P="0-0",N="$",C="{",v="}",U=";",F="(",$=")",K="1-0",se="0-1",H="1/2-1/2",T="*",_=/^[a-zA-Z]/,w=/^[^"]/,E=/^[0-9]/,I=/^[.]/,b=/^[a-zA-Z1-8\-=]/,y=/^[+#]/,Ee=/^[!?]/,Le=/^[^}]/,Vt=/^[^\r\n]/,_e=/^[ \t\r\n]/,Xe=ht("tag pair"),Se=Ne("[",!1),bt=Ne('"',!1),Ot=Ne("]",!1),at=ht("tag name"),pe=He([["a","z"],["A","Z"]],!1,!1),Jn=ht("tag value"),St=He(['"'],!0,!1),Xn=ht("move number"),Rt=He([["0","9"]],!1,!1),Qa=Ne(".",!1),xs=He(["."],!1,!1),Dr=ht("standard algebraic notation"),Vr=Ne("O-O-O",!1),Ti=Ne("O-O",!1),Ai=Ne("0-0-0",!1),bi=Ne("0-0",!1),Or=He([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Fs=He(["+","#"],!1,!1),Ya=ht("suffix annotation"),Us=He(["!","?"],!1,!1),qs=ht("NAG"),Si=Ne("$",!1),$s=ht("brace comment"),Ja=Ne("{",!1),Mr=He(["}"],!0,!1),Ri=Ne("}",!1),Bs=ht("rest of line comment"),Ue=Ne(";",!1),qe=He(["\r",`
`],!0,!1),Lr=ht("variation"),js=Ne("(",!1),zs=Ne(")",!1),Xa=ht("game termination marker"),Zn=Ne("1-0",!1),Ks=Ne("0-1",!1),Hs=Ne("1/2-1/2",!1),Ci=Ne("*",!1),Za=ht("whitespace"),Ws=He([" ","	","\r",`
`],!1,!1),Pi=function(S,V){return Ug(S,V)},Gs=function(S){return Object.fromEntries(S)},Qs=function(S,V){return[S,V]},er=function(S,V){return{root:S,marker:V}},ki=function(S,V){return Fg(Lg(S),...V.flat())},Ni=function(S,V,O,Q,J){return xg(S,V,O,Q,J)},rn=function(S){return S},Ys=function(S){return S.replace(/[\r\n]+/g," ")},xr=function(S){return S.trim()},Js=function(S){return S},tr=function(S,V){return{result:S,comment:V}},D=e.peg$currPos|0,Re=[{line:1,column:1}],ut=D,zt=e.peg$maxFailExpected||[],B=e.peg$silentFails|0,nr;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=i[e.startRule]}function Ne(S,V){return{type:"literal",text:S,ignoreCase:V}}function He(S,V,O){return{type:"class",parts:S,inverted:V,ignoreCase:O}}function ec(){return{type:"end"}}function ht(S){return{type:"other",description:S}}function rr(S){var V=Re[S],O;if(V)return V;if(S>=Re.length)O=Re.length-1;else for(O=S;!Re[--O];);for(V=Re[O],V={line:V.line,column:V.column};O<S;)n.charCodeAt(O)===10?(V.line++,V.column=1):V.column++,O++;return Re[S]=V,V}function Di(S,V,O){var Q=rr(S),J=rr(V),fe={source:r,start:{offset:S,line:Q.line,column:Q.column},end:{offset:V,line:J.line,column:J.column}};return fe}function G(S){D<ut||(D>ut&&(ut=D,zt=[]),zt.push(S))}function Fr(S,V,O){return new ri(ri.buildMessage(S,V),S,V,O)}function Mt(){var S,V,O;return S=D,V=Xs(),O=Zs(),S=Pi(V,O),S}function Xs(){var S,V,O;for(S=D,V=[],O=Vi();O!==t;)V.push(O),O=Vi();return O=$e(),S=Gs(V),S}function Vi(){var S,V,O,Q,J,fe,Kt;return B++,S=D,$e(),n.charCodeAt(D)===91?(V=a,D++):(V=t,B===0&&G(Se)),V!==t?($e(),O=Oi(),O!==t?($e(),n.charCodeAt(D)===34?(Q=c,D++):(Q=t,B===0&&G(bt)),Q!==t?(J=Mi(),n.charCodeAt(D)===34?(fe=c,D++):(fe=t,B===0&&G(bt)),fe!==t?($e(),n.charCodeAt(D)===93?(Kt=l,D++):(Kt=t,B===0&&G(Ot)),Kt!==t?S=Qs(O,J):(D=S,S=t)):(D=S,S=t)):(D=S,S=t)):(D=S,S=t)):(D=S,S=t),B--,S===t&&B===0&&G(Xe),S}function Oi(){var S,V,O;if(B++,S=D,V=[],O=n.charAt(D),_.test(O)?D++:(O=t,B===0&&G(pe)),O!==t)for(;O!==t;)V.push(O),O=n.charAt(D),_.test(O)?D++:(O=t,B===0&&G(pe));else V=t;return V!==t?S=n.substring(S,D):S=V,B--,S===t&&(V=t,B===0&&G(at)),S}function Mi(){var S,V,O;for(B++,S=D,V=[],O=n.charAt(D),w.test(O)?D++:(O=t,B===0&&G(St));O!==t;)V.push(O),O=n.charAt(D),w.test(O)?D++:(O=t,B===0&&G(St));return S=n.substring(S,D),B--,V=t,B===0&&G(Jn),S}function Zs(){var S,V,O;return S=D,V=Li(),$e(),O=no(),O===t&&(O=null),$e(),S=er(V,O),S}function Li(){var S,V,O,Q;for(S=D,V=Lt(),V===t&&(V=null),O=[],Q=eo();Q!==t;)O.push(Q),Q=eo();return S=ki(V,O),S}function eo(){var S,V,O,Q,J,fe,Kt,ir;if(S=D,$e(),Ur(),$e(),V=to(),V!==t){for(O=xi(),O===t&&(O=null),Q=[],J=vn();J!==t;)Q.push(J),J=vn();for(J=$e(),fe=Lt(),fe===t&&(fe=null),Kt=[],ir=Ui();ir!==t;)Kt.push(ir),ir=Ui();S=Ni(V,O,Q,fe,Kt)}else D=S,S=t;return S}function Ur(){var S,V,O,Q,J,fe;for(B++,S=D,V=[],O=n.charAt(D),E.test(O)?D++:(O=t,B===0&&G(Rt));O!==t;)V.push(O),O=n.charAt(D),E.test(O)?D++:(O=t,B===0&&G(Rt));if(n.charCodeAt(D)===46?(O=h,D++):(O=t,B===0&&G(Qa)),O!==t){for(Q=$e(),J=[],fe=n.charAt(D),I.test(fe)?D++:(fe=t,B===0&&G(xs));fe!==t;)J.push(fe),fe=n.charAt(D),I.test(fe)?D++:(fe=t,B===0&&G(xs));V=[V,O,Q,J],S=V}else D=S,S=t;return B--,S===t&&(V=t,B===0&&G(Xn)),S}function to(){var S,V,O,Q,J,fe;if(B++,S=D,V=D,n.substr(D,5)===f?(O=f,D+=5):(O=t,B===0&&G(Vr)),O===t&&(n.substr(D,3)===g?(O=g,D+=3):(O=t,B===0&&G(Ti)),O===t&&(n.substr(D,5)===m?(O=m,D+=5):(O=t,B===0&&G(Ai)),O===t&&(n.substr(D,3)===P?(O=P,D+=3):(O=t,B===0&&G(bi)),O===t))))if(O=D,Q=n.charAt(D),_.test(Q)?D++:(Q=t,B===0&&G(pe)),Q!==t){if(J=[],fe=n.charAt(D),b.test(fe)?D++:(fe=t,B===0&&G(Or)),fe!==t)for(;fe!==t;)J.push(fe),fe=n.charAt(D),b.test(fe)?D++:(fe=t,B===0&&G(Or));else J=t;J!==t?(Q=[Q,J],O=Q):(D=O,O=t)}else D=O,O=t;return O!==t?(Q=n.charAt(D),y.test(Q)?D++:(Q=t,B===0&&G(Fs)),Q===t&&(Q=null),O=[O,Q],V=O):(D=V,V=t),V!==t?S=n.substring(S,D):S=V,B--,S===t&&(V=t,B===0&&G(Dr)),S}function xi(){var S,V,O;for(B++,S=D,V=[],O=n.charAt(D),Ee.test(O)?D++:(O=t,B===0&&G(Us));O!==t;)V.push(O),V.length>=2?O=t:(O=n.charAt(D),Ee.test(O)?D++:(O=t,B===0&&G(Us)));return V.length<1?(D=S,S=t):S=V,B--,S===t&&(V=t,B===0&&G(Ya)),S}function vn(){var S,V,O,Q,J;if(B++,S=D,$e(),n.charCodeAt(D)===36?(V=N,D++):(V=t,B===0&&G(Si)),V!==t){if(O=D,Q=[],J=n.charAt(D),E.test(J)?D++:(J=t,B===0&&G(Rt)),J!==t)for(;J!==t;)Q.push(J),J=n.charAt(D),E.test(J)?D++:(J=t,B===0&&G(Rt));else Q=t;Q!==t?O=n.substring(O,D):O=Q,O!==t?S=rn(O):(D=S,S=t)}else D=S,S=t;return B--,S===t&&B===0&&G(qs),S}function Lt(){var S;return S=Fi(),S===t&&(S=tc()),S}function Fi(){var S,V,O,Q,J;if(B++,S=D,n.charCodeAt(D)===123?(V=C,D++):(V=t,B===0&&G(Ja)),V!==t){for(O=D,Q=[],J=n.charAt(D),Le.test(J)?D++:(J=t,B===0&&G(Mr));J!==t;)Q.push(J),J=n.charAt(D),Le.test(J)?D++:(J=t,B===0&&G(Mr));O=n.substring(O,D),n.charCodeAt(D)===125?(Q=v,D++):(Q=t,B===0&&G(Ri)),Q!==t?S=Ys(O):(D=S,S=t)}else D=S,S=t;return B--,S===t&&(V=t,B===0&&G($s)),S}function tc(){var S,V,O,Q,J;if(B++,S=D,n.charCodeAt(D)===59?(V=U,D++):(V=t,B===0&&G(Ue)),V!==t){for(O=D,Q=[],J=n.charAt(D),Vt.test(J)?D++:(J=t,B===0&&G(qe));J!==t;)Q.push(J),J=n.charAt(D),Vt.test(J)?D++:(J=t,B===0&&G(qe));O=n.substring(O,D),S=xr(O)}else D=S,S=t;return B--,S===t&&(V=t,B===0&&G(Bs)),S}function Ui(){var S,V,O,Q;return B++,S=D,$e(),n.charCodeAt(D)===40?(V=F,D++):(V=t,B===0&&G(js)),V!==t?(O=Li(),O!==t?($e(),n.charCodeAt(D)===41?(Q=$,D++):(Q=t,B===0&&G(zs)),Q!==t?S=Js(O):(D=S,S=t)):(D=S,S=t)):(D=S,S=t),B--,S===t&&B===0&&G(Lr),S}function no(){var S,V,O;return B++,S=D,n.substr(D,3)===K?(V=K,D+=3):(V=t,B===0&&G(Zn)),V===t&&(n.substr(D,3)===se?(V=se,D+=3):(V=t,B===0&&G(Ks)),V===t&&(n.substr(D,7)===H?(V=H,D+=7):(V=t,B===0&&G(Hs)),V===t&&(n.charCodeAt(D)===42?(V=T,D++):(V=t,B===0&&G(Ci))))),V!==t?($e(),O=Lt(),O===t&&(O=null),S=tr(V,O)):(D=S,S=t),B--,S===t&&(V=t,B===0&&G(Xa)),S}function $e(){var S,V;for(B++,S=[],V=n.charAt(D),_e.test(V)?D++:(V=t,B===0&&G(Ws));V!==t;)S.push(V),V=n.charAt(D),_e.test(V)?D++:(V=t,B===0&&G(Ws));return B--,V=t,B===0&&G(Za),S}if(nr=s(),e.peg$library)return{peg$result:nr,peg$currPos:D,peg$FAILED:t,peg$maxFailExpected:zt,peg$maxFailPos:ut};if(nr!==t&&D===n.length)return nr;throw nr!==t&&D<n.length&&G(ec()),Fr(zt,ut<n.length?n.charAt(ut):null,ut<n.length?Di(ut,ut+1):Di(ut,ut))}/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */const Po=0xffffffffffffffffn;function cc(n,e){return(n<<e|n>>64n-e)&0xffffffffffffffffn}function ih(n,e){return n*e&Po}function Bg(n){return function(){let e=BigInt(n&Po),t=BigInt(n>>64n&Po);const r=ih(cc(ih(e,5n),7n),9n);return t^=e,e=(cc(e,24n)^t^t<<16n)&Po,t=cc(t,37n),n=t<<64n|e,r}}const pa=Bg(0xa187eb39cdcaed8f31c4b365b102e01en),jg=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>pa()))),zg=Array.from({length:8},()=>pa()),Kg=Array.from({length:16},()=>pa()),lc=pa(),rt="w",wt="b",De="p",xc="n",ko="b",Gi="r",bn="q",xe="k",uc="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class mo{constructor(e,t){Ie(this,"color");Ie(this,"from");Ie(this,"to");Ie(this,"piece");Ie(this,"captured");Ie(this,"promotion");Ie(this,"flags");Ie(this,"san");Ie(this,"lan");Ie(this,"before");Ie(this,"after");const{color:r,piece:i,from:s,to:a,flags:c,captured:l,promotion:h}=t,f=Be(s),g=Be(a);this.color=r,this.piece=i,this.from=f,this.to=g,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+g,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const m in ne)ne[m]&c&&(this.flags+=ar[m]);l&&(this.captured=l),h&&(this.promotion=h,this.lan+=h)}isCapture(){return this.flags.indexOf(ar.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(ar.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(ar.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(ar.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(ar.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(ar.BIG_PAWN)>-1}}const Ge=-1,ar={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},ne={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Fc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Hg={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Wg={...Fc,...Hg},te={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},hc={b:[16,32,17,15],w:[-16,-32,-17,-15]},sh={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Gg=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Qg=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Yg={p:1,n:2,b:4,r:8,q:16,k:32},Jg="pnbrqkPNBRQK",oh=[xc,ko,Gi,bn],Xg=7,Zg=6,e_=1,t_=0,go={[xe]:ne.KSIDE_CASTLE,[bn]:ne.QSIDE_CASTLE},In={w:[{square:te.a1,flag:ne.QSIDE_CASTLE},{square:te.h1,flag:ne.KSIDE_CASTLE}],b:[{square:te.a8,flag:ne.QSIDE_CASTLE},{square:te.h8,flag:ne.KSIDE_CASTLE}]},n_={b:e_,w:Zg},dc="--";function fr(n){return n>>4}function ls(n){return n&15}function uf(n){return"0123456789".indexOf(n)!==-1}function Be(n){const e=ls(n),t=fr(n);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Wi(n){return n===rt?wt:rt}function r_(n){const e=n.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const r=parseInt(e[4],10);if(isNaN(r)||r<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<i.length;a++){let c=0,l=!1;for(let h=0;h<i[a].length;h++)if(uf(i[a][h])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};c+=parseInt(i[a][h],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[a][h]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};c+=1,l=!1}if(c!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:a,regex:c}of s){if(!c.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(c)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(i[0]+i[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function i_(n,e){const t=n.from,r=n.to,i=n.piece;let s=0,a=0,c=0;for(let l=0,h=e.length;l<h;l++){const f=e[l].from,g=e[l].to,m=e[l].piece;i===m&&t!==f&&r===g&&(s++,fr(t)===fr(f)&&a++,ls(t)===ls(f)&&c++)}return s>0?a>0&&c>0?Be(t):c>0?Be(t).charAt(1):Be(t).charAt(0):""}function Tn(n,e,t,r,i,s=void 0,a=ne.NORMAL){const c=fr(r);if(i===De&&(c===Xg||c===t_))for(let l=0;l<oh.length;l++){const h=oh[l];n.push({color:e,from:t,to:r,piece:i,captured:s,promotion:h,flags:a|ne.PROMOTION})}else n.push({color:e,from:t,to:r,piece:i,captured:s,flags:a})}function ah(n){let e=n.charAt(0);return e>="a"&&e<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:De:(e=e.toLowerCase(),e==="o"?xe:e)}function fc(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class hn{constructor(e=uc,{skipValidation:t=!1}={}){Ie(this,"_board",new Array(128));Ie(this,"_turn",rt);Ie(this,"_header",{});Ie(this,"_kings",{w:Ge,b:Ge});Ie(this,"_epSquare",-1);Ie(this,"_halfMoves",0);Ie(this,"_moveNumber",0);Ie(this,"_history",[]);Ie(this,"_comments",{});Ie(this,"_castling",{w:0,b:0});Ie(this,"_hash",0n);Ie(this,"_positionCount",new Map);this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Ge,b:Ge},this._turn=rt,this._castling={w:0,b:0},this._epSquare=Ge,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Wg},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:r=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){const c=["-","-","0","1"];e=i.concat(c.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){const{ok:c,error:l}=r_(e);if(!c)throw new Error(l)}const s=i[0];let a=0;this.clear({preserveHeaders:r});for(let c=0;c<s.length;c++){const l=s.charAt(c);if(l==="/")a+=8;else if(uf(l))a+=parseInt(l,10);else{const h=l<"a"?rt:wt;this._put({type:l.toLowerCase(),color:h},Be(a)),a++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=ne.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=ne.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=ne.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=ne.QSIDE_CASTLE),this._epSquare=i[3]==="-"?Ge:te[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){var a,c;let t=0,r="";for(let l=te.a8;l<=te.h1;l++){if(this._board[l]){t>0&&(r+=t,t=0);const{color:h,type:f}=this._board[l];r+=h===rt?f.toUpperCase():f.toLowerCase()}else t++;l+1&136&&(t>0&&(r+=t),l!==te.h1&&(r+="/"),t=0,l+=8)}let i="";this._castling[rt]&ne.KSIDE_CASTLE&&(i+="K"),this._castling[rt]&ne.QSIDE_CASTLE&&(i+="Q"),this._castling[wt]&ne.KSIDE_CASTLE&&(i+="k"),this._castling[wt]&ne.QSIDE_CASTLE&&(i+="q"),i=i||"-";let s="-";if(this._epSquare!==Ge)if(e)s=Be(this._epSquare);else{const l=this._epSquare+(this._turn===rt?16:-16),h=[l+1,l-1];for(const f of h){if(f&136)continue;const g=this._turn;if(((a=this._board[f])==null?void 0:a.color)===g&&((c=this._board[f])==null?void 0:c.type)===De){this._makeMove({color:g,from:f,to:this._epSquare,piece:De,captured:De,flags:ne.EP_CAPTURE});const m=!this._isKingAttacked(g);if(this._undoMove(),m){s=Be(this._epSquare);break}}}}return[r,this._turn,i,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:r}=this._board[e],i={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[r];return jg[i][s][e]}_epKey(){return this._epSquare===Ge?0n:zg[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return Kg[e]}_computeHash(){let e=0n;for(let t=te.a8;t<=te.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=lc),e}_updateSetup(e){this._history.length>0||(e!==uc?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(uc)}get(e){return this._board[te[e]]}findPiece(e){var r;const t=[];for(let i=te.a8;i<=te.h1;i++){if(i&136){i+=7;continue}!this._board[i]||((r=this._board[i])==null?void 0:r.color)!==e.color||this._board[i].color===e.color&&this._board[i].type===e.type&&t.push(Be(i))}return t}put({type:e,color:t},r){return this._put({type:e,color:t},r)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},r){if(Jg.indexOf(e.toLowerCase())===-1||!(r in te))return!1;const i=te[r];if(e==xe&&!(this._kings[t]==Ge||this._kings[t]==i))return!1;const s=this._board[i];return s&&s.type===xe&&(this._kings[s.color]=Ge),this._set(i,{type:e,color:t}),e===xe&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(te[e]),t&&t.type===xe&&(this._kings[t.color]=Ge),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){var r,i,s,a,c,l,h,f,g,m,P,N;this._hash^=this._castlingKey();const e=((r=this._board[te.e1])==null?void 0:r.type)===xe&&((i=this._board[te.e1])==null?void 0:i.color)===rt,t=((s=this._board[te.e8])==null?void 0:s.type)===xe&&((a=this._board[te.e8])==null?void 0:a.color)===wt;(!e||((c=this._board[te.a1])==null?void 0:c.type)!==Gi||((l=this._board[te.a1])==null?void 0:l.color)!==rt)&&(this._castling.w&=-65),(!e||((h=this._board[te.h1])==null?void 0:h.type)!==Gi||((f=this._board[te.h1])==null?void 0:f.color)!==rt)&&(this._castling.w&=-33),(!t||((g=this._board[te.a8])==null?void 0:g.type)!==Gi||((m=this._board[te.a8])==null?void 0:m.color)!==wt)&&(this._castling.b&=-65),(!t||((P=this._board[te.h8])==null?void 0:P.type)!==Gi||((N=this._board[te.h8])==null?void 0:N.color)!==wt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){var s,a;if(this._epSquare===Ge)return;const e=this._epSquare+(this._turn===rt?-16:16),t=this._epSquare+(this._turn===rt?16:-16),r=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||((s=this._board[t])==null?void 0:s.color)!==Wi(this._turn)||((a=this._board[t])==null?void 0:a.type)!==De){this._hash^=this._epKey(),this._epSquare=Ge;return}const i=c=>{var l,h;return!(c&136)&&((l=this._board[c])==null?void 0:l.color)===this._turn&&((h=this._board[c])==null?void 0:h.type)===De};r.some(i)||(this._hash^=this._epKey(),this._epSquare=Ge)}_attacked(e,t,r){const i=[];for(let s=te.a8;s<=te.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;const a=this._board[s],c=s-t;if(c===0)continue;const l=c+119;if(Gg[l]&Yg[a.type]){if(a.type===De){if(c>0&&a.color===rt||c<=0&&a.color===wt)if(r)i.push(Be(s));else return!0;continue}if(a.type==="n"||a.type==="k")if(r){i.push(Be(s));continue}else return!0;const h=Qg[l];let f=s+h,g=!1;for(;f!==t;){if(this._board[f]!=null){g=!0;break}f+=h}if(!g)if(r){i.push(Be(s));continue}else return!0}}return r?i:!1}attackers(e,t){return t?this._attacked(t,te[e],!0):this._attacked(this._turn,te[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(Wi(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,te[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let r=0,i=0;for(let s=te.a8;s<=te.h1;s++){if(i=(i+1)%2,s&136){s+=7;continue}const a=this._board[s];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===ko&&t.push(i),r++)}if(r===2)return!0;if(r===3&&(e[ko]===1||e[xc]===1))return!0;if(r===e[ko]+2){let s=0;const a=t.length;for(let c=0;c<a;c++)s+=t[c];if(s===0||s===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:r=void 0}={}){const i=this._moves({square:t,piece:r});return e?i.map(s=>new mo(this,s)):i.map(s=>this._moveToSan(s,i))}_moves({legal:e=!0,piece:t=void 0,square:r=void 0}={}){var P;const i=r?r.toLowerCase():void 0,s=t==null?void 0:t.toLowerCase(),a=[],c=this._turn,l=Wi(c);let h=te.a8,f=te.h1,g=!1;if(i)if(i in te)h=f=te[i],g=!0;else return[];for(let N=h;N<=f;N++){if(N&136){N+=7;continue}if(!this._board[N]||this._board[N].color===l)continue;const{type:C}=this._board[N];let v;if(C===De){if(s&&s!==C)continue;v=N+hc[c][0],this._board[v]||(Tn(a,c,N,v,De),v=N+hc[c][1],n_[c]===fr(N)&&!this._board[v]&&Tn(a,c,N,v,De,void 0,ne.BIG_PAWN));for(let U=2;U<4;U++)v=N+hc[c][U],!(v&136)&&(((P=this._board[v])==null?void 0:P.color)===l?Tn(a,c,N,v,De,this._board[v].type,ne.CAPTURE):v===this._epSquare&&Tn(a,c,N,v,De,De,ne.EP_CAPTURE))}else{if(s&&s!==C)continue;for(let U=0,F=sh[C].length;U<F;U++){const $=sh[C][U];for(v=N;v+=$,!(v&136);){if(!this._board[v])Tn(a,c,N,v,C);else{if(this._board[v].color===c)break;Tn(a,c,N,v,C,this._board[v].type,ne.CAPTURE);break}if(C===xc||C===xe)break}}}}if((s===void 0||s===xe)&&(!g||f===this._kings[c])){if(this._castling[c]&ne.KSIDE_CASTLE){const N=this._kings[c],C=N+2;!this._board[N+1]&&!this._board[C]&&!this._attacked(l,this._kings[c])&&!this._attacked(l,N+1)&&!this._attacked(l,C)&&Tn(a,c,this._kings[c],C,xe,void 0,ne.KSIDE_CASTLE)}if(this._castling[c]&ne.QSIDE_CASTLE){const N=this._kings[c],C=N-2;!this._board[N-1]&&!this._board[N-2]&&!this._board[N-3]&&!this._attacked(l,this._kings[c])&&!this._attacked(l,N-1)&&!this._attacked(l,C)&&Tn(a,c,this._kings[c],C,xe,void 0,ne.QSIDE_CASTLE)}}if(!e||this._kings[c]===-1)return a;const m=[];for(let N=0,C=a.length;N<C;N++)this._makeMove(a[N]),this._isKingAttacked(c)||m.push(a[N]),this._undoMove();return m}move(e,{strict:t=!1}={}){let r=null;if(typeof e=="string")r=this._moveFromSan(e,t);else if(e===null)r=this._moveFromSan(dc,t);else if(typeof e=="object"){const s=this._moves();for(let a=0,c=s.length;a<c;a++)if(e.from===Be(s[a].from)&&e.to===Be(s[a].to)&&(!("promotion"in s[a])||e.promotion===s[a].promotion)){r=s[a];break}}if(!r)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&r.flags&ne.NULL_MOVE)throw new Error("Null move not allowed when in check");const i=new mo(this,r);return this._makeMove(r),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){var i,s,a,c;const t=this._turn,r=Wi(t);if(this._push(e),e.flags&ne.NULL_MOVE){t===wt&&this._moveNumber++,this._halfMoves++,this._turn=r,this._epSquare=Ge;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&ne.EP_CAPTURE&&(this._turn===wt?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===xe){if(this._kings[t]=e.to,e.flags&ne.KSIDE_CASTLE){const l=e.to-1,h=e.to+1;this._movePiece(h,l)}else if(e.flags&ne.QSIDE_CASTLE){const l=e.to+1,h=e.to-2;this._movePiece(h,l)}this._castling[t]=0}if(this._castling[t]){for(let l=0,h=In[t].length;l<h;l++)if(e.from===In[t][l].square&&this._castling[t]&In[t][l].flag){this._castling[t]^=In[t][l].flag;break}}if(this._castling[r]){for(let l=0,h=In[r].length;l<h;l++)if(e.to===In[r][l].square&&this._castling[r]&In[r][l].flag){this._castling[r]^=In[r][l].flag;break}}if(this._hash^=this._castlingKey(),e.flags&ne.BIG_PAWN){let l;t===wt?l=e.to-16:l=e.to+16,!(e.to-1&136)&&((i=this._board[e.to-1])==null?void 0:i.type)===De&&((s=this._board[e.to-1])==null?void 0:s.color)===r||!(e.to+1&136)&&((a=this._board[e.to+1])==null?void 0:a.type)===De&&((c=this._board[e.to+1])==null?void 0:c.color)===r?(this._epSquare=l,this._hash^=this._epKey()):this._epSquare=Ge}else this._epSquare=Ge;e.piece===De?this._halfMoves=0:e.flags&(ne.CAPTURE|ne.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===wt&&this._moveNumber++,this._turn=r,this._hash^=lc}undo(){const e=this._hash,t=this._undoMove();if(t){const r=new mo(this,t);return this._decPositionCount(e),r}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=lc;const r=this._turn,i=Wi(r);if(t.flags&ne.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:r})),t.captured)if(t.flags&ne.EP_CAPTURE){let s;r===wt?s=t.to-16:s=t.to+16,this._set(s,{type:De,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(ne.KSIDE_CASTLE|ne.QSIDE_CASTLE)){let s,a;t.flags&ne.KSIDE_CASTLE?(s=t.to+1,a=t.to-1):(s=t.to-2,a=t.to+1),this._movePiece(a,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const r=[];let i=!1;for(const m in this._header)this._header[m]&&r.push(`[${m} "${this._header[m]}"]`+e),i=!0;i&&this._history.length&&r.push(e);const s=m=>{const P=this._comments[this.fen()];if(typeof P<"u"){const N=m.length>0?" ":"";m=`${m}${N}{${P}}`}return m},a=[];for(;this._history.length>0;)a.push(this._undoMove());const c=[];let l="";for(a.length===0&&c.push(s(""));a.length>0;){l=s(l);const m=a.pop();if(!m)break;if(!this._history.length&&m.color==="b"){const P=`${this._moveNumber}. ...`;l=l?`${l} ${P}`:P}else m.color==="w"&&(l.length&&c.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(m,this._moves({legal:!0})),this._makeMove(m)}if(l.length&&c.push(s(l)),c.push(this._header.Result||"*"),t===0)return r.join("")+c.join(" ");const h=function(){return r.length>0&&r[r.length-1]===" "?(r.pop(),!0):!1},f=function(m,P){for(const N of P.split(" "))if(N){if(m+N.length>t){for(;h();)m--;r.push(e),m=0}r.push(N),m+=N.length,r.push(" "),m++}return h()&&m--,m};let g=0;for(let m=0;m<c.length;m++){if(g+c[m].length>t&&c[m].includes("{")){g=f(g,c[m]);continue}g+c[m].length>t&&m!==0?(r[r.length-1]===" "&&r.pop(),r.push(e),g=0):m!==0&&(r.push(" "),g++),r.push(c[m]),g+=c[m].length}return r.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Fc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Fc[e]||null,!0):!1}getHeaders(){const e={};for(const[t,r]of Object.entries(this._header))r!==null&&(e[t]=r);return e}loadPgn(e,{strict:t=!1,newlineChar:r=`\r?
`}={}){r!==`\r?
`&&(e=e.replace(new RegExp(r,"g"),`
`));const i=$g(e);this.reset();const s=i.headers;let a="";for(const h in s)h.toLowerCase()==="fen"&&(a=s[h]),this.header(h,s[h]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let c=i.root;for(;c;){if(c.move){const h=this._moveFromSan(c.move,t);if(h==null)throw new Error(`Invalid move in PGN: ${c.move}`);this._makeMove(h),this._incPositionCount()}c.comment!==void 0&&(this._comments[this.fen()]=c.comment),c=c.variations[0]}const l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let r="";if(e.flags&ne.KSIDE_CASTLE)r="O-O";else if(e.flags&ne.QSIDE_CASTLE)r="O-O-O";else{if(e.flags&ne.NULL_MOVE)return dc;if(e.piece!==De){const i=i_(e,t);r+=e.piece.toUpperCase()+i}e.flags&(ne.CAPTURE|ne.EP_CAPTURE)&&(e.piece===De&&(r+=Be(e.from)[0]),r+="x"),r+=Be(e.to),e.promotion&&(r+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?r+="#":r+="+"),this._undoMove(),r}_moveFromSan(e,t=!1){let r=fc(e);if(t||(r==="0-0"?r="O-O":r==="0-0-0"&&(r="O-O-O")),r==dc)return{color:this._turn,from:0,to:0,piece:"k",flags:ne.NULL_MOVE};let i=ah(r),s=this._moves({legal:!0,piece:i});for(let m=0,P=s.length;m<P;m++)if(r===fc(this._moveToSan(s[m],s)))return s[m];if(t)return null;let a,c,l,h,f,g=!1;if(c=r.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),c?(a=c[1],l=c[2],h=c[3],f=c[4],l.length==1&&(g=!0)):(c=r.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),c&&(a=c[1],l=c[2],h=c[3],f=c[4],l.length==1&&(g=!0))),i=ah(r),s=this._moves({legal:!0,piece:a||i}),!h)return null;for(let m=0,P=s.length;m<P;m++)if(l){if((!a||a.toLowerCase()==s[m].piece)&&te[l]==s[m].from&&te[h]==s[m].to&&(!f||f.toLowerCase()==s[m].promotion))return s[m];if(g){const N=Be(s[m].from);if((!a||a.toLowerCase()==s[m].piece)&&te[h]==s[m].to&&(l==N[0]||l==N[1])&&(!f||f.toLowerCase()==s[m].promotion))return s[m]}}else if(r===fc(this._moveToSan(s[m],s)).replace("x",""))return s[m];return null}ascii(){let e=`   +------------------------+
`;for(let t=te.a8;t<=te.h1;t++){if(ls(t)===0&&(e+=" "+"87654321"[fr(t)]+" |"),this._board[t]){const r=this._board[t].type,s=this._board[t].color===rt?r.toUpperCase():r.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let r=0;const i=this._turn;for(let s=0,a=t.length;s<a;s++)this._makeMove(t[s]),this._isKingAttacked(i)||(e-1>0?r+=this.perft(e-1):r++),this._undoMove();return r}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let r=te.a8;r<=te.h1;r++)this._board[r]==null?t.push(null):t.push({square:Be(r),type:this._board[r].type,color:this._board[r].color}),r+1&136&&(e.push(t),t=[],r+=8);return e}squareColor(e){if(e in te){const t=te[e];return(fr(t)+ls(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],r=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const i=t.pop();if(!i)break;e?r.push(new mo(this,i)):r.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return r}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},r=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(r(this.fen());;){const i=e.pop();if(!i)break;this._makeMove(i),r(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const i of[xe,bn])t[i]!==void 0&&(t[i]?this._castling[e]|=go[i]:this._castling[e]&=~go[i]);this._updateCastlingRights();const r=this.getCastlingRights(e);return(t[xe]===void 0||t[xe]===r[xe])&&(t[bn]===void 0||t[bn]===r[bn])}getCastlingRights(e){return{[xe]:(this._castling[e]&go[xe])!==0,[bn]:(this._castling[e]&go[bn])!==0}}moveNumber(){return this._moveNumber}}const s_=()=>{};var ch={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hf=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},o_=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},df={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,h=l?n[i+2]:0,f=s>>2,g=(s&3)<<4|c>>4;let m=(c&15)<<2|h>>6,P=h&63;l||(P=64,a||(m=64)),r.push(t[f],t[g],t[m],t[P])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(hf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):o_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;const h=i<n.length?t[n.charAt(i)]:64;++i;const g=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||g==null)throw new a_;const m=s<<2|c>>4;if(r.push(m),h!==64){const P=c<<4&240|h>>2;if(r.push(P),g!==64){const N=h<<6&192|g;r.push(N)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class a_ extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const c_=function(n){const e=hf(n);return df.encodeByteArray(e,!0)},Bo=function(n){return c_(n).replace(/\./g,"")},ff=function(n){try{return df.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function l_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u_=()=>l_().__FIREBASE_DEFAULTS__,h_=()=>{if(typeof process>"u"||typeof ch>"u")return;const n=ch.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},d_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&ff(n[1]);return e&&JSON.parse(e)},ma=()=>{try{return s_()||u_()||h_()||d_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},pf=n=>{var e,t;return(t=(e=ma())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},f_=n=>{const e=pf(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},mf=()=>{var n;return(n=ma())===null||n===void 0?void 0:n.config},gf=n=>{var e;return(e=ma())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p_{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function di(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function _f(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function m_(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Bo(JSON.stringify(t)),Bo(JSON.stringify(a)),""].join(".")}const ns={};function g_(){const n={prod:[],emulator:[]};for(const e of Object.keys(ns))ns[e]?n.emulator.push(e):n.prod.push(e);return n}function __(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let lh=!1;function yf(n,e){if(typeof window>"u"||typeof document>"u"||!di(window.location.host)||ns[n]===e||ns[n]||lh)return;ns[n]=e;function t(m){return`__firebase__banner__${m}`}const r="__firebase__banner",s=g_().prod.length>0;function a(){const m=document.getElementById(r);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,P){m.setAttribute("width","24"),m.setAttribute("id",P),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function h(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{lh=!0,a()},m}function f(m,P){m.setAttribute("id",P),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function g(){const m=__(r),P=t("text"),N=document.getElementById(P)||document.createElement("span"),C=t("learnmore"),v=document.getElementById(C)||document.createElement("a"),U=t("preprendIcon"),F=document.getElementById(U)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const $=m.element;c($),f(v,C);const K=h();l(F,U),$.append(F,N,v,K),document.body.appendChild($)}s?(N.innerText="Preview backend disconnected.",F.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(F.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",P)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ot(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function y_(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ot())}function v_(){var n;const e=(n=ma())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function w_(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function fl(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function E_(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function I_(){const n=ot();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function T_(){return!v_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function pl(){try{return typeof indexedDB=="object"}catch{return!1}}function ml(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}function vf(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A_="FirebaseError";class jt extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=A_,Object.setPrototypeOf(this,jt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Rr.prototype.create)}}class Rr{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?b_(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new jt(i,c,r)}}function b_(n,e){return n.replace(S_,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const S_=/\{\$([^}]+)}/g;function R_(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function xn(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(uh(s)&&uh(a)){if(!xn(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function uh(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function As(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Qi(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Yi(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function C_(n,e){const t=new P_(n,e);return t.subscribe.bind(t)}class P_{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");k_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=pc),i.error===void 0&&(i.error=pc),i.complete===void 0&&(i.complete=pc);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function k_(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function pc(){}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N_=1e3,D_=2,V_=14400*1e3,O_=.5;function hh(n,e=N_,t=D_){const r=e*Math.pow(t,n),i=Math.round(O_*r*(Math.random()-.5)*2);return Math.min(V_,r+i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function we(n){return n&&n._delegate?n._delegate:n}class $t{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M_{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new p_;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(x_(e))try{this.getOrInitializeService({instanceIdentifier:cr})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=cr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=cr){return this.instances.has(e)}getOptions(e=cr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:L_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=cr){return this.component?this.component.multipleInstances?e:cr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function L_(n){return n===cr?void 0:n}function x_(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F_{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new M_(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ce;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ce||(ce={}));const U_={debug:ce.DEBUG,verbose:ce.VERBOSE,info:ce.INFO,warn:ce.WARN,error:ce.ERROR,silent:ce.SILENT},q_=ce.INFO,$_={[ce.DEBUG]:"log",[ce.VERBOSE]:"log",[ce.INFO]:"info",[ce.WARN]:"warn",[ce.ERROR]:"error"},B_=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=$_[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ga{constructor(e){this.name=e,this._logLevel=q_,this._logHandler=B_,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ce))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?U_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ce.DEBUG,...e),this._logHandler(this,ce.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ce.VERBOSE,...e),this._logHandler(this,ce.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ce.INFO,...e),this._logHandler(this,ce.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ce.WARN,...e),this._logHandler(this,ce.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ce.ERROR,...e),this._logHandler(this,ce.ERROR,...e)}}const j_=(n,e)=>e.some(t=>n instanceof t);let dh,fh;function z_(){return dh||(dh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function K_(){return fh||(fh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const wf=new WeakMap,Uc=new WeakMap,Ef=new WeakMap,mc=new WeakMap,gl=new WeakMap;function H_(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Dn(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&wf.set(t,n)}).catch(()=>{}),gl.set(e,n),e}function W_(n){if(Uc.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Uc.set(n,e)}let qc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Uc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Ef.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Dn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function G_(n){qc=n(qc)}function Q_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(gc(this),e,...t);return Ef.set(r,e.sort?e.sort():[e]),Dn(r)}:K_().includes(n)?function(...e){return n.apply(gc(this),e),Dn(wf.get(this))}:function(...e){return Dn(n.apply(gc(this),e))}}function Y_(n){return typeof n=="function"?Q_(n):(n instanceof IDBTransaction&&W_(n),j_(n,z_())?new Proxy(n,qc):n)}function Dn(n){if(n instanceof IDBRequest)return H_(n);if(mc.has(n))return mc.get(n);const e=Y_(n);return e!==n&&(mc.set(n,e),gl.set(e,n)),e}const gc=n=>gl.get(n);function If(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),c=Dn(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Dn(a.result),l.oldVersion,l.newVersion,Dn(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}const J_=["get","getKey","getAll","getAllKeys","count"],X_=["put","add","delete","clear"],_c=new Map;function ph(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(_c.get(e))return _c.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=X_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||J_.includes(t)))return;const s=async function(a,...c){const l=this.transaction(a,i?"readwrite":"readonly");let h=l.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&l.done]))[0]};return _c.set(e,s),s}G_(n=>({...n,get:(e,t,r)=>ph(e,t)||n.get(e,t,r),has:(e,t)=>!!ph(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z_{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(ey(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function ey(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const $c="@firebase/app",mh="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dn=new ga("@firebase/app"),ty="@firebase/app-compat",ny="@firebase/analytics-compat",ry="@firebase/analytics",iy="@firebase/app-check-compat",sy="@firebase/app-check",oy="@firebase/auth",ay="@firebase/auth-compat",cy="@firebase/database",ly="@firebase/data-connect",uy="@firebase/database-compat",hy="@firebase/functions",dy="@firebase/functions-compat",fy="@firebase/installations",py="@firebase/installations-compat",my="@firebase/messaging",gy="@firebase/messaging-compat",_y="@firebase/performance",yy="@firebase/performance-compat",vy="@firebase/remote-config",wy="@firebase/remote-config-compat",Ey="@firebase/storage",Iy="@firebase/storage-compat",Ty="@firebase/firestore",Ay="@firebase/ai",by="@firebase/firestore-compat",Sy="firebase",Ry="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bc="[DEFAULT]",Cy={[$c]:"fire-core",[ty]:"fire-core-compat",[ry]:"fire-analytics",[ny]:"fire-analytics-compat",[sy]:"fire-app-check",[iy]:"fire-app-check-compat",[oy]:"fire-auth",[ay]:"fire-auth-compat",[cy]:"fire-rtdb",[ly]:"fire-data-connect",[uy]:"fire-rtdb-compat",[hy]:"fire-fn",[dy]:"fire-fn-compat",[fy]:"fire-iid",[py]:"fire-iid-compat",[my]:"fire-fcm",[gy]:"fire-fcm-compat",[_y]:"fire-perf",[yy]:"fire-perf-compat",[vy]:"fire-rc",[wy]:"fire-rc-compat",[Ey]:"fire-gcs",[Iy]:"fire-gcs-compat",[Ty]:"fire-fst",[by]:"fire-fst-compat",[Ay]:"fire-vertex","fire-js":"fire-js",[Sy]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jo=new Map,Py=new Map,jc=new Map;function gh(n,e){try{n.container.addComponent(e)}catch(t){dn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function tn(n){const e=n.name;if(jc.has(e))return dn.debug(`There were multiple attempts to register component ${e}.`),!1;jc.set(e,n);for(const t of jo.values())gh(t,n);for(const t of Py.values())gh(t,n);return!0}function Cr(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function pt(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ky={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vn=new Rr("app","Firebase",ky);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ny{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new $t("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fi=Ry;function Tf(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Bc,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw Vn.create("bad-app-name",{appName:String(i)});if(t||(t=mf()),!t)throw Vn.create("no-options");const s=jo.get(i);if(s){if(xn(t,s.options)&&xn(r,s.config))return s;throw Vn.create("duplicate-app",{appName:i})}const a=new F_(i);for(const l of jc.values())a.addComponent(l);const c=new Ny(t,r,a);return jo.set(i,c),c}function _l(n=Bc){const e=jo.get(n);if(!e&&n===Bc&&mf())return Tf();if(!e)throw Vn.create("no-app",{appName:n});return e}function kt(n,e,t){var r;let i=(r=Cy[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),dn.warn(c.join(" "));return}tn(new $t(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dy="firebase-heartbeat-database",Vy=1,us="firebase-heartbeat-store";let yc=null;function Af(){return yc||(yc=If(Dy,Vy,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(us)}catch(t){console.warn(t)}}}}).catch(n=>{throw Vn.create("idb-open",{originalErrorMessage:n.message})})),yc}async function Oy(n){try{const t=(await Af()).transaction(us),r=await t.objectStore(us).get(bf(n));return await t.done,r}catch(e){if(e instanceof jt)dn.warn(e.message);else{const t=Vn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});dn.warn(t.message)}}}async function _h(n,e){try{const r=(await Af()).transaction(us,"readwrite");await r.objectStore(us).put(e,bf(n)),await r.done}catch(t){if(t instanceof jt)dn.warn(t.message);else{const r=Vn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});dn.warn(r.message)}}}function bf(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const My=1024,Ly=30;class xy{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Uy(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=yh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>Ly){const a=qy(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){dn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=yh(),{heartbeatsToSend:r,unsentEntries:i}=Fy(this._heartbeatsCache.heartbeats),s=Bo(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return dn.warn(t),""}}}function yh(){return new Date().toISOString().substring(0,10)}function Fy(n,e=My){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),vh(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),vh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class Uy{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return pl()?ml().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Oy(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return _h(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return _h(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function vh(n){return Bo(JSON.stringify({version:2,heartbeats:n})).length}function qy(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $y(n){tn(new $t("platform-logger",e=>new Z_(e),"PRIVATE")),tn(new $t("heartbeat",e=>new xy(e),"PRIVATE")),kt($c,mh,n),kt($c,mh,"esm2017"),kt("fire-js","")}$y("");var By="firebase",jy="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */kt(By,jy,"app");function yl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function Sf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const zy=Sf,Rf=new Rr("auth","Firebase",Sf());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zo=new ga("@firebase/auth");function Ky(n,...e){zo.logLevel<=ce.WARN&&zo.warn(`Auth (${fi}): ${n}`,...e)}function No(n,...e){zo.logLevel<=ce.ERROR&&zo.error(`Auth (${fi}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nt(n,...e){throw wl(n,...e)}function qt(n,...e){return wl(n,...e)}function vl(n,e,t){const r=Object.assign(Object.assign({},zy()),{[e]:t});return new Rr("auth","Firebase",r).create(e,{appName:n.name})}function Qt(n){return vl(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Cf(n,e,t){const r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&Nt(n,"argument-error"),vl(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function wl(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Rf.create(n,...e)}function ee(n,e,...t){if(!n)throw wl(e,...t)}function cn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw No(e),new Error(e)}function fn(n,e){n||cn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Hy(){return wh()==="http:"||wh()==="https:"}function wh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wy(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Hy()||fl()||"connection"in navigator)?navigator.onLine:!0}function Gy(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{constructor(e,t){this.shortDelay=e,this.longDelay=t,fn(t>e,"Short delay should be less than long delay!"),this.isMobile=y_()||E_()}get(){return Wy()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function El(n,e){fn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pf{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;cn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;cn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;cn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qy={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yy=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Jy=new bs(3e4,6e4);function Kn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Hn(n,e,t,r,i={}){return kf(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});const c=As(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:l},s);return w_()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&di(n.emulatorConfig.host)&&(h.credentials="include"),Pf.fetch()(await Nf(n,n.config.apiHost,t,c),h)})}async function kf(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},Qy),e);try{const i=new Zy(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw _o(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const c=s.ok?a.errorMessage:a.error.message,[l,h]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw _o(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw _o(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw _o(n,"user-disabled",a);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw vl(n,f,h);Nt(n,f)}}catch(i){if(i instanceof jt)throw i;Nt(n,"network-request-failed",{message:String(i)})}}async function Ss(n,e,t,r,i={}){const s=await Hn(n,e,t,r,i);return"mfaPendingCredential"in s&&Nt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Nf(n,e,t,r){const i=`${e}${t}?${r}`,s=n,a=s.config.emulator?El(n.config,i):`${n.config.apiScheme}://${i}`;return Yy.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Xy(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Zy{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(qt(this.auth,"network-request-failed")),Jy.get())})}}function _o(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const i=qt(n,e,r);return i.customData._tokenResponse=t,i}function Eh(n){return n!==void 0&&n.enterprise!==void 0}class ev{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Xy(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function tv(n,e){return Hn(n,"GET","/v2/recaptchaConfig",Kn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nv(n,e){return Hn(n,"POST","/v1/accounts:delete",e)}async function Ko(n,e){return Hn(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rs(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function rv(n,e=!1){const t=we(n),r=await t.getIdToken(e),i=Il(r);ee(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:rs(vc(i.auth_time)),issuedAtTime:rs(vc(i.iat)),expirationTime:rs(vc(i.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function vc(n){return Number(n)*1e3}function Il(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return No("JWT malformed, contained fewer than 3 sections"),null;try{const i=ff(t);return i?JSON.parse(i):(No("Failed to decode base64 JWT payload"),null)}catch(i){return No("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Ih(n){const e=Il(n);return ee(e,"internal-error"),ee(typeof e.exp<"u","internal-error"),ee(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hs(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof jt&&iv(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function iv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sv{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=rs(this.lastLoginAt),this.creationTime=rs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ho(n){var e;const t=n.auth,r=await n.getIdToken(),i=await hs(n,Ko(t,{idToken:r}));ee(i==null?void 0:i.users.length,t,"internal-error");const s=i.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Df(s.providerUserInfo):[],c=av(n.providerData,a),l=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(c!=null&&c.length),f=l?h:!1,g={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new Kc(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function ov(n){const e=we(n);await Ho(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function av(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Df(n){return n.map(e=>{var{providerId:t}=e,r=yl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cv(n,e){const t=await kf(n,{},async()=>{const r=As({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await Nf(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:r};return n.emulatorConfig&&di(n.emulatorConfig.host)&&(l.credentials="include"),Pf.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function lv(n,e){return Hn(n,"POST","/v2/accounts:revokeToken",Kn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ee(e.idToken,"internal-error"),ee(typeof e.idToken<"u","internal-error"),ee(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ih(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ee(e.length!==0,"internal-error");const t=Ih(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ee(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:i,expiresIn:s}=await cv(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new Yr;return r&&(ee(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ee(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ee(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Yr,this.toJSON())}_performRefresh(){return cn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function An(n,e){ee(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Ut{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=yl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new sv(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Kc(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await hs(this,this.stsTokenManager.getToken(this.auth,e));return ee(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return rv(this,e)}reload(){return ov(this)}_assign(e){this!==e&&(ee(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ut(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){ee(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Ho(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(pt(this.auth.app))return Promise.reject(Qt(this.auth));const e=await this.getIdToken();return await hs(this,nv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,c,l,h,f;const g=(r=t.displayName)!==null&&r!==void 0?r:void 0,m=(i=t.email)!==null&&i!==void 0?i:void 0,P=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,N=(a=t.photoURL)!==null&&a!==void 0?a:void 0,C=(c=t.tenantId)!==null&&c!==void 0?c:void 0,v=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,U=(h=t.createdAt)!==null&&h!==void 0?h:void 0,F=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:$,emailVerified:K,isAnonymous:se,providerData:H,stsTokenManager:T}=t;ee($&&T,e,"internal-error");const _=Yr.fromJSON(this.name,T);ee(typeof $=="string",e,"internal-error"),An(g,e.name),An(m,e.name),ee(typeof K=="boolean",e,"internal-error"),ee(typeof se=="boolean",e,"internal-error"),An(P,e.name),An(N,e.name),An(C,e.name),An(v,e.name),An(U,e.name),An(F,e.name);const w=new Ut({uid:$,auth:e,email:m,emailVerified:K,displayName:g,isAnonymous:se,photoURL:N,phoneNumber:P,tenantId:C,stsTokenManager:_,createdAt:U,lastLoginAt:F});return H&&Array.isArray(H)&&(w.providerData=H.map(E=>Object.assign({},E))),v&&(w._redirectEventId=v),w}static async _fromIdTokenResponse(e,t,r=!1){const i=new Yr;i.updateFromServerResponse(t);const s=new Ut({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Ho(s),s}static async _fromGetAccountInfoResponse(e,t,r){const i=t.users[0];ee(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?Df(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new Yr;c.updateFromIdToken(r);const l=new Ut({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Kc(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(l,h),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Th=new Map;function ln(n){fn(n instanceof Function,"Expected a class definition");let e=Th.get(n);return e?(fn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Th.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vf{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Vf.type="NONE";const Ah=Vf;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Do(n,e,t){return`firebase:${n}:${e}:${t}`}class Jr{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=Do(this.userKey,i.apiKey,s),this.fullPersistenceKey=Do("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Ko(this.auth,{idToken:e}).catch(()=>{});return t?Ut._fromGetAccountInfoResponse(this.auth,t,e):null}return Ut._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new Jr(ln(Ah),e,r);const i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let s=i[0]||ln(Ah);const a=Do(r,e.config.apiKey,e.name);let c=null;for(const h of t)try{const f=await h._get(a);if(f){let g;if(typeof f=="string"){const m=await Ko(e,{idToken:f}).catch(()=>{});if(!m)break;g=await Ut._fromGetAccountInfoResponse(e,m,f)}else g=Ut._fromJSON(e,f);h!==s&&(c=g),s=h;break}}catch{}const l=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new Jr(s,e,r):(s=l[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new Jr(s,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bh(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(xf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Of(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Uf(e))return"Blackberry";if(qf(e))return"Webos";if(Mf(e))return"Safari";if((e.includes("chrome/")||Lf(e))&&!e.includes("edge/"))return"Chrome";if(Ff(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Of(n=ot()){return/firefox\//i.test(n)}function Mf(n=ot()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Lf(n=ot()){return/crios\//i.test(n)}function xf(n=ot()){return/iemobile/i.test(n)}function Ff(n=ot()){return/android/i.test(n)}function Uf(n=ot()){return/blackberry/i.test(n)}function qf(n=ot()){return/webos/i.test(n)}function Tl(n=ot()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function uv(n=ot()){var e;return Tl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function hv(){return I_()&&document.documentMode===10}function $f(n=ot()){return Tl(n)||Ff(n)||qf(n)||Uf(n)||/windows phone/i.test(n)||xf(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bf(n,e=[]){let t;switch(n){case"Browser":t=bh(ot());break;case"Worker":t=`${bh(ot())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${fi}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dv{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=s=>new Promise((a,c)=>{try{const l=e(s);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fv(n,e={}){return Hn(n,"GET","/v2/passwordPolicy",Kn(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pv=6;class mv{constructor(e){var t,r,i,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:pv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(s=l.containsUppercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gv{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Sh(this),this.idTokenSubscription=new Sh(this),this.beforeStateQueue=new dv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Rf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ln(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await Jr.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Ko(this,{idToken:e}),r=await Ut._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(pt(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&(l!=null&&l.user)&&(i=l.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return ee(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ho(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Gy()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(pt(this.app))return Promise.reject(Qt(this));const t=e?we(e):null;return t&&ee(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ee(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return pt(this.app)?Promise.reject(Qt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return pt(this.app)?Promise.reject(Qt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ln(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await fv(this),t=new mv(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Rr("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await lv(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ln(e)||this._popupRedirectResolver;ee(t,this,"argument-error"),this.redirectPersistenceManager=await Jr.create(this,[ln(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ee(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,i);return()=>{a=!0,l()}}else{const l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ee(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Bf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(pt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&Ky(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function _n(n){return we(n)}class Sh{constructor(e){this.auth=e,this.observer=null,this.addObserver=C_(t=>this.observer=t)}get next(){return ee(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _a={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function _v(n){_a=n}function jf(n){return _a.loadJS(n)}function yv(){return _a.recaptchaEnterpriseScript}function vv(){return _a.gapiScript}function wv(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class Ev{constructor(){this.enterprise=new Iv}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Iv{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const Tv="recaptcha-enterprise",zf="NO_RECAPTCHA";class Av{constructor(e){this.type=Tv,this.auth=_n(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{tv(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const h=new ev(l);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(l=>{c(l)})})}function i(s,a,c){const l=window.grecaptcha;Eh(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(zf)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ev().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Eh(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=yv();l.length!==0&&(l+=c),jf(l).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}}async function Rh(n,e,t,r=!1,i=!1){const s=new Av(n);let a;if(i)a=zf;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const l=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Hc(n,e,t,r,i){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await Rh(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await Rh(n,e,t,t==="getOobCode");return r(n,c)}else return Promise.reject(a)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bv(n,e){const t=Cr(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(xn(s,e??{}))return i;Nt(i,"already-initialized")}return t.initialize({options:e})}function Sv(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(ln);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Rv(n,e,t){const r=_n(n);ee(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=Kf(e),{host:a,port:c}=Cv(e),l=c===null?"":`:${c}`,h={url:`${s}//${a}${l}/`},f=Object.freeze({host:a,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){ee(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),ee(xn(h,r.config.emulator)&&xn(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,di(a)?(_f(`${s}//${a}${l}`),yf("Auth",!0)):Pv()}function Kf(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Cv(n){const e=Kf(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:Ch(r.substr(s.length+1))}}else{const[s,a]=r.split(":");return{host:s,port:Ch(a)}}}function Ch(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function Pv(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Al{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return cn("not implemented")}_getIdTokenResponse(e){return cn("not implemented")}_linkToIdToken(e,t){return cn("not implemented")}_getReauthenticationResolver(e){return cn("not implemented")}}async function kv(n,e){return Hn(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nv(n,e){return Ss(n,"POST","/v1/accounts:signInWithPassword",Kn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dv(n,e){return Ss(n,"POST","/v1/accounts:signInWithEmailLink",Kn(n,e))}async function Vv(n,e){return Ss(n,"POST","/v1/accounts:signInWithEmailLink",Kn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ds extends Al{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new ds(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new ds(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Hc(e,t,"signInWithPassword",Nv);case"emailLink":return Dv(e,{email:this._email,oobCode:this._password});default:Nt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Hc(e,r,"signUpPassword",kv);case"emailLink":return Vv(e,{idToken:t,email:this._email,oobCode:this._password});default:Nt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xr(n,e){return Ss(n,"POST","/v1/accounts:signInWithIdp",Kn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ov="http://localhost";class _r extends Al{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new _r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Nt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=yl(t,["providerId","signInMethod"]);if(!r||!i)return null;const a=new _r(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return Xr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,Xr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Xr(e,t)}buildRequest(){const e={requestUri:Ov,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=As(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Lv(n){const e=Qi(Yi(n)).link,t=e?Qi(Yi(e)).deep_link_id:null,r=Qi(Yi(n)).deep_link_id;return(r?Qi(Yi(r)).link:null)||r||t||e||n}class bl{constructor(e){var t,r,i,s,a,c;const l=Qi(Yi(e)),h=(t=l.apiKey)!==null&&t!==void 0?t:null,f=(r=l.oobCode)!==null&&r!==void 0?r:null,g=Mv((i=l.mode)!==null&&i!==void 0?i:null);ee(h&&f&&g,"argument-error"),this.apiKey=h,this.operation=g,this.code=f,this.continueUrl=(s=l.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=Lv(e);try{return new bl(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pi{constructor(){this.providerId=pi.PROVIDER_ID}static credential(e,t){return ds._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=bl.parseLink(t);return ee(r,"argument-error"),ds._fromEmailAndCode(e,r.code,r.tenantId)}}pi.PROVIDER_ID="password";pi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";pi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ya{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rs extends ya{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sn extends Rs{constructor(){super("facebook.com")}static credential(e){return _r._fromParams({providerId:Sn.PROVIDER_ID,signInMethod:Sn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Sn.credentialFromTaggedObject(e)}static credentialFromError(e){return Sn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Sn.credential(e.oauthAccessToken)}catch{return null}}}Sn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Sn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gt extends Rs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return _r._fromParams({providerId:Gt.PROVIDER_ID,signInMethod:Gt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Gt.credentialFromTaggedObject(e)}static credentialFromError(e){return Gt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Gt.credential(t,r)}catch{return null}}}Gt.GOOGLE_SIGN_IN_METHOD="google.com";Gt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rn extends Rs{constructor(){super("github.com")}static credential(e){return _r._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Rn.credential(e.oauthAccessToken)}catch{return null}}}Rn.GITHUB_SIGN_IN_METHOD="github.com";Rn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cn extends Rs{constructor(){super("twitter.com")}static credential(e,t){return _r._fromParams({providerId:Cn.PROVIDER_ID,signInMethod:Cn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Cn.credentialFromTaggedObject(e)}static credentialFromError(e){return Cn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Cn.credential(t,r)}catch{return null}}}Cn.TWITTER_SIGN_IN_METHOD="twitter.com";Cn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xv(n,e){return Ss(n,"POST","/v1/accounts:signUp",Kn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){const s=await Ut._fromIdTokenResponse(e,r,i),a=Ph(r);return new yr({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const i=Ph(r);return new yr({user:e,providerId:i,_tokenResponse:r,operationType:t})}}function Ph(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wo extends jt{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,Wo.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new Wo(e,t,r,i)}}function Hf(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Wo._fromErrorAndOperation(n,s,e,r):s})}async function Fv(n,e,t=!1){const r=await hs(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return yr._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uv(n,e,t=!1){const{auth:r}=n;if(pt(r.app))return Promise.reject(Qt(r));const i="reauthenticate";try{const s=await hs(n,Hf(r,i,e,n),t);ee(s.idToken,r,"internal-error");const a=Il(s.idToken);ee(a,r,"internal-error");const{sub:c}=a;return ee(n.uid===c,r,"user-mismatch"),yr._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Nt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wf(n,e,t=!1){if(pt(n.app))return Promise.reject(Qt(n));const r="signIn",i=await Hf(n,r,e),s=await yr._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function qv(n,e){return Wf(_n(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gf(n){const e=_n(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function $v(n,e,t){if(pt(n.app))return Promise.reject(Qt(n));const r=_n(n),a=await Hc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",xv).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&Gf(n),l}),c=await yr._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(c.user),c}function Bv(n,e,t){return pt(n.app)?Promise.reject(Qt(n)):qv(we(n),pi.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Gf(n),r})}function jv(n,e,t,r){return we(n).onIdTokenChanged(e,t,r)}function zv(n,e,t){return we(n).beforeAuthStateChanged(e,t)}function kh(n,e,t,r){return we(n).onAuthStateChanged(e,t,r)}function Kv(n){return we(n).signOut()}const Go="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qf{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Go,"1"),this.storage.removeItem(Go),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hv=1e3,Wv=10;class Yf extends Qf{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=$f(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);hv()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Wv):i()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Hv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Yf.type="LOCAL";const Gv=Yf;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jf extends Qf{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Jf.type="SESSION";const Xf=Jf;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class va{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const r=new va(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const c=Array.from(a).map(async h=>h(t.origin,s)),l=await Qv(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}va.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yv{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,l)=>{const h=Sl("",20);i.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(g){const m=g;if(m.data.eventId===h)switch(m.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(m.data.response);break;default:clearTimeout(f),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yt(){return window}function Jv(n){Yt().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zf(){return typeof Yt().WorkerGlobalScope<"u"&&typeof Yt().importScripts=="function"}async function Xv(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Zv(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function ew(){return Zf()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ep="firebaseLocalStorageDb",tw=1,Qo="firebaseLocalStorage",tp="fbase_key";class Cs{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function wa(n,e){return n.transaction([Qo],e?"readwrite":"readonly").objectStore(Qo)}function nw(){const n=indexedDB.deleteDatabase(ep);return new Cs(n).toPromise()}function Wc(){const n=indexedDB.open(ep,tw);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Qo,{keyPath:tp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Qo)?e(r):(r.close(),await nw(),e(await Wc()))})})}async function Nh(n,e,t){const r=wa(n,!0).put({[tp]:e,value:t});return new Cs(r).toPromise()}async function rw(n,e){const t=wa(n,!1).get(e),r=await new Cs(t).toPromise();return r===void 0?null:r.value}function Dh(n,e){const t=wa(n,!0).delete(e);return new Cs(t).toPromise()}const iw=800,sw=3;class np{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Wc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>sw)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Zf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=va._getInstance(ew()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Xv(),!this.activeServiceWorker)return;this.sender=new Yv(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Zv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Wc();return await Nh(e,Go,"1"),await Dh(e,Go),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Nh(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>rw(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Dh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=wa(i,!1).getAll();return new Cs(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),iw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}np.type="LOCAL";const ow=np;new bs(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rl(n,e){return e?ln(e):(ee(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cl extends Al{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Xr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Xr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Xr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function aw(n){return Wf(n.auth,new Cl(n),n.bypassAuthState)}function cw(n){const{auth:e,user:t}=n;return ee(t,e,"internal-error"),Uv(t,new Cl(n),n.bypassAuthState)}async function lw(n){const{auth:e,user:t}=n;return ee(t,e,"internal-error"),Fv(t,new Cl(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rp{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return aw;case"linkViaPopup":case"linkViaRedirect":return lw;case"reauthViaPopup":case"reauthViaRedirect":return cw;default:Nt(this.auth,"internal-error")}}resolve(e){fn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){fn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uw=new bs(2e3,1e4);async function hw(n,e,t){if(pt(n.app))return Promise.reject(qt(n,"operation-not-supported-in-this-environment"));const r=_n(n);Cf(n,e,ya);const i=Rl(r,t);return new lr(r,"signInViaPopup",e,i).executeNotNull()}class lr extends rp{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,lr.currentPopupAction&&lr.currentPopupAction.cancel(),lr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ee(e,this.auth,"internal-error"),e}async onExecution(){fn(this.filter.length===1,"Popup operations only handle one event");const e=Sl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(qt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(qt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,lr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(qt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,uw.get())};e()}}lr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dw="pendingRedirect",Vo=new Map;class fw extends rp{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Vo.get(this.auth._key());if(!e){try{const r=await pw(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Vo.set(this.auth._key(),e)}return this.bypassAuthState||Vo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function pw(n,e){const t=sp(e),r=ip(n);if(!await r._isAvailable())return!1;const i=await r._get(t)==="true";return await r._remove(t),i}async function mw(n,e){return ip(n)._set(sp(e),"true")}function gw(n,e){Vo.set(n._key(),e)}function ip(n){return ln(n._redirectPersistence)}function sp(n){return Do(dw,n.config.apiKey,n.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _w(n,e,t){return yw(n,e,t)}async function yw(n,e,t){if(pt(n.app))return Promise.reject(Qt(n));const r=_n(n);Cf(n,e,ya),await r._initializationPromise;const i=Rl(r,t);return await mw(i,r),i._openRedirect(r,e,"signInViaRedirect")}async function vw(n,e,t=!1){if(pt(n.app))return Promise.reject(Qt(n));const r=_n(n),i=Rl(r,e),a=await new fw(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ww=600*1e3;class Ew{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Iw(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!op(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(qt(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ww&&this.cachedEventUids.clear(),this.cachedEventUids.has(Vh(e))}saveEventToCache(e){this.cachedEventUids.add(Vh(e)),this.lastProcessedEventTime=Date.now()}}function Vh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function op({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Iw(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return op(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tw(n,e={}){return Hn(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Aw=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,bw=/^https?/;async function Sw(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Tw(n);for(const t of e)try{if(Rw(t))return}catch{}Nt(n,"unauthorized-domain")}function Rw(n){const e=zc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!bw.test(t))return!1;if(Aw.test(n))return r===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cw=new bs(3e4,6e4);function Oh(){const n=Yt().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Pw(n){return new Promise((e,t)=>{var r,i,s;function a(){Oh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Oh(),t(qt(n,"network-request-failed"))},timeout:Cw.get()})}if(!((i=(r=Yt().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=Yt().gapi)===null||s===void 0)&&s.load)a();else{const c=wv("iframefcb");return Yt()[c]=()=>{gapi.load?a():t(qt(n,"network-request-failed"))},jf(`${vv()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Oo=null,e})}let Oo=null;function kw(n){return Oo=Oo||Pw(n),Oo}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nw=new bs(5e3,15e3),Dw="__/auth/iframe",Vw="emulator/auth/iframe",Ow={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Mw=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Lw(n){const e=n.config;ee(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?El(e,Vw):`https://${n.config.authDomain}/${Dw}`,r={apiKey:e.apiKey,appName:n.name,v:fi},i=Mw.get(n.config.apiHost);i&&(r.eid=i);const s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${As(r).slice(1)}`}async function xw(n){const e=await kw(n),t=Yt().gapi;return ee(t,n,"internal-error"),e.open({where:document.body,url:Lw(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Ow,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const a=qt(n,"network-request-failed"),c=Yt().setTimeout(()=>{s(a)},Nw.get());function l(){Yt().clearTimeout(c),i(r)}r.ping(l).then(l,()=>{s(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fw={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Uw=500,qw=600,$w="_blank",Bw="http://localhost";class Mh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function jw(n,e,t,r=Uw,i=qw){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},Fw),{width:r.toString(),height:i.toString(),top:s,left:a}),h=ot().toLowerCase();t&&(c=Lf(h)?$w:t),Of(h)&&(e=e||Bw,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[P,N])=>`${m}${P}=${N},`,"");if(uv(h)&&c!=="_self")return zw(e||"",c),new Mh(null);const g=window.open(e||"",c,f);ee(g,n,"popup-blocked");try{g.focus()}catch{}return new Mh(g)}function zw(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kw="__/auth/handler",Hw="emulator/auth/handler",Ww=encodeURIComponent("fac");async function Lh(n,e,t,r,i,s){ee(n.config.authDomain,n,"auth-domain-config-required"),ee(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:fi,eventId:i};if(e instanceof ya){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",R_(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,g]of Object.entries({}))a[f]=g}if(e instanceof Rs){const f=e.getScopes().filter(g=>g!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);const c=a;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),h=l?`#${Ww}=${encodeURIComponent(l)}`:"";return`${Gw(n)}?${As(c).slice(1)}${h}`}function Gw({config:n}){return n.emulator?El(n,Hw):`https://${n.authDomain}/${Kw}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wc="webStorageSupport";class Qw{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Xf,this._completeRedirectFn=vw,this._overrideRedirectResult=gw}async _openPopup(e,t,r,i){var s;fn((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await Lh(e,t,r,zc(),i);return jw(e,a,Sl())}async _openRedirect(e,t,r,i){await this._originValidation(e);const s=await Lh(e,t,r,zc(),i);return Jv(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(fn(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await xw(e),r=new Ew(e);return t.register("authEvent",i=>(ee(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(wc,{type:wc},i=>{var s;const a=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[wc];a!==void 0&&t(!!a),Nt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Sw(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return $f()||Mf()||Tl()}}const Yw=Qw;var xh="@firebase/auth",Fh="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jw{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ee(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xw(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Zw(n){tn(new $t("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ee(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Bf(n)},h=new gv(r,i,s,l);return Sv(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),tn(new $t("auth-internal",e=>{const t=_n(e.getProvider("auth").getImmediate());return(r=>new Jw(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),kt(xh,Fh,Xw(n)),kt(xh,Fh,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eE=300,tE=gf("authIdTokenMaxAge")||eE;let Uh=null;const nE=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>tE)return;const i=t==null?void 0:t.token;Uh!==i&&(Uh=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function rE(n=_l()){const e=Cr(n,"auth");if(e.isInitialized())return e.getImmediate();const t=bv(n,{popupRedirectResolver:Yw,persistence:[ow,Gv,Xf]}),r=gf("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const a=nE(s.toString());zv(t,a,()=>a(t.currentUser)),jv(t,c=>a(c))}}const i=pf("auth");return i&&Rv(t,`http://${i}`),t}function iE(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}_v({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{const s=qt("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",iE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Zw("Browser");var qh=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var On,ap;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,_){function w(){}w.prototype=_.prototype,T.D=_.prototype,T.prototype=new w,T.prototype.constructor=T,T.C=function(E,I,b){for(var y=Array(arguments.length-2),Ee=2;Ee<arguments.length;Ee++)y[Ee-2]=arguments[Ee];return _.prototype[I].apply(E,y)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(T,_,w){w||(w=0);var E=Array(16);if(typeof _=="string")for(var I=0;16>I;++I)E[I]=_.charCodeAt(w++)|_.charCodeAt(w++)<<8|_.charCodeAt(w++)<<16|_.charCodeAt(w++)<<24;else for(I=0;16>I;++I)E[I]=_[w++]|_[w++]<<8|_[w++]<<16|_[w++]<<24;_=T.g[0],w=T.g[1],I=T.g[2];var b=T.g[3],y=_+(b^w&(I^b))+E[0]+3614090360&4294967295;_=w+(y<<7&4294967295|y>>>25),y=b+(I^_&(w^I))+E[1]+3905402710&4294967295,b=_+(y<<12&4294967295|y>>>20),y=I+(w^b&(_^w))+E[2]+606105819&4294967295,I=b+(y<<17&4294967295|y>>>15),y=w+(_^I&(b^_))+E[3]+3250441966&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(b^w&(I^b))+E[4]+4118548399&4294967295,_=w+(y<<7&4294967295|y>>>25),y=b+(I^_&(w^I))+E[5]+1200080426&4294967295,b=_+(y<<12&4294967295|y>>>20),y=I+(w^b&(_^w))+E[6]+2821735955&4294967295,I=b+(y<<17&4294967295|y>>>15),y=w+(_^I&(b^_))+E[7]+4249261313&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(b^w&(I^b))+E[8]+1770035416&4294967295,_=w+(y<<7&4294967295|y>>>25),y=b+(I^_&(w^I))+E[9]+2336552879&4294967295,b=_+(y<<12&4294967295|y>>>20),y=I+(w^b&(_^w))+E[10]+4294925233&4294967295,I=b+(y<<17&4294967295|y>>>15),y=w+(_^I&(b^_))+E[11]+2304563134&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(b^w&(I^b))+E[12]+1804603682&4294967295,_=w+(y<<7&4294967295|y>>>25),y=b+(I^_&(w^I))+E[13]+4254626195&4294967295,b=_+(y<<12&4294967295|y>>>20),y=I+(w^b&(_^w))+E[14]+2792965006&4294967295,I=b+(y<<17&4294967295|y>>>15),y=w+(_^I&(b^_))+E[15]+1236535329&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(I^b&(w^I))+E[1]+4129170786&4294967295,_=w+(y<<5&4294967295|y>>>27),y=b+(w^I&(_^w))+E[6]+3225465664&4294967295,b=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(b^_))+E[11]+643717713&4294967295,I=b+(y<<14&4294967295|y>>>18),y=w+(b^_&(I^b))+E[0]+3921069994&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(I^b&(w^I))+E[5]+3593408605&4294967295,_=w+(y<<5&4294967295|y>>>27),y=b+(w^I&(_^w))+E[10]+38016083&4294967295,b=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(b^_))+E[15]+3634488961&4294967295,I=b+(y<<14&4294967295|y>>>18),y=w+(b^_&(I^b))+E[4]+3889429448&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(I^b&(w^I))+E[9]+568446438&4294967295,_=w+(y<<5&4294967295|y>>>27),y=b+(w^I&(_^w))+E[14]+3275163606&4294967295,b=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(b^_))+E[3]+4107603335&4294967295,I=b+(y<<14&4294967295|y>>>18),y=w+(b^_&(I^b))+E[8]+1163531501&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(I^b&(w^I))+E[13]+2850285829&4294967295,_=w+(y<<5&4294967295|y>>>27),y=b+(w^I&(_^w))+E[2]+4243563512&4294967295,b=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(b^_))+E[7]+1735328473&4294967295,I=b+(y<<14&4294967295|y>>>18),y=w+(b^_&(I^b))+E[12]+2368359562&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(w^I^b)+E[5]+4294588738&4294967295,_=w+(y<<4&4294967295|y>>>28),y=b+(_^w^I)+E[8]+2272392833&4294967295,b=_+(y<<11&4294967295|y>>>21),y=I+(b^_^w)+E[11]+1839030562&4294967295,I=b+(y<<16&4294967295|y>>>16),y=w+(I^b^_)+E[14]+4259657740&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(w^I^b)+E[1]+2763975236&4294967295,_=w+(y<<4&4294967295|y>>>28),y=b+(_^w^I)+E[4]+1272893353&4294967295,b=_+(y<<11&4294967295|y>>>21),y=I+(b^_^w)+E[7]+4139469664&4294967295,I=b+(y<<16&4294967295|y>>>16),y=w+(I^b^_)+E[10]+3200236656&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(w^I^b)+E[13]+681279174&4294967295,_=w+(y<<4&4294967295|y>>>28),y=b+(_^w^I)+E[0]+3936430074&4294967295,b=_+(y<<11&4294967295|y>>>21),y=I+(b^_^w)+E[3]+3572445317&4294967295,I=b+(y<<16&4294967295|y>>>16),y=w+(I^b^_)+E[6]+76029189&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(w^I^b)+E[9]+3654602809&4294967295,_=w+(y<<4&4294967295|y>>>28),y=b+(_^w^I)+E[12]+3873151461&4294967295,b=_+(y<<11&4294967295|y>>>21),y=I+(b^_^w)+E[15]+530742520&4294967295,I=b+(y<<16&4294967295|y>>>16),y=w+(I^b^_)+E[2]+3299628645&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(I^(w|~b))+E[0]+4096336452&4294967295,_=w+(y<<6&4294967295|y>>>26),y=b+(w^(_|~I))+E[7]+1126891415&4294967295,b=_+(y<<10&4294967295|y>>>22),y=I+(_^(b|~w))+E[14]+2878612391&4294967295,I=b+(y<<15&4294967295|y>>>17),y=w+(b^(I|~_))+E[5]+4237533241&4294967295,w=I+(y<<21&4294967295|y>>>11),y=_+(I^(w|~b))+E[12]+1700485571&4294967295,_=w+(y<<6&4294967295|y>>>26),y=b+(w^(_|~I))+E[3]+2399980690&4294967295,b=_+(y<<10&4294967295|y>>>22),y=I+(_^(b|~w))+E[10]+4293915773&4294967295,I=b+(y<<15&4294967295|y>>>17),y=w+(b^(I|~_))+E[1]+2240044497&4294967295,w=I+(y<<21&4294967295|y>>>11),y=_+(I^(w|~b))+E[8]+1873313359&4294967295,_=w+(y<<6&4294967295|y>>>26),y=b+(w^(_|~I))+E[15]+4264355552&4294967295,b=_+(y<<10&4294967295|y>>>22),y=I+(_^(b|~w))+E[6]+2734768916&4294967295,I=b+(y<<15&4294967295|y>>>17),y=w+(b^(I|~_))+E[13]+1309151649&4294967295,w=I+(y<<21&4294967295|y>>>11),y=_+(I^(w|~b))+E[4]+4149444226&4294967295,_=w+(y<<6&4294967295|y>>>26),y=b+(w^(_|~I))+E[11]+3174756917&4294967295,b=_+(y<<10&4294967295|y>>>22),y=I+(_^(b|~w))+E[2]+718787259&4294967295,I=b+(y<<15&4294967295|y>>>17),y=w+(b^(I|~_))+E[9]+3951481745&4294967295,T.g[0]=T.g[0]+_&4294967295,T.g[1]=T.g[1]+(I+(y<<21&4294967295|y>>>11))&4294967295,T.g[2]=T.g[2]+I&4294967295,T.g[3]=T.g[3]+b&4294967295}r.prototype.u=function(T,_){_===void 0&&(_=T.length);for(var w=_-this.blockSize,E=this.B,I=this.h,b=0;b<_;){if(I==0)for(;b<=w;)i(this,T,b),b+=this.blockSize;if(typeof T=="string"){for(;b<_;)if(E[I++]=T.charCodeAt(b++),I==this.blockSize){i(this,E),I=0;break}}else for(;b<_;)if(E[I++]=T[b++],I==this.blockSize){i(this,E),I=0;break}}this.h=I,this.o+=_},r.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var _=1;_<T.length-8;++_)T[_]=0;var w=8*this.o;for(_=T.length-8;_<T.length;++_)T[_]=w&255,w/=256;for(this.u(T),T=Array(16),_=w=0;4>_;++_)for(var E=0;32>E;E+=8)T[w++]=this.g[_]>>>E&255;return T};function s(T,_){var w=c;return Object.prototype.hasOwnProperty.call(w,T)?w[T]:w[T]=_(T)}function a(T,_){this.h=_;for(var w=[],E=!0,I=T.length-1;0<=I;I--){var b=T[I]|0;E&&b==_||(w[I]=b,E=!1)}this.g=w}var c={};function l(T){return-128<=T&&128>T?s(T,function(_){return new a([_|0],0>_?-1:0)}):new a([T|0],0>T?-1:0)}function h(T){if(isNaN(T)||!isFinite(T))return g;if(0>T)return v(h(-T));for(var _=[],w=1,E=0;T>=w;E++)_[E]=T/w|0,w*=4294967296;return new a(_,0)}function f(T,_){if(T.length==0)throw Error("number format error: empty string");if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(T.charAt(0)=="-")return v(f(T.substring(1),_));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=h(Math.pow(_,8)),E=g,I=0;I<T.length;I+=8){var b=Math.min(8,T.length-I),y=parseInt(T.substring(I,I+b),_);8>b?(b=h(Math.pow(_,b)),E=E.j(b).add(h(y))):(E=E.j(w),E=E.add(h(y)))}return E}var g=l(0),m=l(1),P=l(16777216);n=a.prototype,n.m=function(){if(C(this))return-v(this).m();for(var T=0,_=1,w=0;w<this.g.length;w++){var E=this.i(w);T+=(0<=E?E:4294967296+E)*_,_*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(N(this))return"0";if(C(this))return"-"+v(this).toString(T);for(var _=h(Math.pow(T,6)),w=this,E="";;){var I=K(w,_).g;w=U(w,I.j(_));var b=((0<w.g.length?w.g[0]:w.h)>>>0).toString(T);if(w=I,N(w))return b+E;for(;6>b.length;)b="0"+b;E=b+E}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function N(T){if(T.h!=0)return!1;for(var _=0;_<T.g.length;_++)if(T.g[_]!=0)return!1;return!0}function C(T){return T.h==-1}n.l=function(T){return T=U(this,T),C(T)?-1:N(T)?0:1};function v(T){for(var _=T.g.length,w=[],E=0;E<_;E++)w[E]=~T.g[E];return new a(w,~T.h).add(m)}n.abs=function(){return C(this)?v(this):this},n.add=function(T){for(var _=Math.max(this.g.length,T.g.length),w=[],E=0,I=0;I<=_;I++){var b=E+(this.i(I)&65535)+(T.i(I)&65535),y=(b>>>16)+(this.i(I)>>>16)+(T.i(I)>>>16);E=y>>>16,b&=65535,y&=65535,w[I]=y<<16|b}return new a(w,w[w.length-1]&-2147483648?-1:0)};function U(T,_){return T.add(v(_))}n.j=function(T){if(N(this)||N(T))return g;if(C(this))return C(T)?v(this).j(v(T)):v(v(this).j(T));if(C(T))return v(this.j(v(T)));if(0>this.l(P)&&0>T.l(P))return h(this.m()*T.m());for(var _=this.g.length+T.g.length,w=[],E=0;E<2*_;E++)w[E]=0;for(E=0;E<this.g.length;E++)for(var I=0;I<T.g.length;I++){var b=this.i(E)>>>16,y=this.i(E)&65535,Ee=T.i(I)>>>16,Le=T.i(I)&65535;w[2*E+2*I]+=y*Le,F(w,2*E+2*I),w[2*E+2*I+1]+=b*Le,F(w,2*E+2*I+1),w[2*E+2*I+1]+=y*Ee,F(w,2*E+2*I+1),w[2*E+2*I+2]+=b*Ee,F(w,2*E+2*I+2)}for(E=0;E<_;E++)w[E]=w[2*E+1]<<16|w[2*E];for(E=_;E<2*_;E++)w[E]=0;return new a(w,0)};function F(T,_){for(;(T[_]&65535)!=T[_];)T[_+1]+=T[_]>>>16,T[_]&=65535,_++}function $(T,_){this.g=T,this.h=_}function K(T,_){if(N(_))throw Error("division by zero");if(N(T))return new $(g,g);if(C(T))return _=K(v(T),_),new $(v(_.g),v(_.h));if(C(_))return _=K(T,v(_)),new $(v(_.g),_.h);if(30<T.g.length){if(C(T)||C(_))throw Error("slowDivide_ only works with positive integers.");for(var w=m,E=_;0>=E.l(T);)w=se(w),E=se(E);var I=H(w,1),b=H(E,1);for(E=H(E,2),w=H(w,2);!N(E);){var y=b.add(E);0>=y.l(T)&&(I=I.add(w),b=y),E=H(E,1),w=H(w,1)}return _=U(T,I.j(_)),new $(I,_)}for(I=g;0<=T.l(_);){for(w=Math.max(1,Math.floor(T.m()/_.m())),E=Math.ceil(Math.log(w)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),b=h(w),y=b.j(_);C(y)||0<y.l(T);)w-=E,b=h(w),y=b.j(_);N(b)&&(b=m),I=I.add(b),T=U(T,y)}return new $(I,T)}n.A=function(T){return K(this,T).h},n.and=function(T){for(var _=Math.max(this.g.length,T.g.length),w=[],E=0;E<_;E++)w[E]=this.i(E)&T.i(E);return new a(w,this.h&T.h)},n.or=function(T){for(var _=Math.max(this.g.length,T.g.length),w=[],E=0;E<_;E++)w[E]=this.i(E)|T.i(E);return new a(w,this.h|T.h)},n.xor=function(T){for(var _=Math.max(this.g.length,T.g.length),w=[],E=0;E<_;E++)w[E]=this.i(E)^T.i(E);return new a(w,this.h^T.h)};function se(T){for(var _=T.g.length+1,w=[],E=0;E<_;E++)w[E]=T.i(E)<<1|T.i(E-1)>>>31;return new a(w,T.h)}function H(T,_){var w=_>>5;_%=32;for(var E=T.g.length-w,I=[],b=0;b<E;b++)I[b]=0<_?T.i(b+w)>>>_|T.i(b+w+1)<<32-_:T.i(b+w);return new a(I,T.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,ap=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=f,On=a}).apply(typeof qh<"u"?qh:typeof self<"u"?self:typeof window<"u"?window:{});var yo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var cp,Ji,lp,Mo,Gc,up,hp,dp;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,d){return o==Array.prototype||o==Object.prototype||(o[u]=d.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof yo=="object"&&yo];for(var u=0;u<o.length;++u){var d=o[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var d=r;o=o.split(".");for(var p=0;p<o.length-1;p++){var R=o[p];if(!(R in d))break e;d=d[R]}o=o[o.length-1],p=d[o],u=u(p),u!=p&&u!=null&&e(d,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var d=0,p=!1,R={next:function(){if(!p&&d<o.length){var M=d++;return{value:u(M,o[M]),done:!1}}return p=!0,{done:!0,value:void 0}}};return R[Symbol.iterator]=function(){return R},R}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,d){return d})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},c=this||self;function l(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function f(o,u,d){return o.call.apply(o.bind,arguments)}function g(o,u,d){if(!o)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var R=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(R,p),o.apply(u,R)}}return function(){return o.apply(u,arguments)}}function m(o,u,d){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,m.apply(null,arguments)}function P(o,u){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function N(o,u){function d(){}d.prototype=u.prototype,o.aa=u.prototype,o.prototype=new d,o.prototype.constructor=o,o.Qb=function(p,R,M){for(var j=Array(arguments.length-2),ge=2;ge<arguments.length;ge++)j[ge-2]=arguments[ge];return u.prototype[R].apply(p,j)}}function C(o){const u=o.length;if(0<u){const d=Array(u);for(let p=0;p<u;p++)d[p]=o[p];return d}return[]}function v(o,u){for(let d=1;d<arguments.length;d++){const p=arguments[d];if(l(p)){const R=o.length||0,M=p.length||0;o.length=R+M;for(let j=0;j<M;j++)o[R+j]=p[j]}else o.push(p)}}class U{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function F(o){return/^[\s\xa0]*$/.test(o)}function $(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function K(o){return K[" "](o),o}K[" "]=function(){};var se=$().indexOf("Gecko")!=-1&&!($().toLowerCase().indexOf("webkit")!=-1&&$().indexOf("Edge")==-1)&&!($().indexOf("Trident")!=-1||$().indexOf("MSIE")!=-1)&&$().indexOf("Edge")==-1;function H(o,u,d){for(const p in o)u.call(d,o[p],p,o)}function T(o,u){for(const d in o)u.call(void 0,o[d],d,o)}function _(o){const u={};for(const d in o)u[d]=o[d];return u}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(o,u){let d,p;for(let R=1;R<arguments.length;R++){p=arguments[R];for(d in p)o[d]=p[d];for(let M=0;M<w.length;M++)d=w[M],Object.prototype.hasOwnProperty.call(p,d)&&(o[d]=p[d])}}function I(o){var u=1;o=o.split(":");const d=[];for(;0<u&&o.length;)d.push(o.shift()),u--;return o.length&&d.push(o.join(":")),d}function b(o){c.setTimeout(()=>{throw o},0)}function y(){var o=Se;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Ee{constructor(){this.h=this.g=null}add(u,d){const p=Le.get();p.set(u,d),this.h?this.h.next=p:this.g=p,this.h=p}}var Le=new U(()=>new Vt,o=>o.reset());class Vt{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let _e,Xe=!1,Se=new Ee,bt=()=>{const o=c.Promise.resolve(void 0);_e=()=>{o.then(Ot)}};var Ot=()=>{for(var o;o=y();){try{o.h.call(o.g)}catch(d){b(d)}var u=Le;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}Xe=!1};function at(){this.s=this.s,this.C=this.C}at.prototype.s=!1,at.prototype.ma=function(){this.s||(this.s=!0,this.N())},at.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function pe(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}pe.prototype.h=function(){this.defaultPrevented=!0};var Jn=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const d=()=>{};c.addEventListener("test",d,u),c.removeEventListener("test",d,u)}catch{}return o})();function St(o,u){if(pe.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var d=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(se){e:{try{K(u.nodeName);var R=!0;break e}catch{}R=!1}R||(u=null)}}else d=="mouseover"?u=o.fromElement:d=="mouseout"&&(u=o.toElement);this.relatedTarget=u,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Xn[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&St.aa.h.call(this)}}N(St,pe);var Xn={2:"touch",3:"pen",4:"mouse"};St.prototype.h=function(){St.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Rt="closure_listenable_"+(1e6*Math.random()|0),Qa=0;function xs(o,u,d,p,R){this.listener=o,this.proxy=null,this.src=u,this.type=d,this.capture=!!p,this.ha=R,this.key=++Qa,this.da=this.fa=!1}function Dr(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Vr(o){this.src=o,this.g={},this.h=0}Vr.prototype.add=function(o,u,d,p,R){var M=o.toString();o=this.g[M],o||(o=this.g[M]=[],this.h++);var j=Ai(o,u,p,R);return-1<j?(u=o[j],d||(u.fa=!1)):(u=new xs(u,this.src,M,!!p,R),u.fa=d,o.push(u)),u};function Ti(o,u){var d=u.type;if(d in o.g){var p=o.g[d],R=Array.prototype.indexOf.call(p,u,void 0),M;(M=0<=R)&&Array.prototype.splice.call(p,R,1),M&&(Dr(u),o.g[d].length==0&&(delete o.g[d],o.h--))}}function Ai(o,u,d,p){for(var R=0;R<o.length;++R){var M=o[R];if(!M.da&&M.listener==u&&M.capture==!!d&&M.ha==p)return R}return-1}var bi="closure_lm_"+(1e6*Math.random()|0),Or={};function Fs(o,u,d,p,R){if(Array.isArray(u)){for(var M=0;M<u.length;M++)Fs(o,u[M],d,p,R);return null}return d=Bs(d),o&&o[Rt]?o.K(u,d,h(p)?!!p.capture:!1,R):Ya(o,u,d,!1,p,R)}function Ya(o,u,d,p,R,M){if(!u)throw Error("Invalid event type");var j=h(R)?!!R.capture:!!R,ge=Mr(o);if(ge||(o[bi]=ge=new Vr(o)),d=ge.add(u,d,p,j,M),d.proxy)return d;if(p=Us(),d.proxy=p,p.src=o,p.listener=d,o.addEventListener)Jn||(R=j),R===void 0&&(R=!1),o.addEventListener(u.toString(),p,R);else if(o.attachEvent)o.attachEvent($s(u.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Us(){function o(d){return u.call(o.src,o.listener,d)}const u=Ja;return o}function qs(o,u,d,p,R){if(Array.isArray(u))for(var M=0;M<u.length;M++)qs(o,u[M],d,p,R);else p=h(p)?!!p.capture:!!p,d=Bs(d),o&&o[Rt]?(o=o.i,u=String(u).toString(),u in o.g&&(M=o.g[u],d=Ai(M,d,p,R),-1<d&&(Dr(M[d]),Array.prototype.splice.call(M,d,1),M.length==0&&(delete o.g[u],o.h--)))):o&&(o=Mr(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Ai(u,d,p,R)),(d=-1<o?u[o]:null)&&Si(d))}function Si(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Rt])Ti(u.i,o);else{var d=o.type,p=o.proxy;u.removeEventListener?u.removeEventListener(d,p,o.capture):u.detachEvent?u.detachEvent($s(d),p):u.addListener&&u.removeListener&&u.removeListener(p),(d=Mr(u))?(Ti(d,o),d.h==0&&(d.src=null,u[bi]=null)):Dr(o)}}}function $s(o){return o in Or?Or[o]:Or[o]="on"+o}function Ja(o,u){if(o.da)o=!0;else{u=new St(u,this);var d=o.listener,p=o.ha||o.src;o.fa&&Si(o),o=d.call(p,u)}return o}function Mr(o){return o=o[bi],o instanceof Vr?o:null}var Ri="__closure_events_fn_"+(1e9*Math.random()>>>0);function Bs(o){return typeof o=="function"?o:(o[Ri]||(o[Ri]=function(u){return o.handleEvent(u)}),o[Ri])}function Ue(){at.call(this),this.i=new Vr(this),this.M=this,this.F=null}N(Ue,at),Ue.prototype[Rt]=!0,Ue.prototype.removeEventListener=function(o,u,d,p){qs(this,o,u,d,p)};function qe(o,u){var d,p=o.F;if(p)for(d=[];p;p=p.F)d.push(p);if(o=o.M,p=u.type||u,typeof u=="string")u=new pe(u,o);else if(u instanceof pe)u.target=u.target||o;else{var R=u;u=new pe(p,o),E(u,R)}if(R=!0,d)for(var M=d.length-1;0<=M;M--){var j=u.g=d[M];R=Lr(j,p,!0,u)&&R}if(j=u.g=o,R=Lr(j,p,!0,u)&&R,R=Lr(j,p,!1,u)&&R,d)for(M=0;M<d.length;M++)j=u.g=d[M],R=Lr(j,p,!1,u)&&R}Ue.prototype.N=function(){if(Ue.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var d=o.g[u],p=0;p<d.length;p++)Dr(d[p]);delete o.g[u],o.h--}}this.F=null},Ue.prototype.K=function(o,u,d,p){return this.i.add(String(o),u,!1,d,p)},Ue.prototype.L=function(o,u,d,p){return this.i.add(String(o),u,!0,d,p)};function Lr(o,u,d,p){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var R=!0,M=0;M<u.length;++M){var j=u[M];if(j&&!j.da&&j.capture==d){var ge=j.listener,We=j.ha||j.src;j.fa&&Ti(o.i,j),R=ge.call(We,p)!==!1&&R}}return R&&!p.defaultPrevented}function js(o,u,d){if(typeof o=="function")d&&(o=m(o,d));else if(o&&typeof o.handleEvent=="function")o=m(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function zs(o){o.g=js(()=>{o.g=null,o.i&&(o.i=!1,zs(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class Xa extends at{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:zs(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Zn(o){at.call(this),this.h=o,this.g={}}N(Zn,at);var Ks=[];function Hs(o){H(o.g,function(u,d){this.g.hasOwnProperty(d)&&Si(u)},o),o.g={}}Zn.prototype.N=function(){Zn.aa.N.call(this),Hs(this)},Zn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ci=c.JSON.stringify,Za=c.JSON.parse,Ws=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function Pi(){}Pi.prototype.h=null;function Gs(o){return o.h||(o.h=o.i())}function Qs(){}var er={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ki(){pe.call(this,"d")}N(ki,pe);function Ni(){pe.call(this,"c")}N(Ni,pe);var rn={},Ys=null;function xr(){return Ys=Ys||new Ue}rn.La="serverreachability";function Js(o){pe.call(this,rn.La,o)}N(Js,pe);function tr(o){const u=xr();qe(u,new Js(u))}rn.STAT_EVENT="statevent";function D(o,u){pe.call(this,rn.STAT_EVENT,o),this.stat=u}N(D,pe);function Re(o){const u=xr();qe(u,new D(u,o))}rn.Ma="timingevent";function ut(o,u){pe.call(this,rn.Ma,o),this.size=u}N(ut,pe);function zt(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function B(){this.g=!0}B.prototype.xa=function(){this.g=!1};function nr(o,u,d,p,R,M){o.info(function(){if(o.g)if(M)for(var j="",ge=M.split("&"),We=0;We<ge.length;We++){var de=ge[We].split("=");if(1<de.length){var Ze=de[0];de=de[1];var et=Ze.split("_");j=2<=et.length&&et[1]=="type"?j+(Ze+"="+de+"&"):j+(Ze+"=redacted&")}}else j=null;else j=M;return"XMLHTTP REQ ("+p+") [attempt "+R+"]: "+u+`
`+d+`
`+j})}function Ne(o,u,d,p,R,M,j){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+R+"]: "+u+`
`+d+`
`+M+" "+j})}function He(o,u,d,p){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+ht(o,d)+(p?" "+p:"")})}function ec(o,u){o.info(function(){return"TIMEOUT: "+u})}B.prototype.info=function(){};function ht(o,u){if(!o.g)return u;if(!u)return null;try{var d=JSON.parse(u);if(d){for(o=0;o<d.length;o++)if(Array.isArray(d[o])){var p=d[o];if(!(2>p.length)){var R=p[1];if(Array.isArray(R)&&!(1>R.length)){var M=R[0];if(M!="noop"&&M!="stop"&&M!="close")for(var j=1;j<R.length;j++)R[j]=""}}}}return Ci(d)}catch{return u}}var rr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Di={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},G;function Fr(){}N(Fr,Pi),Fr.prototype.g=function(){return new XMLHttpRequest},Fr.prototype.i=function(){return{}},G=new Fr;function Mt(o,u,d,p){this.j=o,this.i=u,this.l=d,this.R=p||1,this.U=new Zn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Xs}function Xs(){this.i=null,this.g="",this.h=!1}var Vi={},Oi={};function Mi(o,u,d){o.L=1,o.v=so(sn(u)),o.m=d,o.P=!0,Zs(o,null)}function Zs(o,u){o.F=Date.now(),Ur(o),o.A=sn(o.v);var d=o.A,p=o.R;Array.isArray(p)||(p=[String(p)]),Lu(d.i,"t",p),o.C=0,d=o.j.J,o.h=new Xs,o.g=eh(o.j,d?u:null,!o.m),0<o.O&&(o.M=new Xa(m(o.Y,o,o.g),o.O)),u=o.U,d=o.g,p=o.ca;var R="readystatechange";Array.isArray(R)||(R&&(Ks[0]=R.toString()),R=Ks);for(var M=0;M<R.length;M++){var j=Fs(d,R[M],p||u.handleEvent,!1,u.h||u);if(!j)break;u.g[j.key]=j}u=o.H?_(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),tr(),nr(o.i,o.u,o.A,o.l,o.R,o.m)}Mt.prototype.ca=function(o){o=o.target;const u=this.M;u&&on(o)==3?u.j():this.Y(o)},Mt.prototype.Y=function(o){try{if(o==this.g)e:{const et=on(this.g);var u=this.g.Ba();const Br=this.g.Z();if(!(3>et)&&(et!=3||this.g&&(this.h.h||this.g.oa()||ju(this.g)))){this.J||et!=4||u==7||(u==8||0>=Br?tr(3):tr(2)),xi(this);var d=this.g.Z();this.X=d;t:if(Li(this)){var p=ju(this.g);o="";var R=p.length,M=on(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Lt(this),vn(this);var j="";break t}this.h.i=new c.TextDecoder}for(u=0;u<R;u++)this.h.h=!0,o+=this.h.i.decode(p[u],{stream:!(M&&u==R-1)});p.length=0,this.h.g+=o,this.C=0,j=this.h.g}else j=this.g.oa();if(this.o=d==200,Ne(this.i,this.u,this.A,this.l,this.R,et,d),this.o){if(this.T&&!this.K){t:{if(this.g){var ge,We=this.g;if((ge=We.g?We.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!F(ge)){var de=ge;break t}}de=null}if(d=de)He(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Fi(this,d);else{this.o=!1,this.s=3,Re(12),Lt(this),vn(this);break e}}if(this.P){d=!0;let xt;for(;!this.J&&this.C<j.length;)if(xt=eo(this,j),xt==Oi){et==4&&(this.s=4,Re(14),d=!1),He(this.i,this.l,null,"[Incomplete Response]");break}else if(xt==Vi){this.s=4,Re(15),He(this.i,this.l,j,"[Invalid Chunk]"),d=!1;break}else He(this.i,this.l,xt,null),Fi(this,xt);if(Li(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),et!=4||j.length!=0||this.h.h||(this.s=1,Re(16),d=!1),this.o=this.o&&d,!d)He(this.i,this.l,j,"[Invalid Chunked Response]"),Lt(this),vn(this);else if(0<j.length&&!this.W){this.W=!0;var Ze=this.j;Ze.g==this&&Ze.ba&&!Ze.M&&(Ze.j.info("Great, no buffering proxy detected. Bytes received: "+j.length),sc(Ze),Ze.M=!0,Re(11))}}else He(this.i,this.l,j,null),Fi(this,j);et==4&&Lt(this),this.o&&!this.J&&(et==4?Yu(this.j,this):(this.o=!1,Ur(this)))}else Dg(this.g),d==400&&0<j.indexOf("Unknown SID")?(this.s=3,Re(12)):(this.s=0,Re(13)),Lt(this),vn(this)}}}catch{}finally{}};function Li(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function eo(o,u){var d=o.C,p=u.indexOf(`
`,d);return p==-1?Oi:(d=Number(u.substring(d,p)),isNaN(d)?Vi:(p+=1,p+d>u.length?Oi:(u=u.slice(p,p+d),o.C=p+d,u)))}Mt.prototype.cancel=function(){this.J=!0,Lt(this)};function Ur(o){o.S=Date.now()+o.I,to(o,o.I)}function to(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=zt(m(o.ba,o),u)}function xi(o){o.B&&(c.clearTimeout(o.B),o.B=null)}Mt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(ec(this.i,this.A),this.L!=2&&(tr(),Re(17)),Lt(this),this.s=2,vn(this)):to(this,this.S-o)};function vn(o){o.j.G==0||o.J||Yu(o.j,o)}function Lt(o){xi(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,Hs(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Fi(o,u){try{var d=o.j;if(d.G!=0&&(d.g==o||S(d.h,o))){if(!o.K&&S(d.h,o)&&d.G==3){try{var p=d.Da.g.parse(u)}catch{p=null}if(Array.isArray(p)&&p.length==3){var R=p;if(R[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<o.F)ho(d),lo(d);else break e;ic(d),Re(18)}}else d.za=R[1],0<d.za-d.T&&37500>R[2]&&d.F&&d.v==0&&!d.C&&(d.C=zt(m(d.Za,d),6e3));if(1>=$e(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else or(d,11)}else if((o.K||d.g==o)&&ho(d),!F(u))for(R=d.Da.g.parse(u),u=0;u<R.length;u++){let de=R[u];if(d.T=de[0],de=de[1],d.G==2)if(de[0]=="c"){d.K=de[1],d.ia=de[2];const Ze=de[3];Ze!=null&&(d.la=Ze,d.j.info("VER="+d.la));const et=de[4];et!=null&&(d.Aa=et,d.j.info("SVER="+d.Aa));const Br=de[5];Br!=null&&typeof Br=="number"&&0<Br&&(p=1.5*Br,d.L=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;const xt=o.g;if(xt){const po=xt.g?xt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(po){var M=p.h;M.g||po.indexOf("spdy")==-1&&po.indexOf("quic")==-1&&po.indexOf("h2")==-1||(M.j=M.l,M.g=new Set,M.h&&(V(M,M.h),M.h=null))}if(p.D){const oc=xt.g?xt.g.getResponseHeader("X-HTTP-Session-Id"):null;oc&&(p.ya=oc,ye(p.I,p.D,oc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-o.F,d.j.info("Handshake RTT: "+d.R+"ms")),p=d;var j=o;if(p.qa=Zu(p,p.J?p.ia:null,p.W),j.K){O(p.h,j);var ge=j,We=p.L;We&&(ge.I=We),ge.B&&(xi(ge),Ur(ge)),p.g=j}else Gu(p);0<d.i.length&&uo(d)}else de[0]!="stop"&&de[0]!="close"||or(d,7);else d.G==3&&(de[0]=="stop"||de[0]=="close"?de[0]=="stop"?or(d,7):rc(d):de[0]!="noop"&&d.l&&d.l.ta(de),d.v=0)}}tr(4)}catch{}}var tc=class{constructor(o,u){this.g=o,this.map=u}};function Ui(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function no(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function $e(o){return o.h?1:o.g?o.g.size:0}function S(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function V(o,u){o.g?o.g.add(u):o.h=u}function O(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Ui.prototype.cancel=function(){if(this.i=Q(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Q(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const d of o.g.values())u=u.concat(d.D);return u}return C(o.i)}function J(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var u=[],d=o.length,p=0;p<d;p++)u.push(o[p]);return u}u=[],d=0;for(p in o)u[d++]=o[p];return u}function fe(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var u=[];o=o.length;for(var d=0;d<o;d++)u.push(d);return u}u=[],d=0;for(const p in o)u[d++]=p;return u}}}function Kt(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var d=fe(o),p=J(o),R=p.length,M=0;M<R;M++)u.call(void 0,p[M],d&&d[M],o)}var ir=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function vg(o,u){if(o){o=o.split("&");for(var d=0;d<o.length;d++){var p=o[d].indexOf("="),R=null;if(0<=p){var M=o[d].substring(0,p);R=o[d].substring(p+1)}else M=o[d];u(M,R?decodeURIComponent(R.replace(/\+/g," ")):"")}}}function sr(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof sr){this.h=o.h,ro(this,o.j),this.o=o.o,this.g=o.g,io(this,o.s),this.l=o.l;var u=o.i,d=new Bi;d.i=u.i,u.g&&(d.g=new Map(u.g),d.h=u.h),Du(this,d),this.m=o.m}else o&&(u=String(o).match(ir))?(this.h=!1,ro(this,u[1]||"",!0),this.o=qi(u[2]||""),this.g=qi(u[3]||"",!0),io(this,u[4]),this.l=qi(u[5]||"",!0),Du(this,u[6]||"",!0),this.m=qi(u[7]||"")):(this.h=!1,this.i=new Bi(null,this.h))}sr.prototype.toString=function(){var o=[],u=this.j;u&&o.push($i(u,Vu,!0),":");var d=this.g;return(d||u=="file")&&(o.push("//"),(u=this.o)&&o.push($i(u,Vu,!0),"@"),o.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&o.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push($i(d,d.charAt(0)=="/"?Ig:Eg,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",$i(d,Ag)),o.join("")};function sn(o){return new sr(o)}function ro(o,u,d){o.j=d?qi(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function io(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Du(o,u,d){u instanceof Bi?(o.i=u,bg(o.i,o.h)):(d||(u=$i(u,Tg)),o.i=new Bi(u,o.h))}function ye(o,u,d){o.i.set(u,d)}function so(o){return ye(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function qi(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function $i(o,u,d){return typeof o=="string"?(o=encodeURI(o).replace(u,wg),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function wg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Vu=/[#\/\?@]/g,Eg=/[#\?:]/g,Ig=/[#\?]/g,Tg=/[#\?@]/g,Ag=/#/g;function Bi(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function wn(o){o.g||(o.g=new Map,o.h=0,o.i&&vg(o.i,function(u,d){o.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=Bi.prototype,n.add=function(o,u){wn(this),this.i=null,o=qr(this,o);var d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(u),this.h+=1,this};function Ou(o,u){wn(o),u=qr(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Mu(o,u){return wn(o),u=qr(o,u),o.g.has(u)}n.forEach=function(o,u){wn(this),this.g.forEach(function(d,p){d.forEach(function(R){o.call(u,R,p,this)},this)},this)},n.na=function(){wn(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),d=[];for(let p=0;p<u.length;p++){const R=o[p];for(let M=0;M<R.length;M++)d.push(u[p])}return d},n.V=function(o){wn(this);let u=[];if(typeof o=="string")Mu(this,o)&&(u=u.concat(this.g.get(qr(this,o))));else{o=Array.from(this.g.values());for(let d=0;d<o.length;d++)u=u.concat(o[d])}return u},n.set=function(o,u){return wn(this),this.i=null,o=qr(this,o),Mu(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Lu(o,u,d){Ou(o,u),0<d.length&&(o.i=null,o.g.set(qr(o,u),C(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var d=0;d<u.length;d++){var p=u[d];const M=encodeURIComponent(String(p)),j=this.V(p);for(p=0;p<j.length;p++){var R=M;j[p]!==""&&(R+="="+encodeURIComponent(String(j[p]))),o.push(R)}}return this.i=o.join("&")};function qr(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function bg(o,u){u&&!o.j&&(wn(o),o.i=null,o.g.forEach(function(d,p){var R=p.toLowerCase();p!=R&&(Ou(this,p),Lu(this,R,d))},o)),o.j=u}function Sg(o,u){const d=new B;if(c.Image){const p=new Image;p.onload=P(En,d,"TestLoadImage: loaded",!0,u,p),p.onerror=P(En,d,"TestLoadImage: error",!1,u,p),p.onabort=P(En,d,"TestLoadImage: abort",!1,u,p),p.ontimeout=P(En,d,"TestLoadImage: timeout",!1,u,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else u(!1)}function Rg(o,u){const d=new B,p=new AbortController,R=setTimeout(()=>{p.abort(),En(d,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:p.signal}).then(M=>{clearTimeout(R),M.ok?En(d,"TestPingServer: ok",!0,u):En(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(R),En(d,"TestPingServer: error",!1,u)})}function En(o,u,d,p,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),p(d)}catch{}}function Cg(){this.g=new Ws}function Pg(o,u,d){const p=d||"";try{Kt(o,function(R,M){let j=R;h(R)&&(j=Ci(R)),u.push(p+M+"="+encodeURIComponent(j))})}catch(R){throw u.push(p+"type="+encodeURIComponent("_badmap")),R}}function oo(o){this.l=o.Ub||null,this.j=o.eb||!1}N(oo,Pi),oo.prototype.g=function(){return new ao(this.l,this.j)},oo.prototype.i=(function(o){return function(){return o}})({});function ao(o,u){Ue.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(ao,Ue),n=ao.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,zi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ji(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,zi(this)),this.g&&(this.readyState=3,zi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;xu(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function xu(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?ji(this):zi(this),this.readyState==3&&xu(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,ji(this))},n.Qa=function(o){this.g&&(this.response=o,ji(this))},n.ga=function(){this.g&&ji(this)};function ji(o){o.readyState=4,o.l=null,o.j=null,o.v=null,zi(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=u.next();return o.join(`\r
`)};function zi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(ao.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Fu(o){let u="";return H(o,function(d,p){u+=p,u+=":",u+=d,u+=`\r
`}),u}function nc(o,u,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=Fu(d),typeof o=="string"?d!=null&&encodeURIComponent(String(d)):ye(o,u,d))}function Ce(o){Ue.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(Ce,Ue);var kg=/^https?$/i,Ng=["POST","PUT"];n=Ce.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():G.g(),this.v=this.o?Gs(this.o):Gs(G),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(M){Uu(this,M);return}if(o=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var R in p)d.set(R,p[R]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(const M of p.keys())d.set(M,p.get(M));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(M=>M.toLowerCase()=="content-type"),R=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Ng,u,void 0))||p||R||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[M,j]of d)this.g.setRequestHeader(M,j);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Bu(this),this.u=!0,this.g.send(o),this.u=!1}catch(M){Uu(this,M)}};function Uu(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,qu(o),co(o)}function qu(o){o.A||(o.A=!0,qe(o,"complete"),qe(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,qe(this,"complete"),qe(this,"abort"),co(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),co(this,!0)),Ce.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?$u(this):this.bb())},n.bb=function(){$u(this)};function $u(o){if(o.h&&typeof a<"u"&&(!o.v[1]||on(o)!=4||o.Z()!=2)){if(o.u&&on(o)==4)js(o.Ea,0,o);else if(qe(o,"readystatechange"),on(o)==4){o.h=!1;try{const j=o.Z();e:switch(j){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var p;if(p=j===0){var R=String(o.D).match(ir)[1]||null;!R&&c.self&&c.self.location&&(R=c.self.location.protocol.slice(0,-1)),p=!kg.test(R?R.toLowerCase():"")}d=p}if(d)qe(o,"complete"),qe(o,"success");else{o.m=6;try{var M=2<on(o)?o.g.statusText:""}catch{M=""}o.l=M+" ["+o.Z()+"]",qu(o)}}finally{co(o)}}}}function co(o,u){if(o.g){Bu(o);const d=o.g,p=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||qe(o,"ready");try{d.onreadystatechange=p}catch{}}}function Bu(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function on(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<on(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),Za(u)}};function ju(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Dg(o){const u={};o=(o.g&&2<=on(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(F(o[p]))continue;var d=I(o[p]);const R=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const M=u[R]||[];u[R]=M,M.push(d)}T(u,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ki(o,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||u}function zu(o){this.Aa=0,this.i=[],this.j=new B,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ki("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ki("baseRetryDelayMs",5e3,o),this.cb=Ki("retryDelaySeedMs",1e4,o),this.Wa=Ki("forwardChannelMaxRetries",2,o),this.wa=Ki("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Ui(o&&o.concurrentRequestLimit),this.Da=new Cg,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=zu.prototype,n.la=8,n.G=1,n.connect=function(o,u,d,p){Re(0),this.W=o,this.H=u||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.I=Zu(this,null,this.W),uo(this)};function rc(o){if(Ku(o),o.G==3){var u=o.U++,d=sn(o.I);if(ye(d,"SID",o.K),ye(d,"RID",u),ye(d,"TYPE","terminate"),Hi(o,d),u=new Mt(o,o.j,u),u.L=2,u.v=so(sn(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=u.v,d=!0),d||(u.g=eh(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Ur(u)}Xu(o)}function lo(o){o.g&&(sc(o),o.g.cancel(),o.g=null)}function Ku(o){lo(o),o.u&&(c.clearTimeout(o.u),o.u=null),ho(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function uo(o){if(!no(o.h)&&!o.s){o.s=!0;var u=o.Ga;_e||bt(),Xe||(_e(),Xe=!0),Se.add(u,o),o.B=0}}function Vg(o,u){return $e(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=zt(m(o.Ga,o,u),Ju(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const R=new Mt(this,this.j,o);let M=this.o;if(this.S&&(M?(M=_(M),E(M,this.S)):M=this.S),this.m!==null||this.O||(R.H=M,M=null),this.P)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(u+=p,4096<u){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=Wu(this,R,u),d=sn(this.I),ye(d,"RID",o),ye(d,"CVER",22),this.D&&ye(d,"X-HTTP-Session-Id",this.D),Hi(this,d),M&&(this.O?u="headers="+encodeURIComponent(String(Fu(M)))+"&"+u:this.m&&nc(d,this.m,M)),V(this.h,R),this.Ua&&ye(d,"TYPE","init"),this.P?(ye(d,"$req",u),ye(d,"SID","null"),R.T=!0,Mi(R,d,null)):Mi(R,d,u),this.G=2}}else this.G==3&&(o?Hu(this,o):this.i.length==0||no(this.h)||Hu(this))};function Hu(o,u){var d;u?d=u.l:d=o.U++;const p=sn(o.I);ye(p,"SID",o.K),ye(p,"RID",d),ye(p,"AID",o.T),Hi(o,p),o.m&&o.o&&nc(p,o.m,o.o),d=new Mt(o,o.j,d,o.B+1),o.m===null&&(d.H=o.o),u&&(o.i=u.D.concat(o.i)),u=Wu(o,d,1e3),d.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),V(o.h,d),Mi(d,p,u)}function Hi(o,u){o.H&&H(o.H,function(d,p){ye(u,p,d)}),o.l&&Kt({},function(d,p){ye(u,p,d)})}function Wu(o,u,d){d=Math.min(o.i.length,d);var p=o.l?m(o.l.Na,o.l,o):null;e:{var R=o.i;let M=-1;for(;;){const j=["count="+d];M==-1?0<d?(M=R[0].g,j.push("ofs="+M)):M=0:j.push("ofs="+M);let ge=!0;for(let We=0;We<d;We++){let de=R[We].g;const Ze=R[We].map;if(de-=M,0>de)M=Math.max(0,R[We].g-100),ge=!1;else try{Pg(Ze,j,"req"+de+"_")}catch{p&&p(Ze)}}if(ge){p=j.join("&");break e}}}return o=o.i.splice(0,d),u.D=o,p}function Gu(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;_e||bt(),Xe||(_e(),Xe=!0),Se.add(u,o),o.v=0}}function ic(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=zt(m(o.Fa,o),Ju(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Qu(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=zt(m(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Re(10),lo(this),Qu(this))};function sc(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Qu(o){o.g=new Mt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=sn(o.qa);ye(u,"RID","rpc"),ye(u,"SID",o.K),ye(u,"AID",o.T),ye(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ye(u,"TO",o.ja),ye(u,"TYPE","xmlhttp"),Hi(o,u),o.m&&o.o&&nc(u,o.m,o.o),o.L&&(o.g.I=o.L);var d=o.g;o=o.ia,d.L=1,d.v=so(sn(u)),d.m=null,d.P=!0,Zs(d,o)}n.Za=function(){this.C!=null&&(this.C=null,lo(this),ic(this),Re(19))};function ho(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Yu(o,u){var d=null;if(o.g==u){ho(o),sc(o),o.g=null;var p=2}else if(S(o.h,u))d=u.D,O(o.h,u),p=1;else return;if(o.G!=0){if(u.o)if(p==1){d=u.m?u.m.length:0,u=Date.now()-u.F;var R=o.B;p=xr(),qe(p,new ut(p,d)),uo(o)}else Gu(o);else if(R=u.s,R==3||R==0&&0<u.X||!(p==1&&Vg(o,u)||p==2&&ic(o)))switch(d&&0<d.length&&(u=o.h,u.i=u.i.concat(d)),R){case 1:or(o,5);break;case 4:or(o,10);break;case 3:or(o,6);break;default:or(o,2)}}}function Ju(o,u){let d=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(d*=2),d*u}function or(o,u){if(o.j.info("Error code "+u),u==2){var d=m(o.fb,o),p=o.Xa;const R=!p;p=new sr(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ro(p,"https"),so(p),R?Sg(p.toString(),d):Rg(p.toString(),d)}else Re(2);o.G=0,o.l&&o.l.sa(u),Xu(o),Ku(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Re(2)):(this.j.info("Failed to ping google.com"),Re(1))};function Xu(o){if(o.G=0,o.ka=[],o.l){const u=Q(o.h);(u.length!=0||o.i.length!=0)&&(v(o.ka,u),v(o.ka,o.i),o.h.i.length=0,C(o.i),o.i.length=0),o.l.ra()}}function Zu(o,u,d){var p=d instanceof sr?sn(d):new sr(d);if(p.g!="")u&&(p.g=u+"."+p.g),io(p,p.s);else{var R=c.location;p=R.protocol,u=u?u+"."+R.hostname:R.hostname,R=+R.port;var M=new sr(null);p&&ro(M,p),u&&(M.g=u),R&&io(M,R),d&&(M.l=d),p=M}return d=o.D,u=o.ya,d&&u&&ye(p,d,u),ye(p,"VER",o.la),Hi(o,p),p}function eh(o,u,d){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new Ce(new oo({eb:d})):new Ce(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function th(){}n=th.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function fo(){}fo.prototype.g=function(o,u){return new vt(o,u)};function vt(o,u){Ue.call(this),this.g=new zu(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!F(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!F(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new $r(this)}N(vt,Ue),vt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},vt.prototype.close=function(){rc(this.g)},vt.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.u&&(d={},d.__data__=Ci(o),o=d);u.i.push(new tc(u.Ya++,o)),u.G==3&&uo(u)},vt.prototype.N=function(){this.g.l=null,delete this.j,rc(this.g),delete this.g,vt.aa.N.call(this)};function nh(o){ki.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const d in u){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}N(nh,ki);function rh(){Ni.call(this),this.status=1}N(rh,Ni);function $r(o){this.g=o}N($r,th),$r.prototype.ua=function(){qe(this.g,"a")},$r.prototype.ta=function(o){qe(this.g,new nh(o))},$r.prototype.sa=function(o){qe(this.g,new rh)},$r.prototype.ra=function(){qe(this.g,"b")},fo.prototype.createWebChannel=fo.prototype.g,vt.prototype.send=vt.prototype.o,vt.prototype.open=vt.prototype.m,vt.prototype.close=vt.prototype.close,dp=function(){return new fo},hp=function(){return xr()},up=rn,Gc={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},rr.NO_ERROR=0,rr.TIMEOUT=8,rr.HTTP_ERROR=6,Mo=rr,Di.COMPLETE="complete",lp=Di,Qs.EventType=er,er.OPEN="a",er.CLOSE="b",er.ERROR="c",er.MESSAGE="d",Ue.prototype.listen=Ue.prototype.K,Ji=Qs,Ce.prototype.listenOnce=Ce.prototype.L,Ce.prototype.getLastError=Ce.prototype.Ka,Ce.prototype.getLastErrorCode=Ce.prototype.Ba,Ce.prototype.getStatus=Ce.prototype.Z,Ce.prototype.getResponseJson=Ce.prototype.Oa,Ce.prototype.getResponseText=Ce.prototype.oa,Ce.prototype.send=Ce.prototype.ea,Ce.prototype.setWithCredentials=Ce.prototype.Ha,cp=Ce}).apply(typeof yo<"u"?yo:typeof self<"u"?self:typeof window<"u"?window:{});const $h="@firebase/firestore",Bh="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class it{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}it.UNAUTHENTICATED=new it(null),it.GOOGLE_CREDENTIALS=new it("google-credentials-uid"),it.FIRST_PARTY=new it("first-party-uid"),it.MOCK_USER=new it("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let mi="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vr=new ga("@firebase/firestore");function jr(){return vr.logLevel}function W(n,...e){if(vr.logLevel<=ce.DEBUG){const t=e.map(Pl);vr.debug(`Firestore (${mi}): ${n}`,...t)}}function pn(n,...e){if(vr.logLevel<=ce.ERROR){const t=e.map(Pl);vr.error(`Firestore (${mi}): ${n}`,...t)}}function Fn(n,...e){if(vr.logLevel<=ce.WARN){const t=e.map(Pl);vr.warn(`Firestore (${mi}): ${n}`,...t)}}function Pl(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,fp(n,r,t)}function fp(n,e,t){let r=`FIRESTORE (${mi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw pn(r),new Error(r)}function he(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||fp(e,i,r)}function re(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class z extends jt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pp{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class sE{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(it.UNAUTHENTICATED)))}shutdown(){}}class oE{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class aE{constructor(e){this.t=e,this.currentUser=it.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){he(this.o===void 0,42304);let r=this.i;const i=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let s=new Jt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Jt,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const l=s;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{W("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(W("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Jt)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(W("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(he(typeof r.accessToken=="string",31837,{l:r}),new pp(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return he(e===null||typeof e=="string",2055,{h:e}),new it(e)}}class cE{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=it.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class lE{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new cE(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(it.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class jh{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class uE{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,pt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){he(this.o===void 0,3512);const r=s=>{s.error!=null&&W("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,W("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};const i=s=>{W("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):W("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new jh(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(he(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new jh(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hE(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mp(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=hE(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function ae(n,e){return n<e?-1:n>e?1:0}function Qc(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return ae(r,i);{const s=mp(),a=dE(s.encode(zh(n,t)),s.encode(zh(e,t)));return a!==0?a:ae(r,i)}}t+=r>65535?2:1}return ae(n.length,e.length)}function zh(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function dE(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return ae(n[t],e[t]);return ae(n.length,e.length)}function ii(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kh="__name__";class Wt{constructor(e,t,r){t===void 0?t=0:t>e.length&&X(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&X(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Wt.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Wt?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=Wt.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ae(e.length,t.length)}static compareSegments(e,t){const r=Wt.isNumericId(e),i=Wt.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?Wt.extractNumericId(e).compare(Wt.extractNumericId(t)):Qc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return On.fromString(e.substring(4,e.length-2))}}class me extends Wt{construct(e,t,r){return new me(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new z(L.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new me(t)}static emptyPath(){return new me([])}}const fE=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ye extends Wt{construct(e,t,r){return new Ye(e,t,r)}static isValidIdentifier(e){return fE.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ye.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Kh}static keyField(){return new Ye([Kh])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new z(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const c=e[i];if(c==="\\"){if(i+1===e.length)throw new z(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new z(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new z(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ye(t)}static emptyPath(){return new Ye([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y{constructor(e){this.path=e}static fromPath(e){return new Y(me.fromString(e))}static fromName(e){return new Y(me.fromString(e).popFirst(5))}static empty(){return new Y(me.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&me.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return me.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Y(new me(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gp(n,e,t){if(!t)throw new z(L.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function pE(n,e,t,r){if(e===!0&&r===!0)throw new z(L.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Hh(n){if(!Y.isDocumentKey(n))throw new z(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Wh(n){if(Y.isDocumentKey(n))throw new z(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function _p(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ea(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":X(12329,{type:typeof n})}function gt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Ea(n);throw new z(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Me(n,e){const t={typeString:n};return e&&(t.value=e),t}function Ps(n,e){if(!_p(n))throw new z(L.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new z(L.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gh=-62135596800,Qh=1e6;class ve{static now(){return ve.fromMillis(Date.now())}static fromDate(e){return ve.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Qh);return new ve(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Gh)throw new z(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Qh}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ve._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ps(e,ve._jsonSchema))return new ve(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Gh;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ve._jsonSchemaVersion="firestore/timestamp/1.0",ve._jsonSchema={type:Me("string",ve._jsonSchemaVersion),seconds:Me("number"),nanoseconds:Me("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{static fromTimestamp(e){return new Z(e)}static min(){return new Z(new ve(0,0))}static max(){return new Z(new ve(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fs=-1;function mE(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=Z.fromTimestamp(r===1e9?new ve(t+1,0):new ve(t,r));return new Un(i,Y.empty(),e)}function gE(n){return new Un(n.readTime,n.key,fs)}class Un{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new Un(Z.min(),Y.empty(),fs)}static max(){return new Un(Z.max(),Y.empty(),fs)}}function _E(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=Y.comparator(n.documentKey,e.documentKey),t!==0?t:ae(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yE="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class vE{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gi(n){if(n.code!==L.FAILED_PRECONDITION||n.message!==yE)throw n;W("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&X(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new x(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof x?t:x.resolve(t)}catch(t){return x.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):x.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):x.reject(t)}static resolve(e){return new x(((t,r)=>{t(e)}))}static reject(e){return new x(((t,r)=>{r(e)}))}static waitFor(e){return new x(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(l=>r(l)))})),a=!0,s===i&&t()}))}static or(e){let t=x.resolve(!1);for(const r of e)t=t.next((i=>i?x.resolve(i):r()));return t}static forEach(e,t){const r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new x(((r,i)=>{const s=e.length,a=new Array(s);let c=0;for(let l=0;l<s;l++){const h=l;t(e[h]).next((f=>{a[h]=f,++c,c===s&&r(a)}),(f=>i(f)))}}))}static doWhile(e,t){return new x(((r,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}}function wE(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function _i(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ia{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Ia.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nl=-1;function ks(n){return n==null}function Yo(n){return n===0&&1/n==-1/0}function EE(n){return typeof n=="number"&&Number.isInteger(n)&&!Yo(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yp="";function IE(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Yh(e)),e=TE(n.get(t),e);return Yh(e)}function TE(n,e){let t=e;const r=n.length;for(let i=0;i<r;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case yp:t+="";break;default:t+=s}}return t}function Yh(n){return n+yp+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jh(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Wn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function vp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class be{constructor(e,t){this.comparator=e,this.root=t||Qe.EMPTY}insert(e,t){return new be(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Qe.BLACK,null,null))}remove(e){return new be(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Qe.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new vo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new vo(this.root,e,this.comparator,!1)}getReverseIterator(){return new vo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new vo(this.root,e,this.comparator,!0)}}class vo{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Qe{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??Qe.RED,this.left=i??Qe.EMPTY,this.right=s??Qe.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new Qe(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Qe.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return Qe.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Qe.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Qe.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw X(43730,{key:this.key,value:this.value});if(this.right.isRed())throw X(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw X(27949);return e+(this.isRed()?0:1)}}Qe.EMPTY=null,Qe.RED=!0,Qe.BLACK=!1;Qe.EMPTY=new class{constructor(){this.size=0}get key(){throw X(57766)}get value(){throw X(16141)}get color(){throw X(16727)}get left(){throw X(29726)}get right(){throw X(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Qe(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fe{constructor(e){this.comparator=e,this.data=new be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Xh(this.data.getIterator())}getIteratorFrom(e){return new Xh(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof Fe)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Fe(this.comparator);return t.data=e,t}}class Xh{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(e){this.fields=e,e.sort(Ye.comparator)}static empty(){return new It([])}unionWith(e){let t=new Fe(Ye.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new It(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ii(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wp extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new wp("Invalid base64 string: "+s):s}})(e);return new Je(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new Je(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Je.EMPTY_BYTE_STRING=new Je("");const AE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function qn(n){if(he(!!n,39018),typeof n=="string"){let e=0;const t=AE.exec(n);if(he(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Pe(n.seconds),nanos:Pe(n.nanos)}}function Pe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function $n(n){return typeof n=="string"?Je.fromBase64String(n):Je.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ep="server_timestamp",Ip="__type__",Tp="__previous_value__",Ap="__local_write_time__";function Dl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Ip])===null||t===void 0?void 0:t.stringValue)===Ep}function Ta(n){const e=n.mapValue.fields[Tp];return Dl(e)?Ta(e):e}function ps(n){const e=qn(n.mapValue.fields[Ap].timestampValue);return new ve(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bE{constructor(e,t,r,i,s,a,c,l,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=h,this.isUsingEmulator=f}}const Jo="(default)";class ms{constructor(e,t){this.projectId=e,this.database=t||Jo}static empty(){return new ms("","")}get isDefaultDatabase(){return this.database===Jo}isEqual(e){return e instanceof ms&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bp="__type__",SE="__max__",wo={mapValue:{}},Sp="__vector__",Xo="value";function Bn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Dl(n)?4:CE(n)?9007199254740991:RE(n)?10:11:X(28295,{value:n})}function nn(n,e){if(n===e)return!0;const t=Bn(n);if(t!==Bn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ps(n).isEqual(ps(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=qn(i.timestampValue),c=qn(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return $n(i.bytesValue).isEqual($n(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Pe(i.geoPointValue.latitude)===Pe(s.geoPointValue.latitude)&&Pe(i.geoPointValue.longitude)===Pe(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Pe(i.integerValue)===Pe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=Pe(i.doubleValue),c=Pe(s.doubleValue);return a===c?Yo(a)===Yo(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return ii(n.arrayValue.values||[],e.arrayValue.values||[],nn);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Jh(a)!==Jh(c))return!1;for(const l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!nn(a[l],c[l])))return!1;return!0})(n,e);default:return X(52216,{left:n})}}function gs(n,e){return(n.values||[]).find((t=>nn(t,e)))!==void 0}function si(n,e){if(n===e)return 0;const t=Bn(n),r=Bn(e);if(t!==r)return ae(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ae(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const c=Pe(s.integerValue||s.doubleValue),l=Pe(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Zh(n.timestampValue,e.timestampValue);case 4:return Zh(ps(n),ps(e));case 5:return Qc(n.stringValue,e.stringValue);case 6:return(function(s,a){const c=$n(s),l=$n(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const c=s.split("/"),l=a.split("/");for(let h=0;h<c.length&&h<l.length;h++){const f=ae(c[h],l[h]);if(f!==0)return f}return ae(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const c=ae(Pe(s.latitude),Pe(a.latitude));return c!==0?c:ae(Pe(s.longitude),Pe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return ed(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var c,l,h,f;const g=s.fields||{},m=a.fields||{},P=(c=g[Xo])===null||c===void 0?void 0:c.arrayValue,N=(l=m[Xo])===null||l===void 0?void 0:l.arrayValue,C=ae(((h=P==null?void 0:P.values)===null||h===void 0?void 0:h.length)||0,((f=N==null?void 0:N.values)===null||f===void 0?void 0:f.length)||0);return C!==0?C:ed(P,N)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===wo.mapValue&&a===wo.mapValue)return 0;if(s===wo.mapValue)return 1;if(a===wo.mapValue)return-1;const c=s.fields||{},l=Object.keys(c),h=a.fields||{},f=Object.keys(h);l.sort(),f.sort();for(let g=0;g<l.length&&g<f.length;++g){const m=Qc(l[g],f[g]);if(m!==0)return m;const P=si(c[l[g]],h[f[g]]);if(P!==0)return P}return ae(l.length,f.length)})(n.mapValue,e.mapValue);default:throw X(23264,{le:t})}}function Zh(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ae(n,e);const t=qn(n),r=qn(e),i=ae(t.seconds,r.seconds);return i!==0?i:ae(t.nanos,r.nanos)}function ed(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=si(t[i],r[i]);if(s)return s}return ae(t.length,r.length)}function oi(n){return Yc(n)}function Yc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=qn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return $n(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return Y.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(const s of t.values||[])i?i=!1:r+=",",r+=Yc(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const a of r)s?s=!1:i+=",",i+=`${a}:${Yc(t.fields[a])}`;return i+"}"})(n.mapValue):X(61005,{value:n})}function Lo(n){switch(Bn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Ta(n);return e?16+Lo(e):16;case 5:return 2*n.stringValue.length;case 6:return $n(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Lo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Wn(r.fields,((s,a)=>{i+=s.length+Lo(a)})),i})(n.mapValue);default:throw X(13486,{value:n})}}function td(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Jc(n){return!!n&&"integerValue"in n}function Vl(n){return!!n&&"arrayValue"in n}function nd(n){return!!n&&"nullValue"in n}function rd(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function xo(n){return!!n&&"mapValue"in n}function RE(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[bp])===null||t===void 0?void 0:t.stringValue)===Sp}function is(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Wn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=is(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=is(n.arrayValue.values[t]);return e}return Object.assign({},n)}function CE(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===SE}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ct{constructor(e){this.value=e}static empty(){return new ct({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!xo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=is(t)}setAll(e){let t=Ye.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=is(a):i.push(c.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());xo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return nn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];xo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Wn(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new ct(is(this.value))}}function Rp(n){const e=[];return Wn(n.fields,((t,r)=>{const i=new Ye([t]);if(xo(r)){const s=Rp(r.mapValue).fields;if(s.length===0)e.push(i);else for(const a of s)e.push(i.child(a))}else e.push(i)})),new It(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ze{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new ze(e,0,Z.min(),Z.min(),Z.min(),ct.empty(),0)}static newFoundDocument(e,t,r,i){return new ze(e,1,t,Z.min(),r,i,0)}static newNoDocument(e,t){return new ze(e,2,t,Z.min(),Z.min(),ct.empty(),0)}static newUnknownDocument(e,t){return new ze(e,3,t,Z.min(),Z.min(),ct.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Z.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ct.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ct.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Z.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ze&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ze(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zo{constructor(e,t){this.position=e,this.inclusive=t}}function id(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){const s=e[i],a=n.position[i];if(s.field.isKeyField()?r=Y.comparator(Y.fromName(a.referenceValue),t.key):r=si(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function sd(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!nn(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _s{constructor(e,t="asc"){this.field=e,this.dir=t}}function PE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cp{}class Oe extends Cp{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new NE(e,t,r):t==="array-contains"?new OE(e,r):t==="in"?new ME(e,r):t==="not-in"?new LE(e,r):t==="array-contains-any"?new xE(e,r):new Oe(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new DE(e,r):new VE(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(si(t,this.value)):t!==null&&Bn(this.value)===Bn(t)&&this.matchesComparison(si(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return X(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Bt extends Cp{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new Bt(e,t)}matches(e){return Pp(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Pp(n){return n.op==="and"}function kp(n){return kE(n)&&Pp(n)}function kE(n){for(const e of n.filters)if(e instanceof Bt)return!1;return!0}function Xc(n){if(n instanceof Oe)return n.field.canonicalString()+n.op.toString()+oi(n.value);if(kp(n))return n.filters.map((e=>Xc(e))).join(",");{const e=n.filters.map((t=>Xc(t))).join(",");return`${n.op}(${e})`}}function Np(n,e){return n instanceof Oe?(function(r,i){return i instanceof Oe&&r.op===i.op&&r.field.isEqual(i.field)&&nn(r.value,i.value)})(n,e):n instanceof Bt?(function(r,i){return i instanceof Bt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Np(a,i.filters[c])),!0):!1})(n,e):void X(19439)}function Dp(n){return n instanceof Oe?(function(t){return`${t.field.canonicalString()} ${t.op} ${oi(t.value)}`})(n):n instanceof Bt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Dp).join(" ,")+"}"})(n):"Filter"}class NE extends Oe{constructor(e,t,r){super(e,t,r),this.key=Y.fromName(r.referenceValue)}matches(e){const t=Y.comparator(e.key,this.key);return this.matchesComparison(t)}}class DE extends Oe{constructor(e,t){super(e,"in",t),this.keys=Vp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class VE extends Oe{constructor(e,t){super(e,"not-in",t),this.keys=Vp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Vp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>Y.fromName(r.referenceValue)))}class OE extends Oe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Vl(t)&&gs(t.arrayValue,this.value)}}class ME extends Oe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&gs(this.value.arrayValue,t)}}class LE extends Oe{constructor(e,t){super(e,"not-in",t)}matches(e){if(gs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!gs(this.value.arrayValue,t)}}class xE extends Oe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Vl(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>gs(this.value.arrayValue,r)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FE{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Pe=null}}function od(n,e=null,t=[],r=[],i=null,s=null,a=null){return new FE(n,e,t,r,i,s,a)}function Ol(n){const e=re(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Xc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),ks(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>oi(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>oi(r))).join(",")),e.Pe=t}return e.Pe}function Ml(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!PE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Np(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!sd(n.startAt,e.startAt)&&sd(n.endAt,e.endAt)}function Zc(n){return Y.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yi{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function UE(n,e,t,r,i,s,a,c){return new yi(n,e,t,r,i,s,a,c)}function Aa(n){return new yi(n)}function ad(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Op(n){return n.collectionGroup!==null}function ss(n){const e=re(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Fe(Ye.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new _s(s,r))})),t.has(Ye.keyField().canonicalString())||e.Te.push(new _s(Ye.keyField(),r))}return e.Te}function Xt(n){const e=re(n);return e.Ie||(e.Ie=qE(e,ss(n))),e.Ie}function qE(n,e){if(n.limitType==="F")return od(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new _s(i.field,s)}));const t=n.endAt?new Zo(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Zo(n.startAt.position,n.startAt.inclusive):null;return od(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function el(n,e){const t=n.filters.concat([e]);return new yi(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ea(n,e,t){return new yi(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function ba(n,e){return Ml(Xt(n),Xt(e))&&n.limitType===e.limitType}function Mp(n){return`${Ol(Xt(n))}|lt:${n.limitType}`}function zr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Dp(i))).join(", ")}]`),ks(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>oi(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>oi(i))).join(",")),`Target(${r})`})(Xt(n))}; limitType=${n.limitType})`}function Sa(n,e){return e.isFoundDocument()&&(function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):Y.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(const s of ss(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,l){const h=id(a,c,l);return a.inclusive?h<=0:h<0})(r.startAt,ss(r),i)||r.endAt&&!(function(a,c,l){const h=id(a,c,l);return a.inclusive?h>=0:h>0})(r.endAt,ss(r),i))})(n,e)}function $E(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Lp(n){return(e,t)=>{let r=!1;for(const i of ss(n)){const s=BE(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function BE(n,e,t){const r=n.field.isKeyField()?Y.comparator(e.key,t.key):(function(s,a,c){const l=a.data.field(s),h=c.data.field(s);return l!==null&&h!==null?si(l,h):X(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return X(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pr{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Wn(this.inner,((t,r)=>{for(const[i,s]of r)e(i,s)}))}isEmpty(){return vp(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jE=new be(Y.comparator);function mn(){return jE}const xp=new be(Y.comparator);function Xi(...n){let e=xp;for(const t of n)e=e.insert(t.key,t);return e}function Fp(n){let e=xp;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function ur(){return os()}function Up(){return os()}function os(){return new Pr((n=>n.toString()),((n,e)=>n.isEqual(e)))}const zE=new be(Y.comparator),KE=new Fe(Y.comparator);function le(...n){let e=KE;for(const t of n)e=e.add(t);return e}const HE=new Fe(ae);function WE(){return HE}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ll(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Yo(e)?"-0":e}}function qp(n){return{integerValue:""+n}}function GE(n,e){return EE(e)?qp(e):Ll(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ra{constructor(){this._=void 0}}function QE(n,e,t){return n instanceof ys?(function(i,s){const a={fields:{[Ip]:{stringValue:Ep},[Ap]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Dl(s)&&(s=Ta(s)),s&&(a.fields[Tp]=s),{mapValue:a}})(t,e):n instanceof vs?Bp(n,e):n instanceof ws?jp(n,e):(function(i,s){const a=$p(i,s),c=cd(a)+cd(i.Ee);return Jc(a)&&Jc(i.Ee)?qp(c):Ll(i.serializer,c)})(n,e)}function YE(n,e,t){return n instanceof vs?Bp(n,e):n instanceof ws?jp(n,e):t}function $p(n,e){return n instanceof ta?(function(r){return Jc(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}class ys extends Ra{}class vs extends Ra{constructor(e){super(),this.elements=e}}function Bp(n,e){const t=zp(e);for(const r of n.elements)t.some((i=>nn(i,r)))||t.push(r);return{arrayValue:{values:t}}}class ws extends Ra{constructor(e){super(),this.elements=e}}function jp(n,e){let t=zp(e);for(const r of n.elements)t=t.filter((i=>!nn(i,r)));return{arrayValue:{values:t}}}class ta extends Ra{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function cd(n){return Pe(n.integerValue||n.doubleValue)}function zp(n){return Vl(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JE{constructor(e,t){this.field=e,this.transform=t}}function XE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof vs&&i instanceof vs||r instanceof ws&&i instanceof ws?ii(r.elements,i.elements,nn):r instanceof ta&&i instanceof ta?nn(r.Ee,i.Ee):r instanceof ys&&i instanceof ys})(n.transform,e.transform)}class ZE{constructor(e,t){this.version=e,this.transformResults=t}}class Ke{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ke}static exists(e){return new Ke(void 0,e)}static updateTime(e){return new Ke(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Fo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ca{}function Kp(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Pa(n.key,Ke.none()):new Ns(n.key,n.data,Ke.none());{const t=n.data,r=ct.empty();let i=new Fe(Ye.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Gn(n.key,r,new It(i.toArray()),Ke.none())}}function e0(n,e,t){n instanceof Ns?(function(i,s,a){const c=i.value.clone(),l=ud(i.fieldTransforms,s,a.transformResults);c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Gn?(function(i,s,a){if(!Fo(i.precondition,s))return void s.convertToUnknownDocument(a.version);const c=ud(i.fieldTransforms,s,a.transformResults),l=s.data;l.setAll(Hp(i)),l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function as(n,e,t,r){return n instanceof Ns?(function(s,a,c,l){if(!Fo(s.precondition,a))return c;const h=s.value.clone(),f=hd(s.fieldTransforms,l,a);return h.setAll(f),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof Gn?(function(s,a,c,l){if(!Fo(s.precondition,a))return c;const h=hd(s.fieldTransforms,l,a),f=a.data;return f.setAll(Hp(s)),f.setAll(h),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((g=>g.field)))})(n,e,t,r):(function(s,a,c){return Fo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function t0(n,e){let t=null;for(const r of n.fieldTransforms){const i=e.data.field(r.field),s=$p(r.transform,i||null);s!=null&&(t===null&&(t=ct.empty()),t.set(r.field,s))}return t||null}function ld(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ii(r,i,((s,a)=>XE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Ns extends Ca{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Gn extends Ca{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function Hp(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function ud(n,e,t){const r=new Map;he(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,YE(a,c,t[i]))}return r}function hd(n,e,t){const r=new Map;for(const i of n){const s=i.transform,a=t.data.field(i.field);r.set(i.field,QE(s,a,e))}return r}class Pa extends Ca{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Wp extends Ca{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n0{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&e0(s,e,r[i])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=as(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=as(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Up();return this.mutations.forEach((i=>{const s=e.get(i.key),a=s.overlayedDocument;let c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;const l=Kp(a,c);l!==null&&r.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(Z.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),le())}isEqual(e){return this.batchId===e.batchId&&ii(this.mutations,e.mutations,((t,r)=>ld(t,r)))&&ii(this.baseMutations,e.baseMutations,((t,r)=>ld(t,r)))}}class xl{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){he(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=(function(){return zE})();const s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new xl(e,t,r,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r0{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i0{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ve,ue;function Gp(n){switch(n){case L.OK:return X(64938);case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0;default:return X(15467,{code:n})}}function Qp(n){if(n===void 0)return pn("GRPC error has no .code"),L.UNKNOWN;switch(n){case Ve.OK:return L.OK;case Ve.CANCELLED:return L.CANCELLED;case Ve.UNKNOWN:return L.UNKNOWN;case Ve.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case Ve.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case Ve.INTERNAL:return L.INTERNAL;case Ve.UNAVAILABLE:return L.UNAVAILABLE;case Ve.UNAUTHENTICATED:return L.UNAUTHENTICATED;case Ve.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case Ve.NOT_FOUND:return L.NOT_FOUND;case Ve.ALREADY_EXISTS:return L.ALREADY_EXISTS;case Ve.PERMISSION_DENIED:return L.PERMISSION_DENIED;case Ve.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case Ve.ABORTED:return L.ABORTED;case Ve.OUT_OF_RANGE:return L.OUT_OF_RANGE;case Ve.UNIMPLEMENTED:return L.UNIMPLEMENTED;case Ve.DATA_LOSS:return L.DATA_LOSS;default:return X(39323,{code:n})}}(ue=Ve||(Ve={}))[ue.OK=0]="OK",ue[ue.CANCELLED=1]="CANCELLED",ue[ue.UNKNOWN=2]="UNKNOWN",ue[ue.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ue[ue.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ue[ue.NOT_FOUND=5]="NOT_FOUND",ue[ue.ALREADY_EXISTS=6]="ALREADY_EXISTS",ue[ue.PERMISSION_DENIED=7]="PERMISSION_DENIED",ue[ue.UNAUTHENTICATED=16]="UNAUTHENTICATED",ue[ue.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ue[ue.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ue[ue.ABORTED=10]="ABORTED",ue[ue.OUT_OF_RANGE=11]="OUT_OF_RANGE",ue[ue.UNIMPLEMENTED=12]="UNIMPLEMENTED",ue[ue.INTERNAL=13]="INTERNAL",ue[ue.UNAVAILABLE=14]="UNAVAILABLE",ue[ue.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s0=new On([4294967295,4294967295],0);function dd(n){const e=mp().encode(n),t=new ap;return t.update(e),new Uint8Array(t.digest())}function fd(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new On([t,r],0),new On([i,s],0)]}class Fl{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Zi(`Invalid padding: ${t}`);if(r<0)throw new Zi(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Zi(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Zi(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=On.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(On.fromNumber(r)));return i.compare(s0)===1&&(i=new On([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=dd(e),[r,i]=fd(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new Fl(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;const t=dd(e),[r,i]=fd(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class Zi extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ka{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const i=new Map;return i.set(e,Ds.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new ka(Z.min(),i,new be(ae),mn(),le())}}class Ds{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Ds(r,t,le(),le(),le())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uo{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}}class Yp{constructor(e,t){this.targetId=e,this.De=t}}class Jp{constructor(e,t,r=Je.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}}class pd{constructor(){this.ve=0,this.Ce=md(),this.Fe=Je.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=le(),t=le(),r=le();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:X(38017,{changeType:s})}})),new Ds(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=md()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,he(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class o0{constructor(e){this.We=e,this.Ge=new Map,this.ze=mn(),this.je=Eo(),this.Je=Eo(),this.He=new be(ae)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:X(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,r=e.De.count,i=this.st(t);if(i){const s=i.target;if(Zc(s))if(r===0){const a=new Y(s.path);this.Xe(t,a,ze.newNoDocument(a,Z.min()))}else he(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);const h=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t;let a,c;try{a=$n(r).toUint8Array()}catch(l){if(l instanceof wp)return Fn("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Fl(a,i,s)}catch(l){return Fn(l instanceof Zi?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let i=0;return r.forEach((s=>{const a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((s,a)=>{const c=this.st(a);if(c){if(s.current&&Zc(c.target)){const l=new Y(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,ze.newNoDocument(l,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=le();this.Je.forEach(((s,a)=>{let c=!0;a.forEachWhile((l=>{const h=this.st(l);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));const i=new ka(e,t,this.He,this.ze,r);return this.ze=mn(),this.je=Eo(),this.Je=Eo(),this.He=new be(ae),i}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new pd,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Fe(ae),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Fe(ae),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||W("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new pd),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Eo(){return new be(Y.comparator)}function md(){return new be(Y.comparator)}const a0={asc:"ASCENDING",desc:"DESCENDING"},c0={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},l0={and:"AND",or:"OR"};class u0{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function tl(n,e){return n.useProto3Json||ks(e)?e:{value:e}}function na(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Xp(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function h0(n,e){return na(n,e.toTimestamp())}function Tt(n){return he(!!n,49232),Z.fromTimestamp((function(t){const r=qn(t);return new ve(r.seconds,r.nanos)})(n))}function Ul(n,e){return nl(n,e).canonicalString()}function nl(n,e){const t=(function(i){return new me(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Zp(n){const e=me.fromString(n);return he(sm(e),10190,{key:e.toString()}),e}function ra(n,e){return Ul(n.databaseId,e.path)}function cs(n,e){const t=Zp(e);if(t.get(1)!==n.databaseId.projectId)throw new z(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new Y(tm(t))}function em(n,e){return Ul(n.databaseId,e)}function d0(n){const e=Zp(n);return e.length===4?me.emptyPath():tm(e)}function rl(n){return new me(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function tm(n){return he(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function gd(n,e,t){return{name:ra(n,e),fields:t.value.mapValue.fields}}function f0(n,e){return"found"in e?(function(r,i){he(!!i.found,43571),i.found.name,i.found.updateTime;const s=cs(r,i.found.name),a=Tt(i.found.updateTime),c=i.found.createTime?Tt(i.found.createTime):Z.min(),l=new ct({mapValue:{fields:i.found.fields}});return ze.newFoundDocument(s,a,c,l)})(n,e):"missing"in e?(function(r,i){he(!!i.missing,3894),he(!!i.readTime,22933);const s=cs(r,i.missing),a=Tt(i.readTime);return ze.newNoDocument(s,a)})(n,e):X(7234,{result:e})}function p0(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:X(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,f){return h.useProto3Json?(he(f===void 0||typeof f=="string",58123),Je.fromBase64String(f||"")):(he(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Je.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){const f=h.code===void 0?L.UNKNOWN:Qp(h.code);return new z(f,h.message||"")})(a);t=new Jp(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=cs(n,r.document.name),s=Tt(r.document.updateTime),a=r.document.createTime?Tt(r.document.createTime):Z.min(),c=new ct({mapValue:{fields:r.document.fields}}),l=ze.newFoundDocument(i,s,a,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new Uo(h,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=cs(n,r.document),s=r.readTime?Tt(r.readTime):Z.min(),a=ze.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Uo([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=cs(n,r.document),s=r.removedTargetIds||[];t=new Uo([],s,i,null)}else{if(!("filter"in e))return X(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,a=new i0(i,s),c=r.targetId;t=new Yp(c,a)}}return t}function nm(n,e){let t;if(e instanceof Ns)t={update:gd(n,e.key,e.value)};else if(e instanceof Pa)t={delete:ra(n,e.key)};else if(e instanceof Gn)t={update:gd(n,e.key,e.data),updateMask:T0(e.fieldMask)};else{if(!(e instanceof Wp))return X(16599,{Rt:e.type});t={verify:ra(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const c=a.transform;if(c instanceof ys)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof vs)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof ws)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ta)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw X(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:h0(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:X(27497)})(n,e.precondition)),t}function m0(n,e){return n&&n.length>0?(he(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?Tt(i.updateTime):Tt(s);return a.isEqual(Z.min())&&(a=Tt(s)),new ZE(a,i.transformResults||[])})(t,e)))):[]}function g0(n,e){return{documents:[em(n,e.path)]}}function _0(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=em(n,i);const s=(function(h){if(h.length!==0)return im(Bt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(h){if(h.length!==0)return h.map((f=>(function(m){return{field:Kr(m.field),direction:w0(m.dir)}})(f)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const c=tl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function y0(n){let e=d0(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let i=null;if(r>0){he(r===1,65062);const f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=(function(g){const m=rm(g);return m instanceof Bt&&kp(m)?m.getFilters():[m]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((m=>(function(N){return new _s(Hr(N.field),(function(v){switch(v){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(N.direction))})(m)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let m;return m=typeof g=="object"?g.value:g,ks(m)?null:m})(t.limit));let l=null;t.startAt&&(l=(function(g){const m=!!g.before,P=g.values||[];return new Zo(P,m)})(t.startAt));let h=null;return t.endAt&&(h=(function(g){const m=!g.before,P=g.values||[];return new Zo(P,m)})(t.endAt)),UE(e,i,a,s,c,"F",l,h)}function v0(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return X(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function rm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Hr(t.unaryFilter.field);return Oe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Hr(t.unaryFilter.field);return Oe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Hr(t.unaryFilter.field);return Oe.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Hr(t.unaryFilter.field);return Oe.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return X(61313);default:return X(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Oe.create(Hr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return X(58110);default:return X(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Bt.create(t.compositeFilter.filters.map((r=>rm(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return X(1026)}})(t.compositeFilter.op))})(n):X(30097,{filter:n})}function w0(n){return a0[n]}function E0(n){return c0[n]}function I0(n){return l0[n]}function Kr(n){return{fieldPath:n.canonicalString()}}function Hr(n){return Ye.fromServerFormat(n.fieldPath)}function im(n){return n instanceof Oe?(function(t){if(t.op==="=="){if(rd(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NAN"}};if(nd(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(rd(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NOT_NAN"}};if(nd(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Kr(t.field),op:E0(t.op),value:t.value}}})(n):n instanceof Bt?(function(t){const r=t.getFilters().map((i=>im(i)));return r.length===1?r[0]:{compositeFilter:{op:I0(t.op),filters:r}}})(n):X(54877,{filter:n})}function T0(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function sm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn{constructor(e,t,r,i,s=Z.min(),a=Z.min(),c=Je.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new kn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new kn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new kn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new kn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A0{constructor(e){this.gt=e}}function b0(n){const e=y0({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ea(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class S0{constructor(){this.Dn=new R0}addToCollectionParentIndex(e,t){return this.Dn.add(t),x.resolve()}getCollectionParents(e,t){return x.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return x.resolve()}deleteFieldIndex(e,t){return x.resolve()}deleteAllFieldIndexes(e){return x.resolve()}createTargetIndexes(e,t){return x.resolve()}getDocumentsMatchingTarget(e,t){return x.resolve(null)}getIndexType(e,t){return x.resolve(0)}getFieldIndexes(e,t){return x.resolve([])}getNextCollectionGroupToUpdate(e){return x.resolve(null)}getMinOffset(e,t){return x.resolve(Un.min())}getMinOffsetFromCollectionGroup(e,t){return x.resolve(Un.min())}updateCollectionGroup(e,t,r){return x.resolve()}updateIndexEntries(e,t){return x.resolve()}}class R0{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Fe(me.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Fe(me.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _d={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},om=41943040;class ft{static withCacheSize(e){return new ft(e,ft.DEFAULT_COLLECTION_PERCENTILE,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ft.DEFAULT_COLLECTION_PERCENTILE=10,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ft.DEFAULT=new ft(om,ft.DEFAULT_COLLECTION_PERCENTILE,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ft.DISABLED=new ft(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ai{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new ai(0)}static ur(){return new ai(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yd="LruGarbageCollector",C0=1048576;function vd([n,e],[t,r]){const i=ae(n,t);return i===0?ae(e,r):i}class P0{constructor(e){this.Tr=e,this.buffer=new Fe(vd),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();vd(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class k0{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){W(yd,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){_i(t)?W(yd,"Ignoring IndexedDB error during garbage collection: ",t):await gi(t)}await this.Rr(3e5)}))}}class N0{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return x.resolve(Ia.ue);const r=new P0(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(W("LruGarbageCollector","Garbage collection skipped; disabled"),x.resolve(_d)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(W("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),_d):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,c,l,h;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(W("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(r=g,c=Date.now(),this.removeTargets(e,r,t)))).next((g=>(s=g,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((g=>(h=Date.now(),jr()<=ce.DEBUG&&W("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(l-c)+`ms
	Removed ${g} documents in `+(h-l)+`ms
Total Duration: ${h-f}ms`),x.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:g}))))}}function D0(n,e){return new N0(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V0{constructor(){this.changes=new Pr((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ze.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?x.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O0{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M0{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&as(r.mutation,i,It.empty(),ve.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,le()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=le()){const i=ur();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=Xi();return s.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=ur();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,le())))}populateOverlays(e,t,r){const i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=mn();const a=os(),c=(function(){return os()})();return t.forEach(((l,h)=>{const f=r.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof Gn)?s=s.insert(h.key,h):f!==void 0?(a.set(h.key,f.mutation.getFieldMask()),as(f.mutation,h,f.mutation.getFieldMask(),ve.now())):a.set(h.key,It.empty())})),this.recalculateAndSaveOverlays(e,s).next((l=>(l.forEach(((h,f)=>a.set(h,f))),t.forEach(((h,f)=>{var g;return c.set(h,new O0(f,(g=a.get(h))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=os();let i=new be(((a,c)=>a-c)),s=le();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const c of a)c.keys().forEach((l=>{const h=t.get(l);if(h===null)return;let f=r.get(l)||It.empty();f=c.applyToLocalView(h,f),r.set(l,f);const g=(i.get(c.batchId)||le()).add(l);i=i.insert(c.batchId,g)}))})).next((()=>{const a=[],c=i.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),h=l.key,f=l.value,g=Up();f.forEach((m=>{if(!s.has(m)){const P=Kp(t.get(m),r.get(m));P!==null&&g.set(m,P),s=s.add(m)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,g))}return x.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return Y.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Op(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{const a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):x.resolve(ur());let c=fs,l=s;return a.next((h=>x.forEach(h,((f,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),s.get(f)?x.resolve():this.remoteDocumentCache.getEntry(e,f).next((m=>{l=l.insert(f,m)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,l,h,le()))).next((f=>({batchId:c,changes:Fp(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new Y(t)).next((r=>{let i=Xi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){const s=t.collectionGroup;let a=Xi();return this.indexManager.getCollectionParents(e,s).next((c=>x.forEach(c,(l=>{const h=(function(g,m){return new yi(m,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,l.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((f=>{f.forEach(((g,m)=>{a=a.insert(g,m)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((l,h)=>{const f=h.getKey();a.get(f)===null&&(a=a.insert(f,ze.newInvalidDocument(f)))}));let c=Xi();return a.forEach(((l,h)=>{const f=s.get(l);f!==void 0&&as(f.mutation,h,It.empty(),ve.now()),Sa(t,h)&&(c=c.insert(l,h))})),c}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L0{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return x.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Tt(i.createTime)}})(t)),x.resolve()}getNamedQuery(e,t){return x.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:b0(i.bundledQuery),readTime:Tt(i.readTime)}})(t)),x.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x0{constructor(){this.overlays=new be(Y.comparator),this.kr=new Map}getOverlay(e,t){return x.resolve(this.overlays.get(t))}getOverlays(e,t){const r=ur();return x.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),x.resolve()}removeOverlaysForBatchId(e,t,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),x.resolve()}getOverlaysForCollection(e,t,r){const i=ur(),s=t.length+1,a=new Y(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const l=c.getNext().value,h=l.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return x.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new be(((h,f)=>h-f));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=s.get(h.largestBatchId);f===null&&(f=ur(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}const c=ur(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((h,f)=>c.set(h,f))),!(c.size()>=i)););return x.resolve(c)}wt(e,t,r){const i=this.overlays.get(r.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new r0(t,r));let s=this.kr.get(t);s===void 0&&(s=le(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F0{constructor(){this.sessionToken=Je.EMPTY_BYTE_STRING}getSessionToken(e){return x.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,x.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(){this.qr=new Fe(je.Qr),this.$r=new Fe(je.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new je(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new je(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new Y(new me([])),r=new je(t,e),i=new je(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new Y(new me([])),r=new je(t,e),i=new je(t,e+1);let s=le();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){const t=new je(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class je{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return Y.comparator(e.key,t.key)||ae(e.Hr,t.Hr)}static Ur(e,t){return ae(e.Hr,t.Hr)||Y.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Fe(je.Qr)}checkEmpty(e){return x.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new n0(s,t,r,i);this.mutationQueue.push(a);for(const c of i)this.Yr=this.Yr.add(new je(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return x.resolve(a)}lookupMutationBatch(e,t){return x.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,i=this.Xr(r),s=i<0?0:i;return x.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return x.resolve(this.mutationQueue.length===0?Nl:this.er-1)}getAllMutationBatches(e){return x.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new je(t,0),i=new je(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{const c=this.Zr(a.Hr);s.push(c)})),x.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Fe(ae);return t.forEach((i=>{const s=new je(i,0),a=new je(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(c=>{r=r.add(c.Hr)}))})),x.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,i=r.length+1;let s=r;Y.isDocumentKey(s)||(s=s.child(""));const a=new je(new Y(s),0);let c=new Fe(ae);return this.Yr.forEachWhile((l=>{const h=l.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(l.Hr)),!0)}),a),x.resolve(this.ei(c))}ei(e){const t=[];return e.forEach((r=>{const i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){he(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return x.forEach(t.mutations,(i=>{const s=new je(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new je(t,0),i=this.Yr.firstAfterOrEqual(r);return x.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,x.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q0{constructor(e){this.ni=e,this.docs=(function(){return new be(Y.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return x.resolve(r?r.document.mutableCopy():ze.newInvalidDocument(t))}getEntries(e,t){let r=mn();return t.forEach((i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():ze.newInvalidDocument(i))})),x.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=mn();const a=t.path,c=new Y(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:h,value:{document:f}}=l.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||_E(gE(f),r)<=0||(i.has(f.key)||Sa(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return x.resolve(s)}getAllFromCollectionGroup(e,t,r,i){X(9500)}ri(e,t){return x.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new $0(this)}getSize(e){return x.resolve(this.size)}}class $0 extends V0{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),x.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B0{constructor(e){this.persistence=e,this.ii=new Pr((t=>Ol(t)),Ml),this.lastRemoteSnapshotVersion=Z.min(),this.highestTargetId=0,this.si=0,this.oi=new ql,this.targetCount=0,this._i=ai.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),x.resolve()}getLastRemoteSnapshotVersion(e){return x.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return x.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),x.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),x.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new ai(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,x.resolve()}updateTargetData(e,t){return this.hr(t),x.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,x.resolve()}removeTargets(e,t,r){let i=0;const s=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),x.waitFor(s).next((()=>i))}getTargetCount(e){return x.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return x.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),x.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),x.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),x.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return x.resolve(r)}containsKey(e,t){return x.resolve(this.oi.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class am{constructor(e,t){this.ai={},this.overlays={},this.ui=new Ia(0),this.ci=!1,this.ci=!0,this.li=new F0,this.referenceDelegate=e(this),this.hi=new B0(this),this.indexManager=new S0,this.remoteDocumentCache=(function(i){return new q0(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new A0(t),this.Ti=new L0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new x0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new U0(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){W("MemoryPersistence","Starting transaction:",e);const i=new j0(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return x.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class j0 extends vE{constructor(e){super(),this.currentSequenceNumber=e}}class $l{constructor(e){this.persistence=e,this.Ai=new ql,this.Ri=null}static Vi(e){return new $l(e)}get mi(){if(this.Ri)return this.Ri;throw X(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),x.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),x.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),x.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return x.forEach(this.mi,(r=>{const i=Y.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,Z.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return x.or([()=>x.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class ia{constructor(e,t){this.persistence=e,this.gi=new Pr((r=>IE(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=D0(this,t)}static Vi(e,t){return new ia(e,t)}Ii(){}di(e){return x.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return x.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?x.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(r++,s.removeEntry(a,Z.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),x.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),x.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),x.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),x.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Lo(e.data.value)),t}Sr(e,t,r){return x.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return x.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bl{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=le(),i=le();for(const s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new Bl(e,t.fromCache,r,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K0{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return T_()?8:wE(ot())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){const s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;const a=new z0;return this.ws(e,t,a).next((c=>{if(s.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(jr()<=ce.DEBUG&&W("QueryEngine","SDK will not create cache indexes for query:",zr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),x.resolve()):(jr()<=ce.DEBUG&&W("QueryEngine","Query:",zr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(jr()<=ce.DEBUG&&W("QueryEngine","The SDK decides to create cache indexes for query:",zr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Xt(t))):x.resolve())}ps(e,t){if(ad(t))return x.resolve(null);let r=Xt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=ea(t,null,"F"),r=Xt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{const a=le(...s);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const h=this.bs(t,c);return this.Ds(t,h,a,l.readTime)?this.ps(e,ea(t,null,"F")):this.vs(e,h,t,l)}))))})))))}ys(e,t,r,i){return ad(t)||i.isEqual(Z.min())?x.resolve(null):this.gs.getDocuments(e,r).next((s=>{const a=this.bs(t,s);return this.Ds(t,a,r,i)?x.resolve(null):(jr()<=ce.DEBUG&&W("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),zr(t)),this.vs(e,a,t,mE(i,fs)).next((c=>c)))}))}bs(e,t){let r=new Fe(Lp(e));return t.forEach(((i,s)=>{Sa(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return jr()<=ce.DEBUG&&W("QueryEngine","Using full collection scan to execute query:",zr(t)),this.gs.getDocumentsMatchingQuery(e,t,Un.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jl="LocalStore",H0=3e8;class W0{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new be(ae),this.Ms=new Pr((s=>Ol(s)),Ml),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new M0(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function G0(n,e,t,r){return new W0(n,e,t,r)}async function cm(n,e){const t=re(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{const a=[],c=[];let l=le();for(const h of i){a.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}for(const h of s){c.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function Q0(n,e){const t=re(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,h,f){const g=h.batch,m=g.keys();let P=x.resolve();return m.forEach((N=>{P=P.next((()=>f.getEntry(l,N))).next((C=>{const v=h.docVersions.get(N);he(v!==null,48541),C.version.compareTo(v)<0&&(g.applyToRemoteDocument(C,h),C.isValidDocument()&&(C.setReadTime(h.commitVersion),f.addEntry(C)))}))})),P.next((()=>c.mutationQueue.removeMutationBatch(l,g)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=le();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(l=l.add(c.batch.mutations[h].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function lm(n){const e=re(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Y0(n,e){const t=re(n),r=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const c=[];e.targetChanges.forEach(((f,g)=>{const m=i.get(g);if(!m)return;c.push(t.hi.removeMatchingKeys(s,f.removedDocuments,g).next((()=>t.hi.addMatchingKeys(s,f.addedDocuments,g))));let P=m.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(g)!==null?P=P.withResumeToken(Je.EMPTY_BYTE_STRING,Z.min()).withLastLimboFreeSnapshotVersion(Z.min()):f.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(f.resumeToken,r)),i=i.insert(g,P),(function(C,v,U){return C.resumeToken.approximateByteSize()===0||v.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=H0?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(m,P,f)&&c.push(t.hi.updateTargetData(s,P))}));let l=mn(),h=le();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))})),c.push(J0(s,a,e.documentUpdates).next((f=>{l=f.Ls,h=f.ks}))),!r.isEqual(Z.min())){const f=t.hi.getLastRemoteSnapshotVersion(s).next((g=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(f)}return x.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,l,h))).next((()=>l))})).then((s=>(t.Fs=i,s)))}function J0(n,e,t){let r=le(),i=le();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=mn();return t.forEach(((c,l)=>{const h=s.get(c);l.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(Z.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!h.isValidDocument()||l.version.compareTo(h.version)>0||l.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):W(jl,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",l.version)})),{Ls:a,ks:i}}))}function X0(n,e){const t=re(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=Nl),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function Z0(n,e){const t=re(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,x.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new kn(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{const i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function il(n,e,t){const r=re(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!_i(a))throw a;W(jl,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function wd(n,e,t){const r=re(n);let i=Z.min(),s=le();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,h,f){const g=re(l),m=g.Ms.get(f);return m!==void 0?x.resolve(g.Fs.get(m)):g.hi.getTargetData(h,f)})(r,a,Xt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{s=l}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:Z.min(),t?s:le()))).next((c=>(eI(r,$E(e),c),{documents:c,qs:s})))))}function eI(n,e,t){let r=n.xs.get(e)||Z.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}class Ed{constructor(){this.activeTargetIds=WE()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class tI{constructor(){this.Fo=new Ed,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Ed,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nI{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Id="ConnectivityMonitor";class Td{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){W(Id,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){W(Id,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Io=null;function sl(){return Io===null?Io=(function(){return 268435456+Math.round(2147483648*Math.random())})():Io++,"0x"+Io.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ec="RestConnection",rI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class iI{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Jo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){const a=sl(),c=this.Go(e,t.toUriEncodedString());W(Ec,`Sending RPC '${e}' ${a}:`,c,r);const l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,i,s);const{host:h}=new URL(c),f=di(h);return this.jo(e,c,l,r,f).then((g=>(W(Ec,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw Fn(Ec,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",r),g}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+mi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){const r=rI[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sI{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tt="WebChannelConnection";class oI extends iI{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){const a=sl();return new Promise(((c,l)=>{const h=new cp;h.setWithCredentials(!0),h.listenOnce(lp.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Mo.NO_ERROR:const g=h.getResponseJson();W(tt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case Mo.TIMEOUT:W(tt,`RPC '${e}' ${a} timed out`),l(new z(L.DEADLINE_EXCEEDED,"Request time out"));break;case Mo.HTTP_ERROR:const m=h.getStatus();if(W(tt,`RPC '${e}' ${a} failed with status:`,m,"response text:",h.getResponseText()),m>0){let P=h.getResponseJson();Array.isArray(P)&&(P=P[0]);const N=P==null?void 0:P.error;if(N&&N.status&&N.message){const C=(function(U){const F=U.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(F)>=0?F:L.UNKNOWN})(N.status);l(new z(C,N.message))}else l(new z(L.UNKNOWN,"Server responded with status "+h.getStatus()))}else l(new z(L.UNAVAILABLE,"Connection failed."));break;default:X(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{W(tt,`RPC '${e}' ${a} completed.`)}}));const f=JSON.stringify(i);W(tt,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",f,r,15)}))}P_(e,t,r){const i=sl(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=dp(),c=hp(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(l.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=s.join("");W(tt,`Creating RPC '${e}' stream ${i}: ${f}`,l);const g=a.createWebChannel(f,l);this.T_(g);let m=!1,P=!1;const N=new sI({Ho:v=>{P?W(tt,`Not sending because RPC '${e}' stream ${i} is closed:`,v):(m||(W(tt,`Opening RPC '${e}' stream ${i} transport.`),g.open(),m=!0),W(tt,`RPC '${e}' stream ${i} sending:`,v),g.send(v))},Yo:()=>g.close()}),C=(v,U,F)=>{v.listen(U,($=>{try{F($)}catch(K){setTimeout((()=>{throw K}),0)}}))};return C(g,Ji.EventType.OPEN,(()=>{P||(W(tt,`RPC '${e}' stream ${i} transport opened.`),N.s_())})),C(g,Ji.EventType.CLOSE,(()=>{P||(P=!0,W(tt,`RPC '${e}' stream ${i} transport closed`),N.__(),this.I_(g))})),C(g,Ji.EventType.ERROR,(v=>{P||(P=!0,Fn(tt,`RPC '${e}' stream ${i} transport errored. Name:`,v.name,"Message:",v.message),N.__(new z(L.UNAVAILABLE,"The operation could not be completed")))})),C(g,Ji.EventType.MESSAGE,(v=>{var U;if(!P){const F=v.data[0];he(!!F,16349);const $=F,K=($==null?void 0:$.error)||((U=$[0])===null||U===void 0?void 0:U.error);if(K){W(tt,`RPC '${e}' stream ${i} received error:`,K);const se=K.status;let H=(function(w){const E=Ve[w];if(E!==void 0)return Qp(E)})(se),T=K.message;H===void 0&&(H=L.INTERNAL,T="Unknown error status: "+se+" with message "+K.message),P=!0,N.__(new z(H,T)),g.close()}else W(tt,`RPC '${e}' stream ${i} received:`,F),N.a_(F)}})),C(c,up.STAT_EVENT,(v=>{v.stat===Gc.PROXY?W(tt,`RPC '${e}' stream ${i} detected buffering proxy`):v.stat===Gc.NOPROXY&&W(tt,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{N.o_()}),0),N}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Ic(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Na(n){return new u0(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zl{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&W("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ad="PersistentStream";class um{constructor(e,t,r,i,s,a,c,l){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new zl(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(pn(t.toString()),pn("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{const i=new z(L.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return W(Ad,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(W(Ad,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class aI extends um{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=p0(this.serializer,e),r=(function(s){if(!("targetChange"in s))return Z.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?Z.min():a.readTime?Tt(a.readTime):Z.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=rl(this.serializer),t.addTarget=(function(s,a){let c;const l=a.target;if(c=Zc(l)?{documents:g0(s,l)}:{query:_0(s,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Xp(s,a.resumeToken);const h=tl(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(Z.min())>0){c.readTime=na(s,a.snapshotVersion.toTimestamp());const h=tl(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);const r=v0(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=rl(this.serializer),t.removeTarget=e,this.k_(t)}}class cI extends um{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return he(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,he(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){he(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=m0(e.writeResults,e.commitTime),r=Tt(e.commitTime);return this.listener.ta(r,t)}na(){const e={};e.database=rl(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>nm(this.serializer,r)))};this.k_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lI{}class uI extends lI{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new z(L.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,nl(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new z(L.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,nl(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new z(L.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class hI{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(pn(t),this._a=!1):W("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wr="RemoteStore";class dI{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{kr(this)&&(W(wr,"Restarting streams for network reachability change."),await(async function(l){const h=re(l);h.Ia.add(4),await Vs(h),h.Aa.set("Unknown"),h.Ia.delete(4),await Da(h)})(this))}))})),this.Aa=new hI(r,i)}}async function Da(n){if(kr(n))for(const e of n.da)await e(!0)}async function Vs(n){for(const e of n.da)await e(!1)}function hm(n,e){const t=re(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Gl(t)?Wl(t):vi(t).x_()&&Hl(t,e))}function Kl(n,e){const t=re(n),r=vi(t);t.Ta.delete(e),r.x_()&&dm(t,e),t.Ta.size===0&&(r.x_()?r.B_():kr(t)&&t.Aa.set("Unknown"))}function Hl(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Z.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}vi(n).H_(e)}function dm(n,e){n.Ra.$e(e),vi(n).Y_(e)}function Wl(n){n.Ra=new o0({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),vi(n).start(),n.Aa.aa()}function Gl(n){return kr(n)&&!vi(n).M_()&&n.Ta.size>0}function kr(n){return re(n).Ia.size===0}function fm(n){n.Ra=void 0}async function fI(n){n.Aa.set("Online")}async function pI(n){n.Ta.forEach(((e,t)=>{Hl(n,e)}))}async function mI(n,e){fm(n),Gl(n)?(n.Aa.la(e),Wl(n)):n.Aa.set("Unknown")}async function gI(n,e,t){if(n.Aa.set("Online"),e instanceof Jp&&e.state===2&&e.cause)try{await(async function(i,s){const a=s.cause;for(const c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ta.delete(c),i.Ra.removeTarget(c))})(n,e)}catch(r){W(wr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await sa(n,r)}else if(e instanceof Uo?n.Ra.Ye(e):e instanceof Yp?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Z.min()))try{const r=await lm(n.localStore);t.compareTo(r)>=0&&await(function(s,a){const c=s.Ra.Pt(a);return c.targetChanges.forEach(((l,h)=>{if(l.resumeToken.approximateByteSize()>0){const f=s.Ta.get(h);f&&s.Ta.set(h,f.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,h)=>{const f=s.Ta.get(l);if(!f)return;s.Ta.set(l,f.withResumeToken(Je.EMPTY_BYTE_STRING,f.snapshotVersion)),dm(s,l);const g=new kn(f.target,l,h,f.sequenceNumber);Hl(s,g)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){W(wr,"Failed to raise snapshot:",r),await sa(n,r)}}async function sa(n,e,t){if(!_i(e))throw e;n.Ia.add(1),await Vs(n),n.Aa.set("Offline"),t||(t=()=>lm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{W(wr,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Da(n)}))}function pm(n,e){return e().catch((t=>sa(n,t,e)))}async function Va(n){const e=re(n),t=jn(e);let r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Nl;for(;_I(e);)try{const i=await X0(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,yI(e,i)}catch(i){await sa(e,i)}mm(e)&&gm(e)}function _I(n){return kr(n)&&n.Pa.length<10}function yI(n,e){n.Pa.push(e);const t=jn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function mm(n){return kr(n)&&!jn(n).M_()&&n.Pa.length>0}function gm(n){jn(n).start()}async function vI(n){jn(n).na()}async function wI(n){const e=jn(n);for(const t of n.Pa)e.X_(t.mutations)}async function EI(n,e,t){const r=n.Pa.shift(),i=xl.from(r,e,t);await pm(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Va(n)}async function II(n,e){e&&jn(n).Z_&&await(async function(r,i){if((function(a){return Gp(a)&&a!==L.ABORTED})(i.code)){const s=r.Pa.shift();jn(r).N_(),await pm(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Va(r)}})(n,e),mm(n)&&gm(n)}async function bd(n,e){const t=re(n);t.asyncQueue.verifyOperationInProgress(),W(wr,"RemoteStore received new credentials");const r=kr(t);t.Ia.add(3),await Vs(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Da(t)}async function TI(n,e){const t=re(n);e?(t.Ia.delete(2),await Da(t)):e||(t.Ia.add(2),await Vs(t),t.Aa.set("Unknown"))}function vi(n){return n.Va||(n.Va=(function(t,r,i){const s=re(t);return s.ia(),new aI(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:fI.bind(null,n),e_:pI.bind(null,n),n_:mI.bind(null,n),J_:gI.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Gl(n)?Wl(n):n.Aa.set("Unknown")):(await n.Va.stop(),fm(n))}))),n.Va}function jn(n){return n.ma||(n.ma=(function(t,r,i){const s=re(t);return s.ia(),new cI(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:vI.bind(null,n),n_:II.bind(null,n),ea:wI.bind(null,n),ta:EI.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Va(n)):(await n.ma.stop(),n.Pa.length>0&&(W(wr,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ql{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Jt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){const a=Date.now()+r,c=new Ql(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Yl(n,e){if(pn("AsyncQueue",`${e}: ${n}`),_i(n))return new z(L.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zr{static emptySet(e){return new Zr(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||Y.comparator(t.key,r.key):(t,r)=>Y.comparator(t.key,r.key),this.keyedMap=Xi(),this.sortedSet=new be(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Zr)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Zr;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sd{constructor(){this.fa=new be(Y.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):X(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ci{constructor(e,t,r,i,s,a,c,l,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){const a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new ci(e,t,Zr.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ba(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AI{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class bI{constructor(){this.queries=Rd(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const i=re(t),s=i.queries;i.queries=Rd(),s.forEach(((a,c)=>{for(const l of c.wa)l.onError(r)}))})(this,new z(L.ABORTED,"Firestore shutting down"))}}function Rd(){return new Pr((n=>Mp(n)),ba)}async function Jl(n,e){const t=re(n);let r=3;const i=e.query;let s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new AI,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const c=Yl(a,`Initialization of query '${zr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&Zl(t)}async function Xl(n,e){const t=re(n),r=e.query;let i=3;const s=t.queries.get(r);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function SI(n,e){const t=re(n);let r=!1;for(const i of e){const s=i.query,a=t.queries.get(s);if(a){for(const c of a.wa)c.Ca(i)&&(r=!0);a.ya=i}}r&&Zl(t)}function RI(n,e,t){const r=re(n),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(t);r.queries.delete(e)}function Zl(n){n.Da.forEach((e=>{e.next()}))}var ol,Cd;(Cd=ol||(ol={})).Fa="default",Cd.Cache="cache";class eu{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new ci(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ci.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==ol.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _m{constructor(e){this.key=e}}class ym{constructor(e){this.key=e}}class CI{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=le(),this.mutatedKeys=le(),this.Xa=Lp(e),this.eu=new Zr(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new Sd,i=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1;const l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((f,g)=>{const m=i.get(f),P=Sa(this.query,g)?g:null,N=!!m&&this.mutatedKeys.has(m.key),C=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations);let v=!1;m&&P?m.data.isEqual(P.data)?N!==C&&(r.track({type:3,doc:P}),v=!0):this.iu(m,P)||(r.track({type:2,doc:P}),v=!0,(l&&this.Xa(P,l)>0||h&&this.Xa(P,h)<0)&&(c=!0)):!m&&P?(r.track({type:0,doc:P}),v=!0):m&&!P&&(r.track({type:1,doc:m}),v=!0,(l||h)&&(c=!0)),v&&(P?(a=a.add(P),s=C?s.add(f):s.delete(f)):(a=a.delete(f),s=s.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{eu:a,ru:r,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((f,g)=>(function(P,N){const C=v=>{switch(v){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return X(20277,{At:v})}};return C(P)-C(N)})(f.type,g.type)||this.Xa(f.doc,g.doc))),this.su(r),i=i!=null&&i;const c=t&&!i?this.ou():[],l=this.Za.size===0&&this.current&&!i?1:0,h=l!==this.Ya;return this.Ya=l,a.length!==0||h?{snapshot:new ci(this.query,e.eu,s,a,e.mutatedKeys,l===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Sd,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=le(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new ym(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new _m(r))})),t}uu(e){this.Ha=e.qs,this.Za=le();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ci.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const tu="SyncEngine";class PI{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class kI{constructor(e){this.key=e,this.lu=!1}}class NI{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Pr((c=>Mp(c)),ba),this.Tu=new Map,this.Iu=new Set,this.du=new be(Y.comparator),this.Eu=new Map,this.Au=new ql,this.Ru={},this.Vu=new Map,this.mu=ai.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function DI(n,e,t=!0){const r=Am(n);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await vm(r,e,t,!0),i}async function VI(n,e){const t=Am(n);await vm(t,e,!0,!1)}async function vm(n,e,t,r){const i=await Z0(n.localStore,Xt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let c;return r&&(c=await OI(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&hm(n.remoteStore,i),c}async function OI(n,e,t,r,i){n.gu=(g,m,P)=>(async function(C,v,U,F){let $=v.view.nu(U);$.Ds&&($=await wd(C.localStore,v.query,!1).then((({documents:T})=>v.view.nu(T,$))));const K=F&&F.targetChanges.get(v.targetId),se=F&&F.targetMismatches.get(v.targetId)!=null,H=v.view.applyChanges($,C.isPrimaryClient,K,se);return kd(C,v.targetId,H._u),H.snapshot})(n,g,m,P);const s=await wd(n.localStore,e,!0),a=new CI(e,s.qs),c=a.nu(s.documents),l=Ds.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,l);kd(n,t,h._u);const f=new PI(e,t,a);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function MI(n,e,t){const r=re(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!ba(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await il(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Kl(r.remoteStore,i.targetId),al(r,i.targetId)})).catch(gi)):(al(r,i.targetId),await il(r.localStore,i.targetId,!0))}async function LI(n,e){const t=re(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Kl(t.remoteStore,r.targetId))}async function xI(n,e,t){const r=zI(n);try{const i=await(function(a,c){const l=re(a),h=ve.now(),f=c.reduce(((P,N)=>P.add(N.key)),le());let g,m;return l.persistence.runTransaction("Locally write mutations","readwrite",(P=>{let N=mn(),C=le();return l.Os.getEntries(P,f).next((v=>{N=v,N.forEach(((U,F)=>{F.isValidDocument()||(C=C.add(U))}))})).next((()=>l.localDocuments.getOverlayedDocuments(P,N))).next((v=>{g=v;const U=[];for(const F of c){const $=t0(F,g.get(F.key).overlayedDocument);$!=null&&U.push(new Gn(F.key,$,Rp($.value.mapValue),Ke.exists(!0)))}return l.mutationQueue.addMutationBatch(P,h,U,c)})).next((v=>{m=v;const U=v.applyToLocalDocumentSet(g,C);return l.documentOverlayCache.saveOverlays(P,v.batchId,U)}))})).then((()=>({batchId:m.batchId,changes:Fp(g)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,l){let h=a.Ru[a.currentUser.toKey()];h||(h=new be(ae)),h=h.insert(c,l),a.Ru[a.currentUser.toKey()]=h})(r,i.batchId,t),await Os(r,i.changes),await Va(r.remoteStore)}catch(i){const s=Yl(i,"Failed to persist write");t.reject(s)}}async function wm(n,e){const t=re(n);try{const r=await Y0(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const a=t.Eu.get(s);a&&(he(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?he(a.lu,14607):i.removedDocuments.size>0&&(he(a.lu,42227),a.lu=!1))})),await Os(t,r,e)}catch(r){await gi(r)}}function Pd(n,e,t){const r=re(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const i=[];r.Pu.forEach(((s,a)=>{const c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){const l=re(a);l.onlineState=c;let h=!1;l.queries.forEach(((f,g)=>{for(const m of g.wa)m.va(c)&&(h=!0)})),h&&Zl(l)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function FI(n,e,t){const r=re(n);r.sharedClientState.updateQueryState(e,"rejected",t);const i=r.Eu.get(e),s=i&&i.key;if(s){let a=new be(Y.comparator);a=a.insert(s,ze.newNoDocument(s,Z.min()));const c=le().add(s),l=new ka(Z.min(),new Map,new be(ae),a,c);await wm(r,l),r.du=r.du.remove(s),r.Eu.delete(e),nu(r)}else await il(r.localStore,e,!1).then((()=>al(r,e,t))).catch(gi)}async function UI(n,e){const t=re(n),r=e.batch.batchId;try{const i=await Q0(t.localStore,e);Im(t,r,null),Em(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Os(t,i)}catch(i){await gi(i)}}async function qI(n,e,t){const r=re(n);try{const i=await(function(a,c){const l=re(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let f;return l.mutationQueue.lookupMutationBatch(h,c).next((g=>(he(g!==null,37113),f=g.keys(),l.mutationQueue.removeMutationBatch(h,g)))).next((()=>l.mutationQueue.performConsistencyCheck(h))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(h,f,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f))).next((()=>l.localDocuments.getDocuments(h,f)))}))})(r.localStore,e);Im(r,e,t),Em(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Os(r,i)}catch(i){await gi(i)}}function Em(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Im(n,e,t){const r=re(n);let i=r.Ru[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function al(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||Tm(n,r)}))}function Tm(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Kl(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),nu(n))}function kd(n,e,t){for(const r of t)r instanceof _m?(n.Au.addReference(r.key,e),$I(n,r)):r instanceof ym?(W(tu,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Tm(n,r.key)):X(19791,{yu:r})}function $I(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(W(tu,"New document in limbo: "+t),n.Iu.add(r),nu(n))}function nu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new Y(me.fromString(e)),r=n.mu.next();n.Eu.set(r,new kI(t)),n.du=n.du.insert(t,r),hm(n.remoteStore,new kn(Xt(Aa(t.path)),r,"TargetPurposeLimboResolution",Ia.ue))}}async function Os(n,e,t){const r=re(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((c,l)=>{a.push(r.gu(l,e,t).then((h=>{var f;if((h||t)&&r.isPrimaryClient){const g=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(h){i.push(h);const g=Bl.Es(l.targetId,h);s.push(g)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(l,h){const f=re(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>x.forEach(h,(m=>x.forEach(m.Is,(P=>f.persistence.referenceDelegate.addReference(g,m.targetId,P))).next((()=>x.forEach(m.ds,(P=>f.persistence.referenceDelegate.removeReference(g,m.targetId,P)))))))))}catch(g){if(!_i(g))throw g;W(jl,"Failed to update sequence numbers: "+g)}for(const g of h){const m=g.targetId;if(!g.fromCache){const P=f.Fs.get(m),N=P.snapshotVersion,C=P.withLastLimboFreeSnapshotVersion(N);f.Fs=f.Fs.insert(m,C)}}})(r.localStore,s))}async function BI(n,e){const t=re(n);if(!t.currentUser.isEqual(e)){W(tu,"User change. New user:",e.toKey());const r=await cm(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((c=>{c.forEach((l=>{l.reject(new z(L.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Os(t,r.Bs)}}function jI(n,e){const t=re(n),r=t.Eu.get(e);if(r&&r.lu)return le().add(r.key);{let i=le();const s=t.Tu.get(e);if(!s)return i;for(const a of s){const c=t.Pu.get(a);i=i.unionWith(c.view.tu)}return i}}function Am(n){const e=re(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=wm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=jI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=FI.bind(null,e),e.hu.J_=SI.bind(null,e.eventManager),e.hu.pu=RI.bind(null,e.eventManager),e}function zI(n){const e=re(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=UI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=qI.bind(null,e),e}class oa{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Na(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return G0(this.persistence,new K0,e.initialUser,this.serializer)}Du(e){return new am($l.Vi,this.serializer)}bu(e){return new tI}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}oa.provider={build:()=>new oa};class KI extends oa{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){he(this.persistence.referenceDelegate instanceof ia,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new k0(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?ft.withCacheSize(this.cacheSizeBytes):ft.DEFAULT;return new am((r=>ia.Vi(r,t)),this.serializer)}}class cl{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Pd(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=BI.bind(null,this.syncEngine),await TI(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new bI})()}createDatastore(e){const t=Na(e.databaseInfo.databaseId),r=(function(s){return new oI(s)})(e.databaseInfo);return(function(s,a,c,l){return new uI(s,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new dI(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Pd(this.syncEngine,t,0)),(function(){return Td.C()?new Td:new nI})())}createSyncEngine(e,t){return(function(i,s,a,c,l,h,f){const g=new NI(i,s,a,c,l,h);return f&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const s=re(i);W(wr,"RemoteStore shutting down."),s.Ia.add(5),await Vs(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}cl.provider={build:()=>new cl};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ru{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):pn("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HI{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new z(L.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(i,s){const a=re(i),c={documents:s.map((g=>ra(a.serializer,g)))},l=await a.Jo("BatchGetDocuments",a.serializer.databaseId,me.emptyPath(),c,s.length),h=new Map;l.forEach((g=>{const m=f0(a.serializer,g);h.set(m.key.toString(),m)}));const f=[];return s.forEach((g=>{const m=h.get(g.toString());he(!!m,55234,{key:g}),f.push(m)})),f})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Pa(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const i=Y.fromPath(r);this.mutations.push(new Wp(i,this.precondition(i)))})),await(async function(r,i){const s=re(r),a={writes:i.map((c=>nm(s.serializer,c)))};await s.Wo("Commit",s.serializer.databaseId,me.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw X(50498,{Wu:e.constructor.name});t=Z.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new z(L.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(Z.min())?Ke.exists(!1):Ke.updateTime(t):Ke.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(Z.min()))throw new z(L.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ke.updateTime(t)}return Ke.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WI{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new zl(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new HI(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Hu(i)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!ks(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Gp(t)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zn="FirestoreClient";class GI{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=it.UNAUTHENTICATED,this.clientId=kl.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{W(zn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(W(zn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Jt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=Yl(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function Tc(n,e){n.asyncQueue.verifyOperationInProgress(),W(zn,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await cm(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{Fn("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{W("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{Fn("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function Nd(n,e){n.asyncQueue.verifyOperationInProgress();const t=await QI(n);W(zn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>bd(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>bd(e.remoteStore,i))),n._onlineComponents=e}async function QI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){W(zn,"Using user provided OfflineComponentProvider");try{await Tc(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===L.FAILED_PRECONDITION||i.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Fn("Error using user provided cache. Falling back to memory cache: "+t),await Tc(n,new oa)}}else W(zn,"Using default OfflineComponentProvider"),await Tc(n,new KI(void 0));return n._offlineComponents}async function iu(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(W(zn,"Using user provided OnlineComponentProvider"),await Nd(n,n._uninitializedComponentsProvider._online)):(W(zn,"Using default OnlineComponentProvider"),await Nd(n,new cl))),n._onlineComponents}function YI(n){return iu(n).then((e=>e.syncEngine))}function JI(n){return iu(n).then((e=>e.datastore))}async function aa(n){const e=await iu(n),t=e.eventManager;return t.onListen=DI.bind(null,e.syncEngine),t.onUnlisten=MI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=VI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=LI.bind(null,e.syncEngine),t}function XI(n,e,t={}){const r=new Jt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){const f=new ru({next:m=>{f.Ou(),a.enqueueAndForget((()=>Xl(s,g)));const P=m.docs.has(c);!P&&m.fromCache?h.reject(new z(L.UNAVAILABLE,"Failed to get document because the client is offline.")):P&&m.fromCache&&l&&l.source==="server"?h.reject(new z(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(m)},error:m=>h.reject(m)}),g=new eu(Aa(c.path),f,{includeMetadataChanges:!0,ka:!0});return Jl(s,g)})(await aa(n),n.asyncQueue,e,t,r))),r.promise}function ZI(n,e,t={}){const r=new Jt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){const f=new ru({next:m=>{f.Ou(),a.enqueueAndForget((()=>Xl(s,g))),m.fromCache&&l.source==="server"?h.reject(new z(L.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(m)},error:m=>h.reject(m)}),g=new eu(c,f,{includeMetadataChanges:!0,ka:!0});return Jl(s,g)})(await aa(n),n.asyncQueue,e,t,r))),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bm(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dd=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sm="firestore.googleapis.com",Vd=!0;class Od{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new z(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Sm,this.ssl=Vd}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Vd;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=om;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<C0)throw new z(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}pE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=bm((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new z(L.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new z(L.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new z(L.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Oa{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Od({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Od(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new sE;switch(r.type){case"firstParty":return new lE(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new z(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=Dd.get(t);r&&(W("ComponentProvider","Removing Datastore"),Dd.delete(t),r.terminate())})(this),Promise.resolve()}}function eT(n,e,t,r={}){var i;n=gt(n,Oa);const s=di(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;s&&(_f(`https://${l}`),yf("Firestore",!0)),a.host!==Sm&&a.host!==l&&Fn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const h=Object.assign(Object.assign({},a),{host:l,ssl:s,emulatorOptions:r});if(!xn(h,c)&&(n._setSettings(h),r.mockUserToken)){let f,g;if(typeof r.mockUserToken=="string")f=r.mockUserToken,g=it.MOCK_USER;else{f=m_(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);const m=r.mockUserToken.sub||r.mockUserToken.user_id;if(!m)throw new z(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new it(m)}n._authCredentials=new oE(new pp(f,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new yn(this.firestore,e,this._query)}}class Ae{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Mn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Ae(this.firestore,e,this._key)}toJSON(){return{type:Ae._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ps(t,Ae._jsonSchema))return new Ae(e,r||null,new Y(me.fromString(t.referencePath)))}}Ae._jsonSchemaVersion="firestore/documentReference/1.0",Ae._jsonSchema={type:Me("string",Ae._jsonSchemaVersion),referencePath:Me("string")};class Mn extends yn{constructor(e,t,r){super(e,t,Aa(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Ae(this.firestore,null,new Y(e))}withConverter(e){return new Mn(this.firestore,e,this._path)}}function To(n,e,...t){if(n=we(n),gp("collection","path",e),n instanceof Oa){const r=me.fromString(e,...t);return Wh(r),new Mn(n,null,r)}{if(!(n instanceof Ae||n instanceof Mn))throw new z(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(me.fromString(e,...t));return Wh(r),new Mn(n.firestore,null,r)}}function tT(n,e,...t){if(n=we(n),arguments.length===1&&(e=kl.newId()),gp("doc","path",e),n instanceof Oa){const r=me.fromString(e,...t);return Hh(r),new Ae(n,null,new Y(r))}{if(!(n instanceof Ae||n instanceof Mn))throw new z(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(me.fromString(e,...t));return Hh(r),new Ae(n.firestore,n instanceof Mn?n.converter:null,new Y(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Md="AsyncQueue";class Ld{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new zl(this,"async_queue_retry"),this.oc=()=>{const r=Ic();r&&W(Md,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=Ic();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Ic();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Jt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!_i(e))throw e;W(Md,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,pn("INTERNAL UNHANDLED ERROR: ",xd(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=Ql.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&X(47125,{hc:xd(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function xd(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fd(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;const i=t;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}class gn extends Oa{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Ld,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Ld(e),this._firestoreClient=void 0,await e}}}function nT(n,e){const t=typeof n=="object"?n:_l(),r=typeof n=="string"?n:Jo,i=Cr(t,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=f_("firestore");s&&eT(i,...s)}return i}function wi(n){if(n._terminated)throw new z(L.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||rT(n),n._firestoreClient}function rT(n){var e,t,r;const i=n._freezeSettings(),s=(function(c,l,h,f){return new bE(c,l,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,bm(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new GI(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Et(Je.fromBase64String(e))}catch(t){throw new z(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Et(Je.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Et._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ps(e,Et._jsonSchema))return Et.fromBase64String(e.bytes)}}Et._jsonSchemaVersion="firestore/bytes/1.0",Et._jsonSchema={type:Me("string",Et._jsonSchemaVersion),bytes:Me("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ye(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ma{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Zt._jsonSchemaVersion}}static fromJSON(e){if(Ps(e,Zt._jsonSchema))return new Zt(e.latitude,e.longitude)}}Zt._jsonSchemaVersion="firestore/geoPoint/1.0",Zt._jsonSchema={type:Me("string",Zt._jsonSchemaVersion),latitude:Me("number"),longitude:Me("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:en._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ps(e,en._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new en(e.vectorValues);throw new z(L.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}en._jsonSchemaVersion="firestore/vectorValue/1.0",en._jsonSchema={type:Me("string",en._jsonSchemaVersion),vectorValues:Me("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iT=/^__.*__$/;class sT{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ns(e,this.data,t,this.fieldTransforms)}}class Rm{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Cm(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw X(40011,{Ec:n})}}class su{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new su(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return ca(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Cm(this.Ec)&&iT.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class oT{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Na(e)}Dc(e,t,r,i=!1){return new su({Ec:e,methodName:t,bc:r,path:Ye.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Ms(n){const e=n._freezeSettings(),t=Na(n._databaseId);return new oT(n._databaseId,!!e.ignoreUndefinedProperties,t)}function ou(n,e,t,r,i,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);uu("Data must be an object, but it was:",a,r);const c=Pm(r,a);let l,h;if(s.merge)l=new It(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){const f=[];for(const g of s.mergeFields){const m=ll(e,g,t);if(!a.contains(m))throw new z(L.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Nm(f,m)||f.push(m)}l=new It(f),h=a.fieldTransforms.filter((g=>l.covers(g.field)))}else l=null,h=a.fieldTransforms;return new sT(new ct(c),l,h)}class La extends Ma{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof La}}class au extends Ma{_toFieldTransform(e){return new JE(e.path,new ys)}isEqual(e){return e instanceof au}}function cu(n,e,t,r){const i=n.Dc(1,e,t);uu("Data must be an object, but it was:",i,r);const s=[],a=ct.empty();Wn(r,((l,h)=>{const f=hu(e,l,t);h=we(h);const g=i.gc(f);if(h instanceof La)s.push(f);else{const m=Ls(h,g);m!=null&&(s.push(f),a.set(f,m))}}));const c=new It(s);return new Rm(a,c,i.fieldTransforms)}function lu(n,e,t,r,i,s){const a=n.Dc(1,e,t),c=[ll(e,r,t)],l=[i];if(s.length%2!=0)throw new z(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<s.length;m+=2)c.push(ll(e,s[m])),l.push(s[m+1]);const h=[],f=ct.empty();for(let m=c.length-1;m>=0;--m)if(!Nm(h,c[m])){const P=c[m];let N=l[m];N=we(N);const C=a.gc(P);if(N instanceof La)h.push(P);else{const v=Ls(N,C);v!=null&&(h.push(P),f.set(P,v))}}const g=new It(h);return new Rm(f,g,a.fieldTransforms)}function aT(n,e,t,r=!1){return Ls(t,n.Dc(r?4:3,e))}function Ls(n,e){if(km(n=we(n)))return uu("Unsupported field value:",e,n),Pm(n,e);if(n instanceof Ma)return(function(r,i){if(!Cm(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const c of r){let l=Ls(c,i.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=we(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return GE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=ve.fromDate(r);return{timestampValue:na(i.serializer,s)}}if(r instanceof ve){const s=new ve(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:na(i.serializer,s)}}if(r instanceof Zt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Et)return{bytesValue:Xp(i.serializer,r._byteString)};if(r instanceof Ae){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Ul(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof en)return(function(a,c){return{mapValue:{fields:{[bp]:{stringValue:Sp},[Xo]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return Ll(c.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Ea(r)}`)})(n,e)}function Pm(n,e){const t={};return vp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Wn(n,((r,i)=>{const s=Ls(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function km(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ve||n instanceof Zt||n instanceof Et||n instanceof Ae||n instanceof Ma||n instanceof en)}function uu(n,e,t){if(!km(t)||!_p(t)){const r=Ea(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function ll(n,e,t){if((e=we(e))instanceof Ei)return e._internalPath;if(typeof e=="string")return hu(n,e);throw ca("Field path arguments must be of type string or ",n,!1,void 0,t)}const cT=new RegExp("[~\\*/\\[\\]]");function hu(n,e,t){if(e.search(cT)>=0)throw ca(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Ei(...e.split("."))._internalPath}catch{throw ca(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function ca(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field ${r}`),a&&(l+=` in document ${i}`),l+=")"),new z(L.INVALID_ARGUMENT,c+n+l)}function Nm(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class la{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Ae(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new lT(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(xa("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class lT extends la{data(){return super.data()}}function xa(n,e){return typeof e=="string"?hu(n,e):e instanceof Ei?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dm(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class du{}class fu extends du{}function Ao(n,e,...t){let r=[];e instanceof du&&r.push(e),r=r.concat(t),(function(s){const a=s.filter((l=>l instanceof pu)).length,c=s.filter((l=>l instanceof Fa)).length;if(a>1||a>0&&c>0)throw new z(L.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const i of r)n=i._apply(n);return n}class Fa extends fu{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Fa(e,t,r)}_apply(e){const t=this._parse(e);return Vm(e._query,t),new yn(e.firestore,e.converter,el(e._query,t))}_parse(e){const t=Ms(e.firestore);return(function(s,a,c,l,h,f,g){let m;if(h.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new z(L.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){qd(g,f);const N=[];for(const C of g)N.push(Ud(l,s,C));m={arrayValue:{values:N}}}else m=Ud(l,s,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||qd(g,f),m=aT(c,a,g,f==="in"||f==="not-in");return Oe.create(h,f,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function bo(n,e,t){const r=e,i=xa("where",n);return Fa._create(i,r,t)}class pu extends du{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new pu(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Bt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i;const c=s.getFlattenedFilters();for(const l of c)Vm(a,l),a=el(a,l)})(e._query,t),new yn(e.firestore,e.converter,el(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class mu extends fu{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new mu(e,t)}_apply(e){const t=(function(i,s,a){if(i.startAt!==null)throw new z(L.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new z(L.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new _s(s,a)})(e._query,this._field,this._direction);return new yn(e.firestore,e.converter,(function(i,s){const a=i.explicitOrderBy.concat([s]);return new yi(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function uT(n,e="asc"){const t=e,r=xa("orderBy",n);return mu._create(r,t)}class gu extends fu{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new gu(e,t,r)}_apply(e){return new yn(e.firestore,e.converter,ea(e._query,this._limit,this._limitType))}}function So(n){return gu._create("limit",n,"F")}function Ud(n,e,t){if(typeof(t=we(t))=="string"){if(t==="")throw new z(L.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Op(e)&&t.indexOf("/")!==-1)throw new z(L.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(me.fromString(t));if(!Y.isDocumentKey(r))throw new z(L.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return td(n,new Y(r))}if(t instanceof Ae)return td(n,t._key);throw new z(L.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ea(t)}.`)}function qd(n,e){if(!Array.isArray(n)||n.length===0)throw new z(L.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Vm(n,e){const t=(function(i,s){for(const a of i)for(const c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new z(L.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(L.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Om{convertValue(e,t="none"){switch(Bn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Pe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes($n(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw X(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Wn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Xo].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>Pe(a.doubleValue)));return new en(s)}convertGeoPoint(e){return new Zt(Pe(e.latitude),Pe(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Ta(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ps(e));default:return null}}convertTimestamp(e){const t=qn(e);return new ve(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=me.fromString(e);he(sm(r),9688,{name:e});const i=new ms(r.get(1),r.get(3)),s=new Y(r.popFirst(5));return i.isEqual(t)||pn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _u(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class hT extends Om{constructor(e){super(),this.firestore=e}convertBytes(e){return new Et(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}}class Wr{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Ln extends la{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new qo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(xa("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new z(L.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Ln._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Ln._jsonSchemaVersion="firestore/documentSnapshot/1.0",Ln._jsonSchema={type:Me("string",Ln._jsonSchemaVersion),bundleSource:Me("string","DocumentSnapshot"),bundleName:Me("string"),bundle:Me("string")};class qo extends Ln{data(e={}){return super.data(e)}}class pr{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Wr(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new qo(this._firestore,this._userDataWriter,r.key,r,new Wr(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{const l=new qo(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Wr(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{const l=new qo(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Wr(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);let h=-1,f=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:dT(c.type),doc:l,oldIndex:h,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new z(L.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=pr._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=kl.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function dT(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return X(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ro(n){n=gt(n,Ae);const e=gt(n.firestore,gn);return XI(wi(e),n._key).then((t=>Mm(e,n,t)))}pr._jsonSchemaVersion="firestore/querySnapshot/1.0",pr._jsonSchema={type:Me("string",pr._jsonSchemaVersion),bundleSource:Me("string","QuerySnapshot"),bundleName:Me("string"),bundle:Me("string")};class Ua extends Om{constructor(e){super(),this.firestore=e}convertBytes(e){return new Et(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}}function Ac(n){n=gt(n,yn);const e=gt(n.firestore,gn),t=wi(e),r=new Ua(e);return Dm(n._query),ZI(t,n._query).then((i=>new pr(e,r,n,i)))}function fT(n,e,t){n=gt(n,Ae);const r=gt(n.firestore,gn),i=_u(n.converter,e,t);return yu(r,[ou(Ms(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,Ke.none())])}function $d(n,e,t,...r){n=gt(n,Ae);const i=gt(n.firestore,gn),s=Ms(i);let a;return a=typeof(e=we(e))=="string"||e instanceof Ei?lu(s,"updateDoc",n._key,e,t,r):cu(s,"updateDoc",n._key,e),yu(i,[a.toMutation(n._key,Ke.exists(!0))])}function Bd(n,...e){var t,r,i;n=we(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||Fd(e[a])||(s=e[a++]);const c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(Fd(e[a])){const g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[a+2]=(i=g.complete)===null||i===void 0?void 0:i.bind(g)}let l,h,f;if(n instanceof Ae)h=gt(n.firestore,gn),f=Aa(n._key.path),l={next:g=>{e[a]&&e[a](Mm(h,n,g))},error:e[a+1],complete:e[a+2]};else{const g=gt(n,yn);h=gt(g.firestore,gn),f=g._query;const m=new Ua(h);l={next:P=>{e[a]&&e[a](new pr(h,m,g,P))},error:e[a+1],complete:e[a+2]},Dm(n._query)}return(function(m,P,N,C){const v=new ru(C),U=new eu(P,v,N);return m.asyncQueue.enqueueAndForget((async()=>Jl(await aa(m),U))),()=>{v.Ou(),m.asyncQueue.enqueueAndForget((async()=>Xl(await aa(m),U)))}})(wi(h),f,c,l)}function yu(n,e){return(function(r,i){const s=new Jt;return r.asyncQueue.enqueueAndForget((async()=>xI(await YI(r),i,s))),s.promise})(wi(n),e)}function Mm(n,e,t){const r=t.docs.get(e._key),i=new Ua(n);return new Ln(n,i,e._key,r,new Wr(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pT={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mT{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Ms(e)}set(e,t,r){this._verifyNotCommitted();const i=Nn(e,this._firestore),s=_u(i.converter,t,r),a=ou(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,Ke.none())),this}update(e,t,r,...i){this._verifyNotCommitted();const s=Nn(e,this._firestore);let a;return a=typeof(t=we(t))=="string"||t instanceof Ei?lu(this._dataReader,"WriteBatch.update",s._key,t,r,i):cu(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(a.toMutation(s._key,Ke.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Nn(e,this._firestore);return this._mutations=this._mutations.concat(new Pa(t._key,Ke.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(L.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Nn(n,e){if((n=we(n)).firestore!==e)throw new z(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gT{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Ms(e)}get(e){const t=Nn(e,this._firestore),r=new hT(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return X(24041);const s=i[0];if(s.isFoundDocument())return new la(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new la(this._firestore,r,t._key,null,t.converter);throw X(18433,{doc:s})}))}set(e,t,r){const i=Nn(e,this._firestore),s=_u(i.converter,t,r),a=ou(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){const s=Nn(e,this._firestore);let a;return a=typeof(t=we(t))=="string"||t instanceof Ei?lu(this._dataReader,"Transaction.update",s._key,t,r,i):cu(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=Nn(e,this._firestore);return this._transaction.delete(t._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _T extends gT{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Nn(e,this._firestore),r=new Ua(this._firestore);return super.get(e).then((i=>new Ln(this._firestore,r,t._key,i._document,new Wr(!1,!1),t.converter)))}}function bc(n,e,t){n=gt(n,gn);const r=Object.assign(Object.assign({},pT),t);return(function(s){if(s.maxAttempts<1)throw new z(L.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){const l=new Jt;return s.asyncQueue.enqueueAndForget((async()=>{const h=await JI(s);new WI(s.asyncQueue,h,c,a,l).zu()})),l.promise})(wi(n),(i=>e(new _T(n,i))),r)}function yT(){return new au("serverTimestamp")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jd(n){return wi(n=gt(n,gn)),new mT(n,(e=>yu(n,e)))}(function(e,t=!0){(function(i){mi=i})(fi),tn(new $t("firestore",((r,{instanceIdentifier:i,options:s})=>{const a=r.getProvider("app").getImmediate(),c=new gn(new aE(r.getProvider("auth-internal")),new uE(a,r.getProvider("app-check-internal")),(function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new z(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ms(h.options.projectId,f)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),kt($h,Bh,e),kt($h,Bh,"esm2017")})();const Lm="@firebase/installations",vu="0.6.18";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xm=1e4,Fm=`w:${vu}`,Um="FIS_v2",vT="https://firebaseinstallations.googleapis.com/v1",wT=3600*1e3,ET="installations",IT="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TT={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Er=new Rr(ET,IT,TT);function qm(n){return n instanceof jt&&n.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $m({projectId:n}){return`${vT}/projects/${n}/installations`}function Bm(n){return{token:n.token,requestStatus:2,expiresIn:bT(n.expiresIn),creationTime:Date.now()}}async function jm(n,e){const r=(await e.json()).error;return Er.create("request-failed",{requestName:n,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function zm({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function AT(n,{refreshToken:e}){const t=zm(n);return t.append("Authorization",ST(e)),t}async function Km(n){const e=await n();return e.status>=500&&e.status<600?n():e}function bT(n){return Number(n.replace("s","000"))}function ST(n){return`${Um} ${n}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RT({appConfig:n,heartbeatServiceProvider:e},{fid:t}){const r=$m(n),i=zm(n),s=e.getImmediate({optional:!0});if(s){const h=await s.getHeartbeatsHeader();h&&i.append("x-firebase-client",h)}const a={fid:t,authVersion:Um,appId:n.appId,sdkVersion:Fm},c={method:"POST",headers:i,body:JSON.stringify(a)},l=await Km(()=>fetch(r,c));if(l.ok){const h=await l.json();return{fid:h.fid||t,registrationStatus:2,refreshToken:h.refreshToken,authToken:Bm(h.authToken)}}else throw await jm("Create Installation",l)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hm(n){return new Promise(e=>{setTimeout(e,n)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CT(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PT=/^[cdef][\w-]{21}$/,ul="";function kT(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const t=NT(n);return PT.test(t)?t:ul}catch{return ul}}function NT(n){return CT(n).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qa(n){return`${n.appName}!${n.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wm=new Map;function Gm(n,e){const t=qa(n);Qm(t,e),DT(t,e)}function Qm(n,e){const t=Wm.get(n);if(t)for(const r of t)r(e)}function DT(n,e){const t=VT();t&&t.postMessage({key:n,fid:e}),OT()}let hr=null;function VT(){return!hr&&"BroadcastChannel"in self&&(hr=new BroadcastChannel("[Firebase] FID Change"),hr.onmessage=n=>{Qm(n.data.key,n.data.fid)}),hr}function OT(){Wm.size===0&&hr&&(hr.close(),hr=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MT="firebase-installations-database",LT=1,Ir="firebase-installations-store";let Sc=null;function wu(){return Sc||(Sc=If(MT,LT,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(Ir)}}})),Sc}async function ua(n,e){const t=qa(n),i=(await wu()).transaction(Ir,"readwrite"),s=i.objectStore(Ir),a=await s.get(t);return await s.put(e,t),await i.done,(!a||a.fid!==e.fid)&&Gm(n,e.fid),e}async function Ym(n){const e=qa(n),r=(await wu()).transaction(Ir,"readwrite");await r.objectStore(Ir).delete(e),await r.done}async function $a(n,e){const t=qa(n),i=(await wu()).transaction(Ir,"readwrite"),s=i.objectStore(Ir),a=await s.get(t),c=e(a);return c===void 0?await s.delete(t):await s.put(c,t),await i.done,c&&(!a||a.fid!==c.fid)&&Gm(n,c.fid),c}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Eu(n){let e;const t=await $a(n.appConfig,r=>{const i=xT(r),s=FT(n,i);return e=s.registrationPromise,s.installationEntry});return t.fid===ul?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function xT(n){const e=n||{fid:kT(),registrationStatus:0};return Jm(e)}function FT(n,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(Er.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=UT(n,t);return{installationEntry:t,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:qT(n)}:{installationEntry:e}}async function UT(n,e){try{const t=await RT(n,e);return ua(n.appConfig,t)}catch(t){throw qm(t)&&t.customData.serverCode===409?await Ym(n.appConfig):await ua(n.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function qT(n){let e=await zd(n.appConfig);for(;e.registrationStatus===1;)await Hm(100),e=await zd(n.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:r}=await Eu(n);return r||t}return e}function zd(n){return $a(n,e=>{if(!e)throw Er.create("installation-not-found");return Jm(e)})}function Jm(n){return $T(n)?{fid:n.fid,registrationStatus:0}:n}function $T(n){return n.registrationStatus===1&&n.registrationTime+xm<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BT({appConfig:n,heartbeatServiceProvider:e},t){const r=jT(n,t),i=AT(n,t),s=e.getImmediate({optional:!0});if(s){const h=await s.getHeartbeatsHeader();h&&i.append("x-firebase-client",h)}const a={installation:{sdkVersion:Fm,appId:n.appId}},c={method:"POST",headers:i,body:JSON.stringify(a)},l=await Km(()=>fetch(r,c));if(l.ok){const h=await l.json();return Bm(h)}else throw await jm("Generate Auth Token",l)}function jT(n,{fid:e}){return`${$m(n)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Iu(n,e=!1){let t;const r=await $a(n.appConfig,s=>{if(!Xm(s))throw Er.create("not-registered");const a=s.authToken;if(!e&&HT(a))return s;if(a.requestStatus===1)return t=zT(n,e),s;{if(!navigator.onLine)throw Er.create("app-offline");const c=GT(s);return t=KT(n,c),c}});return t?await t:r.authToken}async function zT(n,e){let t=await Kd(n.appConfig);for(;t.authToken.requestStatus===1;)await Hm(100),t=await Kd(n.appConfig);const r=t.authToken;return r.requestStatus===0?Iu(n,e):r}function Kd(n){return $a(n,e=>{if(!Xm(e))throw Er.create("not-registered");const t=e.authToken;return QT(t)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function KT(n,e){try{const t=await BT(n,e),r=Object.assign(Object.assign({},e),{authToken:t});return await ua(n.appConfig,r),t}catch(t){if(qm(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await Ym(n.appConfig);else{const r=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await ua(n.appConfig,r)}throw t}}function Xm(n){return n!==void 0&&n.registrationStatus===2}function HT(n){return n.requestStatus===2&&!WT(n)}function WT(n){const e=Date.now();return e<n.creationTime||n.creationTime+n.expiresIn<e+wT}function GT(n){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},n),{authToken:e})}function QT(n){return n.requestStatus===1&&n.requestTime+xm<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YT(n){const e=n,{installationEntry:t,registrationPromise:r}=await Eu(e);return r?r.catch(console.error):Iu(e).catch(console.error),t.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JT(n,e=!1){const t=n;return await XT(t),(await Iu(t,e)).token}async function XT(n){const{registrationPromise:e}=await Eu(n);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZT(n){if(!n||!n.options)throw Rc("App Configuration");if(!n.name)throw Rc("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!n.options[t])throw Rc(t);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Rc(n){return Er.create("missing-app-config-values",{valueName:n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zm="installations",eA="installations-internal",tA=n=>{const e=n.getProvider("app").getImmediate(),t=ZT(e),r=Cr(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},nA=n=>{const e=n.getProvider("app").getImmediate(),t=Cr(e,Zm).getImmediate();return{getId:()=>YT(t),getToken:i=>JT(t,i)}};function rA(){tn(new $t(Zm,tA,"PUBLIC")),tn(new $t(eA,nA,"PRIVATE"))}rA();kt(Lm,vu);kt(Lm,vu,"esm2017");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ha="analytics",iA="firebase_id",sA="origin",oA=60*1e3,aA="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Tu="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lt=new ga("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cA={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},At=new Rr("analytics","Analytics",cA);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lA(n){if(!n.startsWith(Tu)){const e=At.create("invalid-gtag-resource",{gtagURL:n});return lt.warn(e.message),""}return n}function eg(n){return Promise.all(n.map(e=>e.catch(t=>t)))}function uA(n,e){let t;return window.trustedTypes&&(t=window.trustedTypes.createPolicy(n,e)),t}function hA(n,e){const t=uA("firebase-js-sdk-policy",{createScriptURL:lA}),r=document.createElement("script"),i=`${Tu}?l=${n}&id=${e}`;r.src=t?t==null?void 0:t.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function dA(n){let e=[];return Array.isArray(window[n])?e=window[n]:window[n]=e,e}async function fA(n,e,t,r,i,s){const a=r[i];try{if(a)await e[a];else{const l=(await eg(t)).find(h=>h.measurementId===i);l&&await e[l.appId]}}catch(c){lt.error(c)}n("config",i,s)}async function pA(n,e,t,r,i){try{let s=[];if(i&&i.send_to){let a=i.send_to;Array.isArray(a)||(a=[a]);const c=await eg(t);for(const l of a){const h=c.find(g=>g.measurementId===l),f=h&&e[h.appId];if(f)s.push(f);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),n("event",r,i||{})}catch(s){lt.error(s)}}function mA(n,e,t,r){async function i(s,...a){try{if(s==="event"){const[c,l]=a;await pA(n,e,t,c,l)}else if(s==="config"){const[c,l]=a;await fA(n,e,t,r,c,l)}else if(s==="consent"){const[c,l]=a;n("consent",c,l)}else if(s==="get"){const[c,l,h]=a;n("get",c,l,h)}else if(s==="set"){const[c]=a;n("set",c)}else n(s,...a)}catch(c){lt.error(c)}}return i}function gA(n,e,t,r,i){let s=function(...a){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=mA(s,n,e,t),{gtagCore:s,wrappedGtag:window[i]}}function _A(n){const e=window.document.getElementsByTagName("script");for(const t of Object.values(e))if(t.src&&t.src.includes(Tu)&&t.src.includes(n))return t;return null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yA=30,vA=1e3;class wA{constructor(e={},t=vA){this.throttleMetadata=e,this.intervalMillis=t}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,t){this.throttleMetadata[e]=t}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const tg=new wA;function EA(n){return new Headers({Accept:"application/json","x-goog-api-key":n})}async function IA(n){var e;const{appId:t,apiKey:r}=n,i={method:"GET",headers:EA(r)},s=aA.replace("{app-id}",t),a=await fetch(s,i);if(a.status!==200&&a.status!==304){let c="";try{const l=await a.json();!((e=l.error)===null||e===void 0)&&e.message&&(c=l.error.message)}catch{}throw At.create("config-fetch-failed",{httpStatus:a.status,responseMessage:c})}return a.json()}async function TA(n,e=tg,t){const{appId:r,apiKey:i,measurementId:s}=n.options;if(!r)throw At.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw At.create("no-api-key")}const a=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},c=new SA;return setTimeout(async()=>{c.abort()},oA),ng({appId:r,apiKey:i,measurementId:s},a,c,e)}async function ng(n,{throttleEndTimeMillis:e,backoffCount:t},r,i=tg){var s;const{appId:a,measurementId:c}=n;try{await AA(r,e)}catch(l){if(c)return lt.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${c} provided in the "measurementId" field in the local Firebase config. [${l==null?void 0:l.message}]`),{appId:a,measurementId:c};throw l}try{const l=await IA(n);return i.deleteThrottleMetadata(a),l}catch(l){const h=l;if(!bA(h)){if(i.deleteThrottleMetadata(a),c)return lt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${c} provided in the "measurementId" field in the local Firebase config. [${h==null?void 0:h.message}]`),{appId:a,measurementId:c};throw l}const f=Number((s=h==null?void 0:h.customData)===null||s===void 0?void 0:s.httpStatus)===503?hh(t,i.intervalMillis,yA):hh(t,i.intervalMillis),g={throttleEndTimeMillis:Date.now()+f,backoffCount:t+1};return i.setThrottleMetadata(a,g),lt.debug(`Calling attemptFetch again in ${f} millis`),ng(n,g,r,i)}}function AA(n,e){return new Promise((t,r)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(t,i);n.addEventListener(()=>{clearTimeout(s),r(At.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function bA(n){if(!(n instanceof jt)||!n.customData)return!1;const e=Number(n.customData.httpStatus);return e===429||e===500||e===503||e===504}class SA{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function RA(n,e,t,r,i){if(i&&i.global){n("event",t,r);return}else{const s=await e,a=Object.assign(Object.assign({},r),{send_to:s});n("event",t,a)}}async function CA(n,e){const t=await n;window[`ga-disable-${t}`]=!e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function PA(){if(pl())try{await ml()}catch(n){return lt.warn(At.create("indexeddb-unavailable",{errorInfo:n==null?void 0:n.toString()}).message),!1}else return lt.warn(At.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function kA(n,e,t,r,i,s,a){var c;const l=TA(n);l.then(P=>{t[P.measurementId]=P.appId,n.options.measurementId&&P.measurementId!==n.options.measurementId&&lt.warn(`The measurement ID in the local Firebase config (${n.options.measurementId}) does not match the measurement ID fetched from the server (${P.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(P=>lt.error(P)),e.push(l);const h=PA().then(P=>{if(P)return r.getId()}),[f,g]=await Promise.all([l,h]);_A(s)||hA(s,f.measurementId),i("js",new Date);const m=(c=a==null?void 0:a.config)!==null&&c!==void 0?c:{};return m[sA]="firebase",m.update=!0,g!=null&&(m[iA]=g),i("config",f.measurementId,m),f.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NA{constructor(e){this.app=e}_delete(){return delete ei[this.app.options.appId],Promise.resolve()}}let ei={},Hd=[];const Wd={};let Cc="dataLayer",DA="gtag",Gd,rg,Qd=!1;function VA(){const n=[];if(fl()&&n.push("This is a browser extension environment."),vf()||n.push("Cookies are not available."),n.length>0){const e=n.map((r,i)=>`(${i+1}) ${r}`).join(" "),t=At.create("invalid-analytics-context",{errorInfo:e});lt.warn(t.message)}}function OA(n,e,t){VA();const r=n.options.appId;if(!r)throw At.create("no-app-id");if(!n.options.apiKey)if(n.options.measurementId)lt.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${n.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw At.create("no-api-key");if(ei[r]!=null)throw At.create("already-exists",{id:r});if(!Qd){dA(Cc);const{wrappedGtag:s,gtagCore:a}=gA(ei,Hd,Wd,Cc,DA);rg=s,Gd=a,Qd=!0}return ei[r]=kA(n,Hd,Wd,e,Gd,Cc,t),new NA(n)}function MA(n=_l()){n=we(n);const e=Cr(n,ha);return e.isInitialized()?e.getImmediate():LA(n)}function LA(n,e={}){const t=Cr(n,ha);if(t.isInitialized()){const i=t.getImmediate();if(xn(e,t.getOptions()))return i;throw At.create("already-initialized")}return t.initialize({options:e})}async function xA(){if(fl()||!vf()||!pl())return!1;try{return await ml()}catch{return!1}}function Yd(n,e){n=we(n),CA(ei[n.app.options.appId],e).catch(t=>lt.error(t))}function ig(n,e,t,r){n=we(n),RA(rg,ei[n.app.options.appId],e,t,r).catch(i=>lt.error(i))}const Jd="@firebase/analytics",Xd="0.10.17";function FA(){tn(new $t(ha,(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return OA(r,i,t)},"PUBLIC")),tn(new $t("analytics-internal",n,"PRIVATE")),kt(Jd,Xd),kt(Jd,Xd,"esm2017");function n(e){try{const t=e.getProvider(ha).getImmediate();return{logEvent:(r,i,s)=>ig(t,r,i,s)}}catch(t){throw At.create("interop-component-reg-failed",{reason:t})}}}FA();const UA={apiKey:"AIzaSyD-sM437iKLkppSH3LqoBIJk6sTsuTRWvI",authDomain:"tl-chess.firebaseapp.com",projectId:"tl-chess",storageBucket:"tl-chess.firebasestorage.app",messagingSenderId:"80372908391",appId:"1:80372908391:web:66d140e4d794abccfb6fc2",measurementId:"G-YEQMK3M8BT"},es={bullet:{label:"Пуля · 1+0",base:6e4,increment:0},blitz:{label:"Блиц · 3+2",base:18e4,increment:2e3},rapid:{label:"Рапид · 10+0",base:6e5,increment:0},correspondence:{label:"Заочные · 1 день",base:864e5,increment:0}};function qA(n,e,t){const r=n-e,s=[500,640,760,849,909,949,969,983,990][Math.min(8,Math.floor((Math.abs(r)+50)/100))],a=r>=0?s:1e3-s,c=(n<700?60:30)*(t-a)/1e3,l=Math.sign(c)*Math.floor(Math.abs(c)+.5);return Math.max(0,Math.min(4e3,n+l))}function sg(n){const e=String(n||"").trim().replace(/^@/,"").toLowerCase();if(!/^[a-z0-9_]{3,20}$/.test(e))throw new Error("Юзернейм должен содержать 3–20 латинских букв, цифр или _.");return e}function Ba(n){const e=String(n||"").trim();if(!e)return"";let t;try{t=new URL(e)}catch{throw new Error("Укажи прямую HTTPS-ссылку на изображение.")}if(e.length>1e3||t.protocol!=="https:"||t.username||t.password||t.port||!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(t.hostname)||/^(?:\d+\.)+\d+$/.test(t.hostname))throw new Error("Укажи прямую HTTPS-ссылку на изображение.");return t.href}function og(n){return n?new Promise((e,t)=>{const r=new Image;r.referrerPolicy="no-referrer";const i=a=>{clearTimeout(s),r.onload=null,r.onerror=null,a?e():t(new Error("По ссылке не удалось открыть изображение."))},s=setTimeout(()=>i(!1),1e4);r.onload=()=>i(r.naturalWidth>0&&r.naturalHeight>0),r.onerror=()=>i(!1),r.src=n}):Promise.resolve()}function Zd(n){const e=new hn;for(const t of n)e.move({from:t.from,to:t.to,...t.promotion?{promotion:t.promotion}:{}});return Au(e)}function Au(n){return n.isCheckmate()?{outcome:n.turn()==="w"?"black":"white",reason:"checkmate"}:n.isDraw()?{outcome:"draw",reason:"draw"}:null}function $A(n){var e;return n.isCheck()&&((e=n.board().flat().find(t=>t&&t.type==="k"&&t.color===n.turn()))==null?void 0:e.square)||null}const li="mCzn10QCDWcelEHGlqoIY5YnTcE2",bu=Tf(UA),Ct=rE(bu),Ht=nT(bu),dt=(n,e)=>tT(Ht,n,e),nt=()=>yT(),Gr=n=>{var e;return Math.floor(((e=n==null?void 0:n.toMillis)==null?void 0:e.call(n))||0)},Pt=n=>{throw Object.assign(new Error(n),{code:"app/error"})};function BA(){return[...crypto.getRandomValues(new Uint8Array(12))].map(n=>n.toString(16).padStart(2,"0")).join("")}function ef(n,e){const t=new hn,r=[];for(const c of e.moves){const l=t.move({from:c.from,to:c.to,...c.promotion?{promotion:c.promotion}:{}});r.push(l.san)}const i=Math.max(0,Gr(e.turnAt)-Gr(e.prevTurnAt)),s=e.moves.length?es[e.mode].increment:0,a={white:e.whiteMs,black:e.blackMs};if(e.status==="active"&&e.moves.length){const c=e.turn==="w"?"black":"white";a[c]=Math.max(0,a[c]-i+s)}return{...e,id:n,fen:t.fen(),san:r,result:Au(t),remaining:a,lastMoveAt:Gr(e.turnAt),readyAtMs:Gr(e.readyAt)}}function jA(n){return{name:"Игрок "+n.slice(0,6),rating:n===li?1500:700,games:0,wins:0,draws:0,losses:0,ratedAllowed:!0,lastRatedGame:""}}function zA(){let n,e=!1;const t=new Promise(C=>{const v=kh(Ct,U=>{v(),C(U)})});async function r(C){if(!C)return null;const v=dt("profiles",C.uid);return await bc(Ht,async U=>{(await U.get(v)).exists()||U.set(v,jA(C.uid))}),{uid:C.uid,profile:(await Ro(v)).data()}}async function i(){return await t,Ct.currentUser||Pt("Войди в профиль через Google или почту."),r(Ct.currentUser)}async function s(C,v,U){if(C==="logout")return await Kv(Ct),null;let F;if(C==="google")try{F=await hw(Ct,new Gt)}catch($){if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes($.code))return await _w(Ct,new Gt),null;throw $}else C==="register"?F=await $v(Ct,v,U):F=await Bv(Ct,v,U);return r(F.user)}async function a(C,v={}){const U=await i(),F=U.uid;if(C==="profile"){const K=sg(v.username),se=Ba(v.avatarUrl);if(typeof v.name!="string"||v.name.length<3||v.name.length>20)throw new Error("Ник должен содержать 3–20 символов.");const H=dt("profiles",F),T=dt("handles",K);return await bc(Ht,async _=>{const w=await _.get(H);w.exists()||Pt("Профиль не найден.");const E=w.data().username||"",I=await _.get(T),b=E&&E!==K?dt("handles",E):null,y=b?await _.get(b):null;if(I.exists()&&I.data().uid!==F)throw new Error("Этот юзернейм уже занят.");I.exists()||_.set(T,{uid:F}),b&&(y!=null&&y.exists())&&y.data().uid===F&&_.delete(b),_.update(H,{name:v.name,username:K,avatarUrl:se})}),(await Ro(H)).data()}if(C==="lobby")return(await Ac(Ao(To(Ht,"games"),bo("status","==","waiting"),bo("visibility","==","public"),So(50)))).docs.map(se=>({...se.data(),id:se.id})).filter(se=>se.white!==F);if(C==="create"){const K=BA(),se=v.mode||"blitz",H=v.rated!==!1;return es[se]||Pt("Неизвестный режим."),H&&!U.profile.ratedAllowed&&Pt("Рейтинговые партии временно недоступны."),await fT(dt("games",K),{white:F,black:null,whiteName:U.profile.name,blackName:"",whiteRating:U.profile.rating,blackRating:0,status:"waiting",visibility:v.public?"public":"invite",mode:se,rated:H,moves:[],turn:"w",whiteMs:es[se].base,blackMs:es[se].base,turnAt:nt(),prevTurnAt:nt(),createdAt:nt(),updatedAt:nt(),readyAt:nt(),readyWhite:!1,readyBlack:!1,drawOffer:"",claimBy:"",claimOutcome:"",outcome:"",reason:"",settled:!1}),{id:K}}const $=dt("games",v.id);if(C==="get"){const K=await Ro($);return K.exists()||Pt("Партия не найдена."),ef(K.id,K.data())}if(C==="report"){const K=jd(Ht);K.update($,{status:"review",updatedAt:nt()}),K.set(dt("reports",v.id),{gameId:v.id,reporter:F,suspect:v.suspect,sampleCount:v.evidence.length,matchCount:v.evidence.length,evidence:v.evidence,createdAt:nt(),status:"pending",kind:"engine-match"}),await K.commit();return}if(C.startsWith("admin_")){if(F!==li&&Pt("Нет доступа."),C==="admin_rating")return(!Number.isInteger(v.rating)||v.rating<0||v.rating>4e3)&&Pt("Рейтинг должен быть от 0 до 4000."),$d(dt("profiles",v.uid),{rating:v.rating});if(C==="admin_restrict")return $d(dt("profiles",v.uid),{ratedAllowed:v.allowed});if(C==="admin_resolve"){const K=jd(Ht);return K.update($,v.void?{status:"cancelled",reason:"review-void",updatedAt:nt()}:{status:"active",turnAt:nt(),prevTurnAt:nt(),updatedAt:nt()}),K.update(dt("reports",v.id),{status:v.void?"void":"dismissed"}),K.commit()}}return bc(Ht,async K=>{const se=await K.get($);se.exists()||Pt("Партия не найдена.");const H=se.data(),T=H.white===F,_=I=>K.update($,{...I,updatedAt:nt()});if(C==="join"){(H.status!=="waiting"||T)&&Pt("Комната уже занята."),_({black:F,blackName:U.profile.name,blackRating:U.profile.rating,status:"ready",readyAt:nt()});return}if(C==="ready"){if(H.status!=="ready")return;const I=H.readyWhite||T,b=H.readyBlack||!T;_({readyWhite:I,readyBlack:b,status:I&&b?"active":"ready",...I&&b?{turnAt:nt(),prevTurnAt:nt()}:{}});return}if(C==="cancel"||C==="start_timeout"){_({status:"cancelled",reason:C==="cancel"?"cancelled":"start-timeout"});return}if(C==="move"){const I=new hn;for(const Le of H.moves)I.move({from:Le.from,to:Le.to,...Le.promotion?{promotion:Le.promotion}:{}});const b=I.move(v.move);b||Pt("Недопустимый ход.");const y=Gr(H.turnAt)-Gr(H.prevTurnAt),Ee=H.moves.length?es[H.mode].increment:0;_({moves:[...H.moves,{from:b.from,to:b.to,promotion:b.promotion||""}],turn:H.turn==="w"?"b":"w",turnAt:nt(),prevTurnAt:H.turnAt,drawOffer:"",...H.turn==="w"?{blackMs:H.blackMs-y+Ee}:{whiteMs:H.whiteMs-y+Ee}});return}if(C==="offer_draw"||C==="decline_draw"){_({drawOffer:C==="offer_draw"?F:""});return}if(C==="claim"){const I=Zd(H.moves);if(H.status!=="active"||H.white!==F&&H.black!==F||!I||H.claimBy)return;_({claimBy:F,claimOutcome:I.outcome});return}let w,E;if(C==="resign")w=T?"black":"white",E="resignation";else if(C==="timeout")w=H.turn==="w"?"black":"white",E="timeout";else if(C==="accept_draw")w="draw",E="agreement";else if(C==="accept_claim"){const I=Zd(H.moves);(!I||!H.claimBy||H.claimBy===F||I.outcome!==H.claimOutcome)&&Pt("Результат партии не подтверждён."),w=I.outcome,E="claim"}else Pt("Неизвестное действие.");if(H.rated){const I=dt("profiles",H.white),b=dt("profiles",H.black),[y,Ee]=await Promise.all([K.get(I),K.get(b)]),Le=y.data(),Vt=Ee.data(),_e=w==="draw"?500:w==="white"?1e3:0;for(const[Xe,Se,bt,Ot]of[[I,Le,_e,Vt.rating],[b,Vt,1e3-_e,Le.rating]])K.update(Xe,{rating:qA(Se.rating,Ot,bt),games:Se.games+1,wins:Se.wins+(bt===1e3?1:0),draws:Se.draws+(bt===500?1:0),losses:Se.losses+(bt===0?1:0),lastRatedGame:v.id})}_({status:"finished",outcome:w,reason:E,settled:H.rated})})}async function c(C){if(!C)return null;const v=await Ro(dt("profiles",C));return v.exists()?v.data():null}function l(C,v,U){return Bd(dt("games",C),{includeMetadataChanges:!0},F=>{if(!F.metadata.hasPendingWrites)try{F.exists()&&v(ef(C,F.data()))}catch($){U==null||U($)}},U)}function h(C,v){let U=()=>{},F=!1;return t.then(async()=>{if(!Ct.currentUser){v==null||v();return}F||(U=Bd(Ao(To(Ht,"profiles"),uT("rating","desc"),So(50)),$=>C($.docs.map(K=>K.data())),v))}).catch(v),()=>{F=!0,U()}}async function f(){return await i(),(await Ac(Ao(To(Ht,"games"),bo("status","==","active"),So(50)))).docs.map(v=>({...v.data(),id:v.id})).filter(v=>v.white!==Ct.currentUser.uid&&v.black!==Ct.currentUser.uid)}async function g(){return await i(),(await Ac(Ao(To(Ht,"reports"),bo("status","==","pending"),So(50)))).docs.map(v=>({...v.data(),id:v.id}))}function m(C){return kh(Ct,async v=>{try{C(v?await r(v):null)}catch(U){C(null,U)}})}async function P(C){e=C,!C&&n&&Yd(n,!1),C&&await xA()&&(n||(n=MA(bu)),Yd(n,e))}async function N(C){e&&n&&ig(n,C)}return{signIn:i,login:s,onUser:m,request:a,publicProfile:c,watchGame:l,watchLeaderboard:h,reports:g,liveGames:f,analyticsConsent:P,metric:N}}function ag(n,e=10,t){return new Promise((r,i)=>{if(t!=null&&t.aborted){i(new Error("Анализ остановлен."));return}const s=new Worker(new URL("./engine/stockfish-19-lite-single.js",document.baseURI));let a=!1,c=0;const l=(g,m)=>{a||(a=!0,clearTimeout(f),s.terminate(),t==null||t.removeEventListener("abort",h),g?i(g):r(m))},h=()=>l(new Error("Анализ остановлен.")),f=setTimeout(()=>l(new Error("Stockfish не ответил вовремя.")),45e3);t==null||t.addEventListener("abort",h,{once:!0}),s.onerror=()=>l(new Error("Не удалось загрузить Stockfish.")),s.onmessage=g=>{for(const m of String(g.data).split(`
`))c===0&&m==="uciok"?(c=1,s.postMessage("isready")):c===1&&m==="readyok"?(c=2,s.postMessage("position fen "+n),s.postMessage("go depth "+e)):c===2&&m.startsWith("bestmove ")&&l(null,m.split(" ")[1])},s.postMessage("uci")})}async function cg(n,e,t=10,r){const i=new hn,s=[];for(let a=0;a<n.length&&s.length<t;a++){const c=n[a];if(i.turn()===e){const h=await ag(i.fen(),8,r),f=c.from+c.to+(c.promotion||"");s.push({ply:a+1,played:f,best:h})}i.move({from:c.from,to:c.to,...c.promotion?{promotion:c.promotion}:{}})}return s}const ja=[{id:"brilliant",label:"Блестящий",symbol:"!!",color:"#1bbfae",image:null},{id:"great",label:"Отличный",symbol:"!",color:"#59b8e9",image:null},{id:"best",label:"Лучший",symbol:"★",color:"#78b84a",image:null},{id:"excellent",label:"Превосходный",symbol:"✦",color:"#84b957",image:null},{id:"good",label:"Хороший",symbol:"✓",color:"#81a969",image:null},{id:"book",label:"Теоретический",symbol:"▤",color:"#ad8861",image:null},{id:"inaccuracy",label:"Неточность",symbol:"?!",color:"#e5ae42",image:null},{id:"mistake",label:"Ошибка",symbol:"?",color:"#e88642",image:null},{id:"blunder",label:"Грубая ошибка",symbol:"??",color:"#dc5555",image:null},{id:"forced",label:"Вынужденный",symbol:"□",color:"#8d91a0",image:null}],Pc={green:"#64bd54",orange:"#ed9c3c",red:"#e45d5d",blue:"#539ce5"};function da(n,e=!1){const t="abcdefgh".indexOf(n[0]),r=Number(n[1])-1;return{x:(e?7-t:t)*100+50,y:(e?r:7-r)*100+50}}function KA(n,e,t=!1){const r=da(n,t),i=da(e,t),s=i.x-r.x,a=i.y-r.y;if(!s&&!a)return"";const l=Math.abs(s)===200&&Math.abs(a)===100||Math.abs(s)===100&&Math.abs(a)===200?Math.abs(s)===200?{x:i.x,y:r.y}:{x:r.x,y:i.y}:null,h=l||r,f=Math.hypot(i.x-h.x,i.y-h.y),g={x:i.x-(i.x-h.x)/f*12,y:i.y-(i.y-h.y)/f*12};return"M "+r.x+" "+r.y+(l?" L "+l.x+" "+l.y:"")+" L "+g.x+" "+g.y}const HA="http://www.w3.org/2000/svg";function an(n,e={}){const t=document.createElementNS(HA,n);for(const[r,i]of Object.entries(e))t.setAttribute(r,String(i));return t}function WA({board:n,overlay:e,getContext:t,onChange:r}){let i=!1,s="green",a=null,c=null,l=null,h=!1;const f=new Map;function g(v){const U=n.getBoundingClientRect(),F=Math.floor((v.clientX-U.left)/U.width*8),$=Math.floor((v.clientY-U.top)/U.height*8);return F<0||F>7||$<0||$>7?null:t().flipped?"hgfedcba"[F]+String($+1):"abcdefgh"[F]+String(8-$)}function m(){const v=t().key;return f.has(v)||f.set(v,[]),f.get(v)}function P(v,U){if(!v||!U)return;const F=m(),$=F.findIndex(K=>K.from===v&&K.to===U&&K.color===s);$>=0?F.splice($,1):F.push({from:v,to:U,color:s}),C()}function N(v,U,F,$=!1){const K=$?"#41d38a":Pc[v.color];if(v.from===v.to){const H=da(v.from,F);e.append(an("rect",{x:H.x-47,y:H.y-47,width:94,height:94,rx:4,fill:K,opacity:.48}));return}const se=$?"arrow-engine":"arrow-"+v.color;e.append(an("path",{d:KA(v.from,v.to,F),fill:"none",stroke:K,"stroke-width":$?14:18,"stroke-linecap":"round","stroke-linejoin":"round","marker-end":"url(#"+se+")",opacity:$?.95:.78}))}function C(){const v=t(),U=an("defs");for(const[$,K]of[...Object.entries(Pc),["engine","#41d38a"]]){const se=an("marker",{id:"arrow-"+$,viewBox:"0 0 12 12",refX:10,refY:6,markerWidth:3.2,markerHeight:3.2,orient:"auto",markerUnits:"strokeWidth"});se.append(an("path",{d:"M 0 0 L 12 6 L 0 12 L 3 6 Z",fill:K})),U.append(se)}e.replaceChildren(U);for(const $ of m())N($,U,v.flipped);l&&N(l,U,v.flipped),v.hint&&/^[a-h][1-8][a-h][1-8]/.test(v.hint)&&N({from:v.hint.slice(0,2),to:v.hint.slice(2,4)},U,v.flipped,!0);const F=ja.find($=>$.id===v.mark);if(F&&v.last){const $=da(v.last,v.flipped),K=an("g"),se=$.x+27,H=$.y-27;if(F.image)K.append(an("image",{href:F.image,x:se-20,y:H-20,width:40,height:40}));else{K.append(an("circle",{cx:se,cy:H,r:21,fill:F.color,stroke:"#fff","stroke-width":2}));const T=an("text",{x:se,y:H+6,"text-anchor":"middle",fill:"#fff","font-size":F.symbol.length>1?18:24,"font-weight":800,stroke:"none"});T.textContent=F.symbol,K.append(T)}e.append(K)}}return n.addEventListener("contextmenu",v=>v.preventDefault()),n.addEventListener("pointerdown",v=>{if(!i&&v.button!==2)return;const U=g(v);U&&(v.preventDefault(),c={sq:U,x:v.clientX,y:v.clientY,button:v.button},n.setPointerCapture(v.pointerId))}),n.addEventListener("pointermove",v=>{if(!c)return;const U=g(v);U&&Math.hypot(v.clientX-c.x,v.clientY-c.y)>7&&(l={from:c.sq,to:U,color:s},C())}),n.addEventListener("pointerup",v=>{if(!c)return;const U=c,F=g(v);if(c=null,l=null,h=!0,setTimeout(()=>{h=!1},0),!F){C();return}Math.hypot(v.clientX-U.x,v.clientY-U.y)>7||U.button===2?(P(U.sq,F),a=null):a?(P(a,F),a=null):(a=F,l={from:F,to:F,color:s},C())}),n.addEventListener("pointercancel",()=>{c=null,l=null,C()}),n.addEventListener("click",v=>{var U;if(h){v.preventDefault(),v.stopImmediatePropagation();return}if(i&&v.detail===0){const F=(U=v.target.closest("[data-square]"))==null?void 0:U.dataset.square;if(!F)return;v.preventDefault(),v.stopImmediatePropagation(),a?(P(a,F),a=null,l=null,C()):(a=F,l={from:F,to:F,color:s},C())}},!0),{render:C,toggle(){return i=!i,a=null,l=null,n.classList.toggle("drawing",i),document.getElementById("draw-toggle").setAttribute("aria-pressed",String(i)),document.getElementById("draw-tools").hidden=!i,r==null||r(i),C(),i},color(v){Pc[v]&&(s=v)},clear(){f.set(t().key,[]),a=null,l=null,C()}}}const GA=Object.assign({});for(const n of ja)for(const e of["png","webp","svg"]){const t=GA["/image/moves/"+n.id+"."+e];if(t){n.image=t;break}}function QA(n,e,t){return n===t?e:"classic"}function YA(n,e,t=!1){return n?t||!e?null:n.white===e?"w":n.black===e?"b":null:"w"}const JA={k:"King",q:"Queen",r:"Rook",b:"Bishop",n:"Knight",p:"Pawn"},XA={w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}},fa=[{id:"classic",name:"Классика"},{id:"outline",name:"Контур"},{id:"graphite",name:"Графит"},{id:"amethyst",name:"Аметист"}];function lg(n){var e;return((e=fa.find(t=>t.id===n))==null?void 0:e.name)||(n==="blue"?"Синий":n.replace(/[_-]/g," "))}const ug=Object.assign({}),hl=Object.assign({});function ZA(){const n=new Set(fa.map(e=>e.id));for(const e of Object.keys(ug)){const t=e.split("/")[3];/^[a-z0-9_-]+$/.test(t)&&n.add(t)}return Object.keys(hl).some(e=>e.includes("_Skin_1."))&&n.add("blue"),[...n]}function tf(n,e,t){const r=JA[n],i=e==="w"?"white":"black";for(const s of["png","webp","svg"]){const a=ug["../image/pieces/"+t+"/"+i+"/"+r+"."+s];if(a)return{url:a,blackFilter:!1}}if(t==="blue"&&e==="b")for(const s of["png","webp","svg"]){const a=hl["../image/"+r+"_Skin_1."+s];if(a)return{url:a,blackFilter:!1}}if(t==="classic")for(const s of["png","webp","svg"]){const a=hl["../image/"+r+"_default."+s];if(a)return{url:a,blackFilter:e==="b"}}return null}function za(n,e="classic",t=null){const r=QA(n.color,e,t),i=fa.some(c=>c.id===r),s=tf(n.type,n.color,r)||(r!=="classic"?tf(n.type,n.color,"classic"):null);if(s){const c=document.createElement("img");return c.src=s.url,c.alt="",c.draggable=!1,c.className="chess-piece"+(s.blackFilter?" classic-black":"")+(i&&r!=="classic"?" art-style-"+r:""),c}const a=document.createElement("span");return a.className="chess-piece piece-glyph "+(n.color==="w"?"glyph-white":"glyph-black")+(r!=="classic"&&fa.some(c=>c.id===r)?" glyph-style-"+r:""),a.textContent=XA[n.color][n.type]+"︎",a.setAttribute("aria-hidden","true"),a}const dl=[["lavender","Лаванда","#e0dced","#81799e"],["wood","Орех","#ead3ac","#99704c"],["forest","Лес","#e2e8c9","#648168"],["ocean","Океан","#d5e6ef","#527b99"],["sand","Песок","#f0dfbe","#b49164"],["slate","Сланец","#d9dfe4","#697887"],["rose","Роза","#eed9df","#a17589"],["mint","Мята","#d9eee3","#659889"],["cherry","Вишня","#efd5c8","#a35d59"],["ice","Лёд","#dbeaf0","#7499ad"],["olive","Олива","#e6e3bd","#818854"],["coffee","Кофе","#e4cdb5","#86634f"],["indigo","Индиго","#d9def2","#626eaa"],["pearl","Жемчуг","#ece8e0","#8a8581"],["plum","Слива","#e6d5e6","#916b96"],["copper","Медь","#f0d8bc","#ad7354"]].map(([n,e,t,r])=>({id:n,name:e,light:t,dark:r}));function Su(n){return dl.find(e=>e.id===n)||dl[0]}function Ru(n,e){const t=Su(e);return n.style.setProperty("--light",t.light),n.style.setProperty("--dark",t.dark),t}const A=n=>document.getElementById(n),ie=zA();let ui=new hn,q=null,k=null,_t=null,ti,st=null,mt=!1,kc=!1,dr=localStorage.getItem("tl-server-metrics")==="yes",Nc="";const hg=ZA();let un=localStorage.getItem("tl-chess-my-skin")||localStorage.getItem("tl-chess-black-skin")||"classic";hg.includes(un)||(un="classic");const dg=()=>YA(k,q==null?void 0:q.uid,!!k&&(oe==null?void 0:oe.id)===k.id);let nf="play",ni=!1,fg,Ft,oe=null;const ts=new Map;let Dt=null,Dc="",rf,Vc=!1;const hi=new Map;let Tr=!1,Pn,mr="",sf=new Set,Oc=new Set;const of=n=>n==="w"?"Белые":"Чёрные";function Ii(){return k?k.moves:ui.history({verbose:!0})}function Ka(){if(Dt===null)return k?new hn(k.fen):ui;const n=new hn;for(const e of Ii().slice(0,Dt))n.move({from:e.from,to:e.to,...e.promotion?{promotion:e.promotion}:{}});return n}const Es=()=>(k==null?void 0:k.id)||"local";function Ar(){return Dt===null?Ii().length:Dt}function Is(){return(q==null?void 0:q.uid)===li&&(!k||(oe==null?void 0:oe.id)===k.id&&k.white!==q.uid&&k.black!==q.uid)}const Ha=WA({board:A("board"),overlay:A("board-overlay"),getContext:()=>{const n=Ar(),e=Ii()[n-1];return{key:Es()+":"+Ka().fen(),flipped:mt,hint:Is()?mr:"",mark:hi.get(Es()+":"+n),last:e==null?void 0:e.to}}}),eb=n=>{const e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS(e.namespaceURI,"use");return t.setAttribute("href","#i-"+n),e.append(t),e};function ke(n=""){A("notice").textContent=n,A("notice").hidden=!n}function tb(n){const e=(n==null?void 0:n.code)||"";return e==="server/connection"?"Связь потеряна. Переподключаемся.":e==="server/unavailable"?"Сервер не подключён. Локальная тренировка доступна.":e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"Неверная почта или пароль.":e==="auth/email-already-in-use"?"Эта почта уже зарегистрирована.":e==="auth/unauthorized-domain"?"Вход через Google сейчас недоступен.":e==="auth/operation-not-allowed"?"Этот способ входа сейчас недоступен.":e==="auth/too-many-requests"?"Слишком много попыток. Попробуй позже.":e.includes("permission-denied")?"Нет доступа к партии. Проверь аккаунт и код.":e.includes("network")||e.includes("unavailable")||e.includes("internal")?"Сервер недоступен. Проверь подключение.":e.includes("not-found")?"Партия или серверная функция не найдена.":e.startsWith("server/")&&n.message?n.message:e.includes("/")?"Не удалось подключиться к онлайн сервису. Попробуй позже.":(n==null?void 0:n.message)||"Не удалось выполнить действие."}function Nr(n){ke(tb(n))}async function Te(n){try{await n()}catch(e){Nr(e)}}function Cu(n){dr&&ie.metric(n).catch(()=>{})}function Qn(n,e=!0){(!["play","leaders","profile","settings","admin"].includes(n)||n==="admin"&&(q==null?void 0:q.uid)!==li)&&(n="play");const t=nf!==n;nf=n,t&&window.scrollTo(0,0),document.querySelectorAll(".view").forEach(r=>{r.hidden=r.id!==n+"-view"}),document.querySelectorAll("[data-view]").forEach(r=>{const i=r.dataset.view===n;r.classList.toggle("active",i),i?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}),n==="admin"&&Te(Nu),e&&location.hash!=="#"+n&&history.replaceState(null,"","#"+n)}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>Qn(n.dataset.view));document.querySelector(".brand").onclick=n=>{n.preventDefault(),Qn("play")};window.addEventListener("hashchange",()=>Qn(location.hash.slice(1),!1));let gr=Su(localStorage.getItem("tl-chess-board")).id;Ru(document.querySelector(".board-frame"),gr);function Mc(){const n=A("appearance-board");Ru(n,gr);const e=document.createDocumentFragment();for(const[t,r]of new hn().board().entries())for(const[i,s]of r.entries()){const a=document.createElement("div");a.className="preview-cell "+((t+i)%2?"preview-dark":"preview-light"),s&&a.append(za(s,un,"w")),e.append(a)}n.replaceChildren(e),A("preview-label").textContent=Su(gr).name+" · "+lg(un);for(const t of A("board-themes").children)t.setAttribute("aria-pressed",String(t.dataset.id===gr));for(const t of A("piece-skins").children)t.setAttribute("aria-pressed",String(t.dataset.id===un))}function af(n,e,t){const r=document.createElement("button");r.type="button",r.className="theme-choice",r.dataset.id=n;const i=document.createElement("span");i.className="choice-title",i.textContent=e;const s=document.createElement("span");return s.className="choice-tick",s.textContent="✓",s.setAttribute("aria-hidden","true"),r.append(t,i,s),r}function nb(){const n=A("board-themes"),e=A("piece-skins");for(const t of dl){const r=document.createElement("span");r.className="board-swatch",r.style.setProperty("--sw-light",t.light),r.style.setProperty("--sw-dark",t.dark),r.setAttribute("aria-hidden","true");const i=af(t.id,t.name,r);i.onclick=()=>{gr=t.id,localStorage.setItem("tl-chess-board",gr),Ru(document.querySelector(".board-frame"),gr),Mc()},n.append(i)}for(const t of hg){const r=document.createElement("span");r.className="piece-swatch",r.setAttribute("aria-hidden","true");for(const s of["r","n","q"]){const a=document.createElement("span");a.className="sample-piece",a.append(za({type:s,color:"w"},t,"w")),r.append(a)}const i=af(t,lg(t),r);i.onclick=()=>{un=t,localStorage.setItem("tl-chess-my-skin",un),Mc(),yt()},e.append(i)}Mc()}function cf(n,e){const t=document.createElement("span");return t.className="coord "+e,t.textContent=n,t.setAttribute("aria-hidden","true"),t}function yt(){var w,E,I,b;const n=Ka(),e=A("board"),t=mt?"hgfedcba":"abcdefgh",r=mt?"12345678":"87654321",i=Dt!==null||k&&k.result?!1:k?k.status==="active"&&k.id!==(oe==null?void 0:oe.id)&&k[n.turn()==="w"?"white":"black"]===(q==null?void 0:q.uid):!n.isGameOver(),s=$A(n),a=Dt===null?k?k.result:Au(n):null,c=st&&i?n.moves({square:st,verbose:!0}):[],l=s&&i&&!st&&!a?n.moves({verbose:!0}):[],h=Ii()[Ar()-1],f=(E=(w=document.activeElement)==null?void 0:w.dataset)==null?void 0:E.square,g=h&&((I=e.querySelector('[data-square="'+h.from+'"]'))==null?void 0:I.getBoundingClientRect()),m=n.fen(),P=Nc&&Nc!==m&&g&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches,N=document.createDocumentFragment();for(const[y,Ee]of[...r].entries())for(const[Le,Vt]of[...t].entries()){const _e=Vt+Ee,Xe=n.get(_e),Se=document.createElement("button"),bt=("abcdefgh".indexOf(Vt)+Number(Ee))%2===1,Ot=c.find(pe=>pe.to===_e),at=l.find(pe=>pe.to===_e);Se.className="square "+(bt?"dark":"light")+(s===_e?" checked-king":"")+(l.some(pe=>pe.from===_e)?" escape-source":"")+(at?" escape-target":"")+(at!=null&&at.captured?" escape-capture":"")+(st===_e?" selected":"")+(h&&(h.from===_e||h.to===_e)?" last":"")+(mr&&(mr.slice(0,2)===_e||mr.slice(2,4)===_e)?" hint-square":"")+(Ot?" target":"")+(Ot!=null&&Ot.captured?" capture":""),Se.setAttribute("aria-label",_e+(Xe?" "+of(Xe.color)+" "+Xe.type:"")),Se.setAttribute("aria-pressed",String(st===_e)),Se.dataset.square=_e,Se.onkeydown=pe=>{var Rt;const Jn={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[pe.key];if(!Jn)return;pe.preventDefault();const St=Le+Jn[0],Xn=y+Jn[1];St>=0&&St<8&&Xn>=0&&Xn<8&&((Rt=e.children[Xn*8+St])==null||Rt.focus())},Xe&&Se.append(za(Xe,un,dg())),Le===0&&Se.append(cf(Ee,"rank")),y===7&&Se.append(cf(Vt,"file")),Se.onclick=()=>Te(()=>ib(_e,Xe,Ot,i)),N.append(Se)}if(e.replaceChildren(N),P){const y=e.querySelector('[data-square="'+h.to+'"] .chess-piece');if(y){const Ee=y.getBoundingClientRect();y.animate([{transform:"translate("+(g.left-Ee.left)+"px,"+(g.top-Ee.top)+"px)"},{transform:"translate(0,0)"}],{duration:190,easing:"cubic-bezier(.2,.75,.25,1)"})}}Nc=m,Ha.render(),f&&((b=e.querySelector('[data-square="'+f+'"]'))==null||b.focus({preventScroll:!0}));const C=n.turn(),v=!!a||(k==null?void 0:k.status)==="finished",U=(k==null?void 0:k.status)==="waiting";A("accept-claim").hidden=!0,A("mode-badge").lastChild.textContent=k?" Онлайн":" Тренировка";const F=y=>(k==null?void 0:k[y==="w"?"whiteName":"blackName"])||of(y);A("top-name").textContent=F(mt?"w":"b"),A("bottom-name").textContent=F(mt?"b":"w"),Pu();const $=(a==null?void 0:a.outcome)||(k==null?void 0:k.outcome),K=$==="draw"?"Ничья":$==="white"?"Победили белые":$==="black"?"Победили чёрные":"Партия завершена";A("status").textContent=(k==null?void 0:k.status)==="review"?"На проверке":(k==null?void 0:k.status)==="ready"?"Ожидание готовности":(k==null?void 0:k.status)==="cancelled"?"Комната закрыта":U?"Ожидание соперника":v?K:s?"Шах":"Ход "+(C==="w"?"белых":"чёрных"),A("status-detail").textContent=v?(a==null?void 0:a.reason)==="checkmate"?"Мат":"Игра окончена":s?"Король под боем":U?"Отправь ссылку сопернику":(k==null?void 0:k.status)==="ready"?"Подтверди готовность":(k==null?void 0:k.status)==="review"?"Партия приостановлена":st?"Выбери поле для хода":"",A("turn-indicator").classList.toggle("black",C==="b"),A("turn-indicator").classList.toggle("in-check",!!s&&!v);const se=v?(a==null?void 0:a.reason)==="checkmate"?"Мат · "+K:K:s&&(!k||k.status==="active")?"Шах":"",H=k&&q&&[k.white,k.black].includes(q.uid),T=v&&H&&$&&$!=="draw"?(k[$]===q.uid?"Победа":"Поражение")+((a==null?void 0:a.reason)==="checkmate"?" · Мат":""):se;ab(T,Es()+":"+n.fen()+":"+T,v),A("resign").hidden=!k||k.status!=="active"||v||(oe==null?void 0:oe.id)===k.id,A("cancel-room").hidden=!(U&&k.white===(q==null?void 0:q.uid)),A("draw-controls").hidden=(k==null?void 0:k.status)!=="active"||v||(oe==null?void 0:oe.id)===(k==null?void 0:k.id);const _=!!(k!=null&&k.drawOffer)&&k.drawOffer!==(q==null?void 0:q.uid);A("offer-draw").hidden=_,A("offer-draw").disabled=!!(k!=null&&k.drawOffer),A("offer-draw").textContent=(k==null?void 0:k.drawOffer)===(q==null?void 0:q.uid)&&(k!=null&&k.drawOffer)?"Ничья предложена":"Предложить ничью",A("accept-draw").hidden=!_,A("decline-draw").hidden=!_,A("ready-box").hidden=(k==null?void 0:k.status)!=="ready",(k==null?void 0:k.status)==="ready"&&(A("actions-section").open=!0),A("ready-btn").disabled=!!k&&(k.white===(q==null?void 0:q.uid)?k.readyWhite:k.readyBlack),A("engine-box").hidden=!Is(),A("online-open").hidden=!!k&&!ni&&k.status!=="waiting",A("search-shortcut").hidden=!ni,A("search-shortcut").onclick=()=>A("online-dialog").showModal(),A("reset").hidden=!!k,!Is()&&Tr&&Yn(),A("reset").hidden=!!k,A("local-mode").hidden=!k,A("resume").hidden=!!k||!localStorage.getItem("tl-chess-last-game"),pg(),sb()}function Ts(n,e){if(n.dataset.avatarUrl===String(e||"")||(n.dataset.avatarUrl=String(e||""),n.replaceChildren(eb("user")),!e))return;let t;try{t=Ba(e)}catch{return}const r=document.createElement("img");r.alt="",r.referrerPolicy="no-referrer",r.decoding="async",r.onload=()=>{n.dataset.avatarUrl===e&&n.replaceChildren(r)},r.onerror=()=>{},r.src=t}function Pu(){for(const[n,e]of[["top",mt?"w":"b"],["bottom",mt?"b":"w"]]){const t=k==null?void 0:k[e==="w"?"white":"black"],r=t&&t===(q==null?void 0:q.uid)?q.profile:ts.get(t),i=!!t&&t===(q==null?void 0:q.uid);A(n+"-role").textContent=k?(r!=null&&r.username?"@"+r.username+" · ":"")+(i?"Ты":(oe==null?void 0:oe.id)===k.id?"Наблюдение":"Соперник"):"Локальная игра",A(n+"-time").hidden=!k,Ts(A(n+"-avatar"),r==null?void 0:r.avatarUrl)}}function lf(n){for(const e of[n.white,n.black])!e||e===(q==null?void 0:q.uid)||ts.has(e)||(ts.set(e,null),ie.publicProfile(e).then(t=>{ts.set(e,t),Pu()}).catch(()=>ts.delete(e)))}function rb(n){const e=A("promotion"),t=A("promotion-options");return t.replaceChildren(),new Promise(r=>{let i=null;for(const s of["q","r","b","n"]){const a=document.createElement("button");a.setAttribute("aria-label",{q:"Ферзь",r:"Ладья",b:"Слон",n:"Конь"}[s]),a.append(za({color:n,type:s},un,dg())),a.onclick=()=>{i=s,e.close()},t.append(a)}A("cancel-promotion").onclick=()=>e.close(),e.addEventListener("close",()=>r(i),{once:!0}),e.showModal()})}async function ib(n,e,t,r){if(!r||kc)return;const i=Ka();if(st&&t){const s=st;let a;if(t.promotion&&(a=await rb(i.turn()),!a))return;const c={from:s,to:n,...a?{promotion:a}:{}};if(st=null,k){kc=!0;try{await ie.request("move",{id:_t,move:c}),ke()}finally{kc=!1}}else ui.move(c),yt(),Ga()}else st=(e==null?void 0:e.color)===i.turn()?n:null,yt()}function sb(){const n=k?k.san:ui.history();A("move-count").textContent=n.length;const e=Ar(),t=A("move-list");if(t.replaceChildren(),A("ply-label").textContent=e+" / "+n.length,A("prev-ply").disabled=e===0,A("next-ply").disabled=e>=n.length,A("live-ply").disabled=Dt===null,A("classify-move").disabled=e===0,!n.length){const r=document.createElement("p");r.className="muted",r.textContent="Ходы появятся после первого хода.",t.append(r)}for(let r=0;r<n.length;r+=2){const i=document.createElement("div");i.className="move-row";const s=document.createElement("span");s.textContent=r/2+1+".",i.append(s);for(let a=r;a<Math.min(r+2,n.length);a++){const c=document.createElement("button");c.className="move-choice"+(e===a+1?" current":"");const l=ja.find(h=>h.id===hi.get(Es()+":"+(a+1)));c.textContent=n[a]+(l?" "+l.symbol:""),c.onclick=()=>Wa(a+1),i.append(c)}t.append(i)}}function Wa(n){const e=Ii().length;n=Math.max(0,Math.min(e,n)),Dt=n===e?null:n,st=null,mr="",yt(),Tr&&Ga()}A("prev-ply").onclick=()=>Wa(Ar()-1);A("next-ply").onclick=()=>Wa(Ar()+1);A("live-ply").onclick=()=>Wa(Ii().length);A("classify-move").onclick=()=>{if(!Ar())return;const n=A("classification-options");n.replaceChildren();const e=(t,r)=>{const i=document.createElement("button");i.className="classification-option";const s=document.createElement("span");if(s.className="classification-badge",r!=null&&r.image){const c=document.createElement("img");c.src=r.image,c.alt="",s.append(c)}else s.textContent=(r==null?void 0:r.symbol)||"×";s.style.background=(r==null?void 0:r.color)||"#55536b";const a=document.createElement("span");a.textContent=t,i.append(s,a),i.onclick=()=>{const c=Es()+":"+Ar();r?hi.set(c,r.id):hi.delete(c),A("classify-dialog").close(),yt()},n.append(i)};ja.forEach(t=>e(t.label,t)),e("Без отметки",null),A("classify-dialog").showModal()};A("close-classify").onclick=()=>A("classify-dialog").close();A("draw-toggle").onclick=()=>Ha.toggle();document.querySelectorAll("[data-color]").forEach(n=>n.onclick=()=>{Ha.color(n.dataset.color),document.querySelectorAll("[data-color]").forEach(e=>{e.classList.toggle("active",e===n),e.setAttribute("aria-pressed",String(e===n))})});A("clear-arrows").onclick=()=>Ha.clear();A("online-open").onclick=()=>A("online-dialog").showModal();A("close-online").onclick=()=>A("online-dialog").close();function pg(){if(!k)return;const n={...k.remaining},e=k.turn==="w"?"white":"black";k.status==="active"&&(n[e]=Math.max(0,n[e]-Math.max(0,Date.now()-k.lastMoveAt)));const t=r=>{const i=Math.ceil(r/1e3);return i>=86400?Math.floor(i/86400)+"д "+Math.floor(i%86400/3600)+"ч":Math.floor(i/60)+":"+String(i%60).padStart(2,"0")};for(const[r,i]of[["top",mt?"white":"black"],["bottom",mt?"black":"white"]])A(r+"-time").textContent=t(n[i]),A(r+"-time").classList.toggle("running",k.status==="active"&&i===e)}setInterval(pg,500);setInterval(()=>{if((k==null?void 0:k.status)==="ready"){const n=Math.max(0,Math.ceil((k.readyAtMs+1e4-Date.now())/1e3));A("ready-count").textContent="Осталось "+n+" с",!n&&(oe==null?void 0:oe.id)!==k.id&&ie.request("start_timeout",{id:_t}).catch(()=>{})}if((k==null?void 0:k.status)==="active"&&!k.result&&(oe==null?void 0:oe.id)!==k.id){const n=k.turn==="w"?"white":"black";Date.now()-k.lastMoveAt>=k.remaining[n]&&ie.request("timeout",{id:_t}).catch(()=>{})}},5e3);A("local-mode").onclick=()=>{ti&&ti(),oe=null,Dt=null,Yn(),ti=null,k=null,_t=null,mt=!1,st=null,A("invite").hidden=!0,ke(),yt()};A("resume").onclick=()=>br(async()=>{const n=localStorage.getItem("tl-chess-last-game"),e=await ie.request("get",{id:n});Sr(n,e)});A("flip").onclick=()=>{mt=!mt,st=null,yt()};A("reset").onclick=()=>{if(!(ui.history().length&&!confirm("Начать тренировку заново?"))){ui=new hn,st=null,Dt=null;for(const n of hi.keys())n.startsWith("local:")&&hi.delete(n);Yn(),ke(),yt()}};async function ob(){return q=await ie.signIn(),A("connection").textContent="В сети",A("connection-dot").classList.add("online"),q}async function br(n){ke();try{await ob(),await n()}catch(e){q||(A("online-dialog").open&&A("online-dialog").close(),Qn("profile")),Nr(e)}}function Sr(n,e=null){ti&&ti(),_t!==n&&(A("invite").hidden=!0),_t=n,k=e,st=null,Dt=null,A("online-dialog").open&&A("online-dialog").close(),mt=!!q&&(e==null?void 0:e.black)===q.uid,localStorage.setItem("tl-chess-last-game",n),A("game-id").value=n,k&&(lf(k),yt()),ti=ie.watchGame(n,t=>{if(!t){ke("Партия не найдена.");return}const r=!k;k=t,st=null,lf(t),r&&(mt=!!q&&t.black===q.uid),yt(),t.status==="active"&&(oe==null?void 0:oe.id)!==t.id&&(lb(t),t.result&&Te(()=>_g(t))),Tr&&(oe==null?void 0:oe.id)===t.id&&Ga()},Nr),Qn("play")}async function mg(n){const{id:e}=await ie.request("create",{public:n,mode:A("mode").value,rated:A("rated").checked}),t=await ie.request("get",{id:e});Sr(e,t);const r=new URL(location.href);r.hash="",r.search="",r.searchParams.set("game",e);const i=document.createElement("a");i.href=r.href,i.textContent="Ссылка на партию",A("invite").replaceChildren(i,document.createTextNode(" · "+e)),A("invite").hidden=!1,A("actions-section").open=!0,Cu("game_created")}A("create").onclick=()=>br(()=>mg(!1));A("public").onclick=()=>br(()=>mg(!0));async function gg(n){await ie.request("join",{id:n});const e=await ie.request("get",{id:n});Sr(n,e),ke(),Cu("game_joined")}A("join-form").onsubmit=n=>{n.preventDefault(),br(()=>gg(A("game-id").value.trim()))};A("lobby").onclick=()=>br(async()=>{const n=await ie.request("lobby");if(A("rooms").replaceChildren(),!n.length){const e=document.createElement("p");e.className="muted",e.textContent="Открытых комнат пока нет.",A("rooms").append(e)}for(const e of n){const t=document.createElement("button");t.className="secondary",t.textContent="Войти · "+e.id.slice(0,8),t.onclick=()=>br(()=>gg(e.id)),A("rooms").append(t)}});A("cancel-room").onclick=()=>Te(async()=>{_t&&confirm("Закрыть комнату?")&&await ie.request("cancel",{id:_t})});for(const[n,e]of[["offer-draw","offer_draw"],["accept-draw","accept_draw"],["decline-draw","decline_draw"]])A(n).onclick=()=>Te(()=>ie.request(e,{id:_t}));A("resign").onclick=()=>Te(async()=>{_t&&confirm("Сдаться в этой партии?")&&await ie.request("resign",{id:_t})});A("ready-btn").onclick=()=>Te(()=>ie.request("ready",{id:_t}));async function _g(n){var e;if(!(Vc||!q||!n.result||![n.white,n.black].includes(q.uid))&&!(n.claimBy===q.uid||n.claimBy&&n.claimOutcome!==n.result.outcome)){Vc=!0;try{await ie.request(n.claimBy?"accept_claim":"claim",{id:n.id})}finally{Vc=!1,(k==null?void 0:k.id)===n.id&&k.status==="active"&&k.claimBy&&k.claimBy!==(q==null?void 0:q.uid)&&k.claimOutcome===((e=k.result)==null?void 0:e.outcome)&&!n.claimBy&&queueMicrotask(()=>Te(()=>_g(k)))}}}function ab(n,e,t=!1){const r=A("board-event");if(!n||Dt!==null){r.hidden=!0,Dc="";return}e!==Dc&&(Dc=e,clearTimeout(rf),r.textContent=n,r.hidden=!1,r.classList.toggle("result-event",t),r.classList.remove("play-event"),r.offsetWidth,r.classList.add("play-event"),rf=setTimeout(()=>{r.hidden=!0},2200))}A("accept-claim").onclick=()=>Te(()=>ie.request("accept_claim",{id:_t}));function yg(){A("admin-nav").hidden=(q==null?void 0:q.uid)!==li,(q==null?void 0:q.uid)!==li&&Yn(),A("auth-state").textContent=q?"Выполнен вход · "+q.profile.name:"Войди, чтобы играть онлайн и сохранять рейтинг.",A("auth-form").hidden=!!q,A("google-login").hidden=!!q,A("logout").hidden=!q,A("identity-surface").hidden=!q,A("profile-display-name").textContent=q?q.profile.name:"Гость",A("profile-handle").textContent=q!=null&&q.profile.username?"@"+q.profile.username:"",Ts(A("profile-avatar"),q==null?void 0:q.profile.avatarUrl),A("stats").textContent=q?"Рейтинг "+q.profile.rating+" · партий "+q.profile.games+" · побед "+q.profile.wins+(q.profile.ratedAllowed?"":" · рейтинг ограничен"):"Войди в аккаунт для просмотра статистики.",q&&(A("name").value=q.profile.name,A("username").value=q.profile.username||"player_"+q.uid.slice(0,8).toLowerCase(),A("avatar-url").value=q.profile.avatarUrl||""),k&&Pu(),A("connection").textContent=q?"В сети":"Гость",A("connection-dot").classList.toggle("online",!!q)}function cb(){return ie.watchLeaderboard(n=>{A("leader-empty").hidden=n.length>0,A("leaders").replaceChildren(...n.map(e=>{const t=document.createElement("li"),r=document.createElement("span"),i=document.createElement("b"),s=document.createElement("span");if(s.className="leader-avatar",Ts(s,e.avatarUrl),r.textContent=e.name,e.username){const a=document.createElement("small");a.textContent="@"+e.username,r.append(a)}return i.textContent=e.rating,t.append(s,r,i),t}))},()=>{A("leader-empty").textContent="Войди в аккаунт, чтобы увидеть рейтинг."})}let Co;ie.onUser((n,e)=>{q=n,yg(),Co==null||Co(),n?Co=cb():(A("leaders").replaceChildren(),A("leader-empty").hidden=!1,A("leader-empty").textContent="Войди в аккаунт, чтобы увидеть рейтинг."),e&&Nr(e)});async function ku(n){await ie.login(n,A("email").value.trim(),A("password").value),A("password").value="",ke()}A("google-login").onclick=()=>Te(()=>ku("google"));A("auth-form").onsubmit=n=>{n.preventDefault(),Te(()=>ku("email"))};A("register").onclick=()=>{A("auth-form").reportValidity()&&Te(()=>ku("register"))};A("logout").onclick=()=>Te(async()=>{k&&A("local-mode").click(),await ie.login("logout"),Qn("play")});function Qr(n,e=!1){const t=A("profile-message");t.textContent=n,t.hidden=!n,t.classList.toggle("error-text",e)}A("avatar-url").oninput=()=>Qr("");A("profile-form").onsubmit=async n=>{n.preventDefault();const e=A("save-profile");e.disabled=!0,Qr("Проверяем данные…");try{const t=A("name").value.trim(),r=sg(A("username").value),i=Ba(A("avatar-url").value);if(t.length<3||t.length>20)throw new Error("Ник должен содержать 3–20 символов.");await og(i),Qr("Сохраняем…");const s=await ie.request("profile",{name:t,username:r,avatarUrl:i});q.profile=s,yg(),Qr("Профиль сохранён.")}catch(t){Qr(t.code?"Не удалось сохранить профиль. Проверь подключение и попробуй снова.":t.message||"Не удалось сохранить профиль.",!0)}finally{e.disabled=!1}};A("avatar-url").onblur=async()=>{const n=A("avatar-url").value.trim();if(!n){Ts(A("profile-avatar"),"");return}try{const e=Ba(n);await og(e),A("avatar-url").value.trim()===n&&Ts(A("profile-avatar"),e)}catch{Qr("По ссылке должно открываться изображение по HTTPS.",!0)}};A("analytics").checked=dr;ie.analyticsConsent(dr).catch(()=>{});A("analytics").onchange=()=>{dr=A("analytics").checked,localStorage.setItem("tl-server-metrics",dr?"yes":"no"),ie.analyticsConsent(dr).then(()=>{dr&&Cu("interface_open")}).catch(Nr)};function Yn(){Tr=!1,Pn==null||Pn.abort(),mr="",A("engine-result").hidden=!0,A("engine-toggle").textContent="Подсказка Stockfish"}async function Ga(){if(!Tr||!Is())return;Pn==null||Pn.abort(),Pn=new AbortController;const n=Pn.signal,e=Ka().fen();A("engine-result").hidden=!1,A("engine-result").textContent="Stockfish анализирует…";try{const t=await ag(e,10,n);if(n.aborted)return;mr=t,A("engine-result").textContent="Лучший ход · "+t,yt()}catch(t){n.aborted||(Yn(),Nr(t),yt())}}A("engine-toggle").onclick=()=>{if(Is()){if(Tr){Yn(),yt();return}Tr=!0,A("engine-toggle").textContent="Скрыть Stockfish",Ga()}};async function lb(n){if(!q||Oc.has(n.id)||sf.has(n.id)||n.moves.length<20||n.white!==q.uid&&n.black!==q.uid)return;const e=n.white===q.uid?"b":"w";Oc.add(n.id);try{const t=await cg(n.moves,e,10);sf.add(n.id),t.length===10&&t.every(r=>r.played===r.best)&&_t===n.id&&(k==null?void 0:k.status)==="active"&&(await ie.request("report",{id:n.id,suspect:e==="w"?n.white:n.black,evidence:t}),ke("Партия отправлена на проверку."))}catch{}finally{Oc.delete(n.id)}}function $o(){ni=!1,clearTimeout(fg),A("stop-search").hidden=!0,A("search").hidden=!1,A("search-shortcut").hidden=!0}A("stop-search").onclick=()=>Te(async()=>{if($o(),Ft)try{await ie.request("cancel",{id:Ft})}finally{Ft=null}A("local-mode").click(),ke("Поиск остановлен.")});A("search").onclick=()=>br(async()=>{if(ni)return;ni=!0,A("actions-section").open=!0,A("search").hidden=!0,A("stop-search").hidden=!1;const n=A("mode").value,e=A("rated").checked,t=Date.now();async function r(){if(ni)try{const i=await ie.request("lobby"),s=Math.min(600,150+Math.floor((Date.now()-t)/1e4)*100),a=i.filter(c=>c.mode===n&&c.rated===e&&Math.abs(c.whiteRating-q.profile.rating)<=s).sort((c,l)=>Math.abs(c.whiteRating-q.profile.rating)-Math.abs(l.whiteRating-q.profile.rating))[0];if(a)try{await ie.request("join",{id:a.id}),Ft&&await ie.request("cancel",{id:Ft}).catch(()=>{}),Ft=null,$o(),Sr(a.id,await ie.request("get",{id:a.id})),ke();return}catch(c){if(!Ft)throw c}if(Ft){if((await ie.request("get",{id:Ft})).status!=="waiting"){Ft=null,$o();return}}else{const c=await ie.request("create",{public:!0,mode:n,rated:e});Ft=c.id,Sr(c.id,await ie.request("get",{id:c.id})),ke("Ищем соперника по рейтингу…")}fg=setTimeout(r,5e3)}catch(i){$o(),Nr(i)}}await r()});async function Nu(){const n=await ie.reports(),e=A("report-list");if(e.replaceChildren(),!n.length){const t=document.createElement("p");t.className="muted",t.textContent="Нет ожидающих проверок.",e.append(t)}for(const t of n){const r=document.createElement("button");r.className="secondary",r.textContent="Проверить "+t.id.slice(0,8)+" · "+t.matchCount+"/"+t.sampleCount,r.onclick=()=>Te(async()=>{const i=await ie.request("get",{id:t.gameId});oe=t,Yn(),Sr(i.id,i),A("review-controls").hidden=!1,A("verify-result").textContent="",A("review-info").textContent="Партия "+i.id+" · UID "+t.suspect,ke("Открыта проверка. Можно включить Stockfish.")}),e.append(r)}}A("refresh-reports").onclick=()=>Te(Nu);A("refresh-live").onclick=()=>Te(async()=>{const n=await ie.liveGames(),e=A("live-list");if(e.replaceChildren(),!n.length){const t=document.createElement("p");t.className="muted",t.textContent="Нет активных партий.",e.append(t)}for(const t of n){const r=document.createElement("button");r.className="secondary",r.textContent=t.whiteName+" · "+t.blackName+" · Смотреть",r.onclick=()=>Te(async()=>{const i=await ie.request("get",{id:t.id});oe={id:t.id,live:!0},Yn(),A("review-controls").hidden=!0,Sr(t.id,i),ke("Режим наблюдения.")}),e.append(r)}});A("verify-report").onclick=()=>Te(async()=>{if(!oe||oe.live||!k)return;const n=oe,e=k;A("verify-result").textContent="Stockfish проверяет…";const t=await cg(e.moves,e.white===n.suspect?"w":"b",n.sampleCount),r=t.filter(i=>i.played===i.best).length;A("verify-result").textContent="Повторный анализ · "+r+"/"+t.length+" совпадений"});A("restrict-form").onsubmit=n=>{n.preventDefault(),Te(async()=>{confirm("Отключить рейтинговые партии для этого UID?")&&(await ie.request("admin_restrict",{uid:A("restrict-uid").value.trim(),allowed:!1}),ke("Рейтинг ограничен."))})};A("rating-form").onsubmit=n=>{n.preventDefault(),Te(async()=>{const e=A("restrict-uid").value.trim();if(!e)return ke("Укажи UID.");confirm("Изменить рейтинг этого игрока?")&&(await ie.request("admin_rating",{uid:e,rating:Number(A("admin-rating").value)}),ke("Рейтинг изменён."))})};A("restore-rated").onclick=()=>Te(async()=>{const n=A("restrict-uid").value.trim();if(!n)return ke("Укажи UID.");await ie.request("admin_restrict",{uid:n,allowed:!0}),ke("Доступ восстановлен.")});for(const[n,e]of[["void-game",!0],["resume-game",!1]])A(n).onclick=()=>Te(async()=>{!oe||!confirm(e?"Отменить партию?":"Продолжить партию?")||(await ie.request("admin_resolve",{id:oe.id,void:e}),oe=null,A("review-controls").hidden=!0,Qn("admin"),await Nu())});A("restrict-suspect").onclick=()=>Te(async()=>{oe&&confirm("Ограничить рейтинговые партии игрока?")&&(await ie.request("admin_restrict",{uid:oe.suspect,allowed:!1}),ke("Доступ к рейтингу ограничен."))});const Lc=new URL(location.href).searchParams.get("game");Lc&&/^[a-f0-9]{24}$/.test(Lc)&&(A("game-id").value=Lc,ke("Код приглашения заполнен. Войди в аккаунт и подключись."));nb();Qn(location.hash.slice(1)||"play",!1);yt();
