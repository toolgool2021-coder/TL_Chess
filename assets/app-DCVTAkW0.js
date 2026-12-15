var t_=Object.defineProperty;var n_=(n,e,t)=>e in n?t_(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ie=(n,e,t)=>n_(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function r_(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function i_(n,e,t,r,i){const s={move:n,variations:i};return e&&(s.suffix=e),t&&(s.nag=t),r!==null&&(s.comment=r),s}function s_(...n){const[e,...t]=n;let r=e;for(const i of t)i!==null&&(r.variations=[i,...i.variations],i.variations=[],r=i);return e}function o_(n,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const r=t.variations[0];if(!r){t.comment=e.marker.comment;break}t=r}}return{headers:n,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function a_(n,e){function t(){this.constructor=n}t.prototype=e.prototype,n.prototype=new t}function li(n,e,t,r){var i=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(i,li.prototype),i.expected=e,i.found=t,i.location=r,i.name="SyntaxError",i}a_(li,Error);function _c(n,e,t){return t=t||" ",n.length>e?n:(e-=n.length,t+=t.repeat(e),n+t.slice(0,e))}li.prototype.format=function(n){var e="Error: "+this.message;if(this.location){var t=null,r;for(r=0;r<n.length;r++)if(n[r].source===this.location.source){t=n[r].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,a=this.location.source+":"+s.line+":"+s.column;if(t){var c=this.location.end,l=_c("",s.line.toString().length," "),h=t[i.line-1],f=i.line===c.line?c.column:h.length+1,m=f-i.column||1;e+=`
 --> `+a+`
`+l+` |
`+s.line+" | "+h+`
`+l+" | "+_c("",i.column-1," ")+_c("",m,"^")}else e+=`
 at `+a}return e};li.buildMessage=function(n,e){var t={literal:function(h){return'"'+i(h.text)+'"'},class:function(h){var f=h.parts.map(function(m){return Array.isArray(m)?s(m[0])+"-"+s(m[1]):s(m)});return"["+(h.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(h){return h.description}};function r(h){return h.charCodeAt(0).toString(16).toUpperCase()}function i(h){return h.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+r(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+r(f)})}function s(h){return h.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+r(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+r(f)})}function a(h){return t[h.type](h)}function c(h){var f=h.map(a),m,g;if(f.sort(),f.length>0){for(m=1,g=1;m<f.length;m++)f[m-1]!==f[m]&&(f[g]=f[m],g++);f.length=g}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(h){return h?'"'+i(h)+'"':"end of input"}return"Expected "+c(n)+" but "+l(e)+" found."};function c_(n,e){e=e!==void 0?e:{};var t={},r=e.grammarSource,i={pgn:xt},s=xt,a="[",c='"',l="]",h=".",f="O-O-O",m="O-O",g="0-0-0",P="0-0",k="$",D="{",b="}",B=";",q="(",K=")",W="1-0",le="0-1",z="1/2-1/2",v="*",_=/^[a-zA-Z]/,y=/^[^"]/,E=/^[0-9]/,I=/^[.]/,T=/^[a-zA-Z1-8\-=]/,w=/^[+#]/,de=/^[!?]/,be=/^[^}]/,Vt=/^[^\r\n]/,ye=/^[ \t\r\n]/,tt=dt("tag pair"),Ae=Ne("[",!1),wt=Ne('"',!1),Ot=Ne("]",!1),Ue=dt("tag name"),me=We([["a","z"],["A","Z"]],!1,!1),tr=dt("tag value"),St=We(['"'],!0,!1),nr=dt("move number"),Pt=We([["0","9"]],!1,!1),sc=Ne(".",!1),zs=We(["."],!1,!1),Fr=dt("standard algebraic notation"),Ur=Ne("O-O-O",!1),Pi=Ne("O-O",!1),Ci=Ne("0-0-0",!1),ki=Ne("0-0",!1),Br=We([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Hs=We(["+","#"],!1,!1),oc=dt("suffix annotation"),Ks=We(["!","?"],!1,!1),Gs=dt("NAG"),Di=Ne("$",!1),Ws=dt("brace comment"),ac=Ne("{",!1),qr=We(["}"],!0,!1),Ni=Ne("}",!1),Qs=dt("rest of line comment"),Be=Ne(";",!1),qe=We(["\r",`
`],!0,!1),jr=dt("variation"),Ys=Ne("(",!1),Xs=Ne(")",!1),cc=dt("game termination marker"),rr=Ne("1-0",!1),Js=Ne("0-1",!1),Zs=Ne("1/2-1/2",!1),Vi=Ne("*",!1),lc=dt("whitespace"),$s=We([" ","	","\r",`
`],!1,!1),Oi=function(R,V){return o_(R,V)},eo=function(R){return Object.fromEntries(R)},to=function(R,V){return[R,V]},ir=function(R,V){return{root:R,marker:V}},xi=function(R,V){return s_(r_(R),...V.flat())},Mi=function(R,V,O,Y,J){return i_(R,V,O,Y,J)},on=function(R){return R},no=function(R){return R.replace(/[\r\n]+/g," ")},zr=function(R){return R.trim()},ro=function(R){return R},sr=function(R,V){return{result:R,comment:V}},N=e.peg$currPos|0,Pe=[{line:1,column:1}],ht=N,Kt=e.peg$maxFailExpected||[],U=e.peg$silentFails|0,or;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=i[e.startRule]}function Ne(R,V){return{type:"literal",text:R,ignoreCase:V}}function We(R,V,O){return{type:"class",parts:R,inverted:V,ignoreCase:O}}function uc(){return{type:"end"}}function dt(R){return{type:"other",description:R}}function ar(R){var V=Pe[R],O;if(V)return V;if(R>=Pe.length)O=Pe.length-1;else for(O=R;!Pe[--O];);for(V=Pe[O],V={line:V.line,column:V.column};O<R;)n.charCodeAt(O)===10?(V.line++,V.column=1):V.column++,O++;return Pe[R]=V,V}function Li(R,V,O){var Y=ar(R),J=ar(V),pe={source:r,start:{offset:R,line:Y.line,column:Y.column},end:{offset:V,line:J.line,column:J.column}};return pe}function Q(R){N<ht||(N>ht&&(ht=N,Kt=[]),Kt.push(R))}function Hr(R,V,O){return new li(li.buildMessage(R,V),R,V,O)}function xt(){var R,V,O;return R=N,V=io(),O=so(),R=Oi(V,O),R}function io(){var R,V,O;for(R=N,V=[],O=Fi();O!==t;)V.push(O),O=Fi();return O=je(),R=eo(V),R}function Fi(){var R,V,O,Y,J,pe,Gt;return U++,R=N,je(),n.charCodeAt(N)===91?(V=a,N++):(V=t,U===0&&Q(Ae)),V!==t?(je(),O=Ui(),O!==t?(je(),n.charCodeAt(N)===34?(Y=c,N++):(Y=t,U===0&&Q(wt)),Y!==t?(J=Bi(),n.charCodeAt(N)===34?(pe=c,N++):(pe=t,U===0&&Q(wt)),pe!==t?(je(),n.charCodeAt(N)===93?(Gt=l,N++):(Gt=t,U===0&&Q(Ot)),Gt!==t?R=to(O,J):(N=R,R=t)):(N=R,R=t)):(N=R,R=t)):(N=R,R=t)):(N=R,R=t),U--,R===t&&U===0&&Q(tt),R}function Ui(){var R,V,O;if(U++,R=N,V=[],O=n.charAt(N),_.test(O)?N++:(O=t,U===0&&Q(me)),O!==t)for(;O!==t;)V.push(O),O=n.charAt(N),_.test(O)?N++:(O=t,U===0&&Q(me));else V=t;return V!==t?R=n.substring(R,N):R=V,U--,R===t&&(V=t,U===0&&Q(Ue)),R}function Bi(){var R,V,O;for(U++,R=N,V=[],O=n.charAt(N),y.test(O)?N++:(O=t,U===0&&Q(St));O!==t;)V.push(O),O=n.charAt(N),y.test(O)?N++:(O=t,U===0&&Q(St));return R=n.substring(R,N),U--,V=t,U===0&&Q(tr),R}function so(){var R,V,O;return R=N,V=qi(),je(),O=co(),O===t&&(O=null),je(),R=ir(V,O),R}function qi(){var R,V,O,Y;for(R=N,V=Mt(),V===t&&(V=null),O=[],Y=oo();Y!==t;)O.push(Y),Y=oo();return R=xi(V,O),R}function oo(){var R,V,O,Y,J,pe,Gt,cr;if(R=N,je(),Kr(),je(),V=ao(),V!==t){for(O=ji(),O===t&&(O=null),Y=[],J=En();J!==t;)Y.push(J),J=En();for(J=je(),pe=Mt(),pe===t&&(pe=null),Gt=[],cr=Hi();cr!==t;)Gt.push(cr),cr=Hi();R=Mi(V,O,Y,pe,Gt)}else N=R,R=t;return R}function Kr(){var R,V,O,Y,J,pe;for(U++,R=N,V=[],O=n.charAt(N),E.test(O)?N++:(O=t,U===0&&Q(Pt));O!==t;)V.push(O),O=n.charAt(N),E.test(O)?N++:(O=t,U===0&&Q(Pt));if(n.charCodeAt(N)===46?(O=h,N++):(O=t,U===0&&Q(sc)),O!==t){for(Y=je(),J=[],pe=n.charAt(N),I.test(pe)?N++:(pe=t,U===0&&Q(zs));pe!==t;)J.push(pe),pe=n.charAt(N),I.test(pe)?N++:(pe=t,U===0&&Q(zs));V=[V,O,Y,J],R=V}else N=R,R=t;return U--,R===t&&(V=t,U===0&&Q(nr)),R}function ao(){var R,V,O,Y,J,pe;if(U++,R=N,V=N,n.substr(N,5)===f?(O=f,N+=5):(O=t,U===0&&Q(Ur)),O===t&&(n.substr(N,3)===m?(O=m,N+=3):(O=t,U===0&&Q(Pi)),O===t&&(n.substr(N,5)===g?(O=g,N+=5):(O=t,U===0&&Q(Ci)),O===t&&(n.substr(N,3)===P?(O=P,N+=3):(O=t,U===0&&Q(ki)),O===t))))if(O=N,Y=n.charAt(N),_.test(Y)?N++:(Y=t,U===0&&Q(me)),Y!==t){if(J=[],pe=n.charAt(N),T.test(pe)?N++:(pe=t,U===0&&Q(Br)),pe!==t)for(;pe!==t;)J.push(pe),pe=n.charAt(N),T.test(pe)?N++:(pe=t,U===0&&Q(Br));else J=t;J!==t?(Y=[Y,J],O=Y):(N=O,O=t)}else N=O,O=t;return O!==t?(Y=n.charAt(N),w.test(Y)?N++:(Y=t,U===0&&Q(Hs)),Y===t&&(Y=null),O=[O,Y],V=O):(N=V,V=t),V!==t?R=n.substring(R,N):R=V,U--,R===t&&(V=t,U===0&&Q(Fr)),R}function ji(){var R,V,O;for(U++,R=N,V=[],O=n.charAt(N),de.test(O)?N++:(O=t,U===0&&Q(Ks));O!==t;)V.push(O),V.length>=2?O=t:(O=n.charAt(N),de.test(O)?N++:(O=t,U===0&&Q(Ks)));return V.length<1?(N=R,R=t):R=V,U--,R===t&&(V=t,U===0&&Q(oc)),R}function En(){var R,V,O,Y,J;if(U++,R=N,je(),n.charCodeAt(N)===36?(V=k,N++):(V=t,U===0&&Q(Di)),V!==t){if(O=N,Y=[],J=n.charAt(N),E.test(J)?N++:(J=t,U===0&&Q(Pt)),J!==t)for(;J!==t;)Y.push(J),J=n.charAt(N),E.test(J)?N++:(J=t,U===0&&Q(Pt));else Y=t;Y!==t?O=n.substring(O,N):O=Y,O!==t?R=on(O):(N=R,R=t)}else N=R,R=t;return U--,R===t&&U===0&&Q(Gs),R}function Mt(){var R;return R=zi(),R===t&&(R=hc()),R}function zi(){var R,V,O,Y,J;if(U++,R=N,n.charCodeAt(N)===123?(V=D,N++):(V=t,U===0&&Q(ac)),V!==t){for(O=N,Y=[],J=n.charAt(N),be.test(J)?N++:(J=t,U===0&&Q(qr));J!==t;)Y.push(J),J=n.charAt(N),be.test(J)?N++:(J=t,U===0&&Q(qr));O=n.substring(O,N),n.charCodeAt(N)===125?(Y=b,N++):(Y=t,U===0&&Q(Ni)),Y!==t?R=no(O):(N=R,R=t)}else N=R,R=t;return U--,R===t&&(V=t,U===0&&Q(Ws)),R}function hc(){var R,V,O,Y,J;if(U++,R=N,n.charCodeAt(N)===59?(V=B,N++):(V=t,U===0&&Q(Be)),V!==t){for(O=N,Y=[],J=n.charAt(N),Vt.test(J)?N++:(J=t,U===0&&Q(qe));J!==t;)Y.push(J),J=n.charAt(N),Vt.test(J)?N++:(J=t,U===0&&Q(qe));O=n.substring(O,N),R=zr(O)}else N=R,R=t;return U--,R===t&&(V=t,U===0&&Q(Qs)),R}function Hi(){var R,V,O,Y;return U++,R=N,je(),n.charCodeAt(N)===40?(V=q,N++):(V=t,U===0&&Q(Ys)),V!==t?(O=qi(),O!==t?(je(),n.charCodeAt(N)===41?(Y=K,N++):(Y=t,U===0&&Q(Xs)),Y!==t?R=ro(O):(N=R,R=t)):(N=R,R=t)):(N=R,R=t),U--,R===t&&U===0&&Q(jr),R}function co(){var R,V,O;return U++,R=N,n.substr(N,3)===W?(V=W,N+=3):(V=t,U===0&&Q(rr)),V===t&&(n.substr(N,3)===le?(V=le,N+=3):(V=t,U===0&&Q(Js)),V===t&&(n.substr(N,7)===z?(V=z,N+=7):(V=t,U===0&&Q(Zs)),V===t&&(n.charCodeAt(N)===42?(V=v,N++):(V=t,U===0&&Q(Vi))))),V!==t?(je(),O=Mt(),O===t&&(O=null),R=sr(V,O)):(N=R,R=t),U--,R===t&&(V=t,U===0&&Q(cc)),R}function je(){var R,V;for(U++,R=[],V=n.charAt(N),ye.test(V)?N++:(V=t,U===0&&Q($s));V!==t;)R.push(V),V=n.charAt(N),ye.test(V)?N++:(V=t,U===0&&Q($s));return U--,V=t,U===0&&Q(lc),R}if(or=s(),e.peg$library)return{peg$result:or,peg$currPos:N,peg$FAILED:t,peg$maxFailExpected:Kt,peg$maxFailPos:ht};if(or!==t&&N===n.length)return or;throw or!==t&&N<n.length&&Q(uc()),Hr(Kt,ht<n.length?n.charAt(ht):null,ht<n.length?Li(ht,ht+1):Li(ht,ht))}/**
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
 */const xo=0xffffffffffffffffn;function yc(n,e){return(n<<e|n>>64n-e)&0xffffffffffffffffn}function wh(n,e){return n*e&xo}function l_(n){return function(){let e=BigInt(n&xo),t=BigInt(n>>64n&xo);const r=wh(yc(wh(e,5n),7n),9n);return t^=e,e=(yc(e,24n)^t^t<<16n)&xo,t=yc(t,37n),n=t<<64n|e,r}}const ba=l_(0xa187eb39cdcaed8f31c4b365b102e01en),u_=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ba()))),h_=Array.from({length:8},()=>ba()),d_=Array.from({length:16},()=>ba()),vc=ba(),ot="w",At="b",Ve="p",Wc="n",Mo="b",$i="r",Sn="q",Le="k",wc="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Eo{constructor(e,t){Ie(this,"color");Ie(this,"from");Ie(this,"to");Ie(this,"piece");Ie(this,"captured");Ie(this,"promotion");Ie(this,"flags");Ie(this,"san");Ie(this,"lan");Ie(this,"before");Ie(this,"after");const{color:r,piece:i,from:s,to:a,flags:c,captured:l,promotion:h}=t,f=ze(s),m=ze(a);this.color=r,this.piece=i,this.from=f,this.to=m,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+m,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const g in ne)ne[g]&c&&(this.flags+=hr[g]);l&&(this.captured=l),h&&(this.promotion=h,this.lan+=h)}isCapture(){return this.flags.indexOf(hr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(hr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(hr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(hr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(hr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(hr.BIG_PAWN)>-1}}const Ye=-1,hr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},ne={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Qc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},f_={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},p_={...Qc,...f_},te={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Ec={b:[16,32,17,15],w:[-16,-32,-17,-15]},Eh={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},m_=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],g_=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],__={p:1,n:2,b:4,r:8,q:16,k:32},y_="pnbrqkPNBRQK",Ah=[Wc,Mo,$i,Sn],v_=7,w_=6,E_=1,A_=0,Ao={[Le]:ne.KSIDE_CASTLE,[Sn]:ne.QSIDE_CASTLE},Tn={w:[{square:te.a1,flag:ne.QSIDE_CASTLE},{square:te.h1,flag:ne.KSIDE_CASTLE}],b:[{square:te.a8,flag:ne.QSIDE_CASTLE},{square:te.h8,flag:ne.KSIDE_CASTLE}]},I_={b:E_,w:w_},Ac="--";function vr(n){return n>>4}function ps(n){return n&15}function Cf(n){return"0123456789".indexOf(n)!==-1}function ze(n){const e=ps(n),t=vr(n);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Zi(n){return n===ot?At:ot}function T_(n){const e=n.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const r=parseInt(e[4],10);if(isNaN(r)||r<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<i.length;a++){let c=0,l=!1;for(let h=0;h<i[a].length;h++)if(Cf(i[a][h])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};c+=parseInt(i[a][h],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[a][h]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};c+=1,l=!1}if(c!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:a,regex:c}of s){if(!c.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(c)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(i[0]+i[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function b_(n,e){const t=n.from,r=n.to,i=n.piece;let s=0,a=0,c=0;for(let l=0,h=e.length;l<h;l++){const f=e[l].from,m=e[l].to,g=e[l].piece;i===g&&t!==f&&r===m&&(s++,vr(t)===vr(f)&&a++,ps(t)===ps(f)&&c++)}return s>0?a>0&&c>0?ze(t):c>0?ze(t).charAt(1):ze(t).charAt(0):""}function bn(n,e,t,r,i,s=void 0,a=ne.NORMAL){const c=vr(r);if(i===Ve&&(c===v_||c===A_))for(let l=0;l<Ah.length;l++){const h=Ah[l];n.push({color:e,from:t,to:r,piece:i,captured:s,promotion:h,flags:a|ne.PROMOTION})}else n.push({color:e,from:t,to:r,piece:i,captured:s,flags:a})}function Ih(n){let e=n.charAt(0);return e>="a"&&e<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:Ve:(e=e.toLowerCase(),e==="o"?Le:e)}function Ic(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class qt{constructor(e=wc,{skipValidation:t=!1}={}){Ie(this,"_board",new Array(128));Ie(this,"_turn",ot);Ie(this,"_header",{});Ie(this,"_kings",{w:Ye,b:Ye});Ie(this,"_epSquare",-1);Ie(this,"_halfMoves",0);Ie(this,"_moveNumber",0);Ie(this,"_history",[]);Ie(this,"_comments",{});Ie(this,"_castling",{w:0,b:0});Ie(this,"_hash",0n);Ie(this,"_positionCount",new Map);this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Ye,b:Ye},this._turn=ot,this._castling={w:0,b:0},this._epSquare=Ye,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...p_},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:r=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){const c=["-","-","0","1"];e=i.concat(c.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){const{ok:c,error:l}=T_(e);if(!c)throw new Error(l)}const s=i[0];let a=0;this.clear({preserveHeaders:r});for(let c=0;c<s.length;c++){const l=s.charAt(c);if(l==="/")a+=8;else if(Cf(l))a+=parseInt(l,10);else{const h=l<"a"?ot:At;this._put({type:l.toLowerCase(),color:h},ze(a)),a++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=ne.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=ne.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=ne.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=ne.QSIDE_CASTLE),this._epSquare=i[3]==="-"?Ye:te[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){var a,c;let t=0,r="";for(let l=te.a8;l<=te.h1;l++){if(this._board[l]){t>0&&(r+=t,t=0);const{color:h,type:f}=this._board[l];r+=h===ot?f.toUpperCase():f.toLowerCase()}else t++;l+1&136&&(t>0&&(r+=t),l!==te.h1&&(r+="/"),t=0,l+=8)}let i="";this._castling[ot]&ne.KSIDE_CASTLE&&(i+="K"),this._castling[ot]&ne.QSIDE_CASTLE&&(i+="Q"),this._castling[At]&ne.KSIDE_CASTLE&&(i+="k"),this._castling[At]&ne.QSIDE_CASTLE&&(i+="q"),i=i||"-";let s="-";if(this._epSquare!==Ye)if(e)s=ze(this._epSquare);else{const l=this._epSquare+(this._turn===ot?16:-16),h=[l+1,l-1];for(const f of h){if(f&136)continue;const m=this._turn;if(((a=this._board[f])==null?void 0:a.color)===m&&((c=this._board[f])==null?void 0:c.type)===Ve){this._makeMove({color:m,from:f,to:this._epSquare,piece:Ve,captured:Ve,flags:ne.EP_CAPTURE});const g=!this._isKingAttacked(m);if(this._undoMove(),g){s=ze(this._epSquare);break}}}}return[r,this._turn,i,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:r}=this._board[e],i={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[r];return u_[i][s][e]}_epKey(){return this._epSquare===Ye?0n:h_[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return d_[e]}_computeHash(){let e=0n;for(let t=te.a8;t<=te.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=vc),e}_updateSetup(e){this._history.length>0||(e!==wc?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(wc)}get(e){return this._board[te[e]]}findPiece(e){var r;const t=[];for(let i=te.a8;i<=te.h1;i++){if(i&136){i+=7;continue}!this._board[i]||((r=this._board[i])==null?void 0:r.color)!==e.color||this._board[i].color===e.color&&this._board[i].type===e.type&&t.push(ze(i))}return t}put({type:e,color:t},r){return this._put({type:e,color:t},r)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},r){if(y_.indexOf(e.toLowerCase())===-1||!(r in te))return!1;const i=te[r];if(e==Le&&!(this._kings[t]==Ye||this._kings[t]==i))return!1;const s=this._board[i];return s&&s.type===Le&&(this._kings[s.color]=Ye),this._set(i,{type:e,color:t}),e===Le&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(te[e]),t&&t.type===Le&&(this._kings[t.color]=Ye),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){var r,i,s,a,c,l,h,f,m,g,P,k;this._hash^=this._castlingKey();const e=((r=this._board[te.e1])==null?void 0:r.type)===Le&&((i=this._board[te.e1])==null?void 0:i.color)===ot,t=((s=this._board[te.e8])==null?void 0:s.type)===Le&&((a=this._board[te.e8])==null?void 0:a.color)===At;(!e||((c=this._board[te.a1])==null?void 0:c.type)!==$i||((l=this._board[te.a1])==null?void 0:l.color)!==ot)&&(this._castling.w&=-65),(!e||((h=this._board[te.h1])==null?void 0:h.type)!==$i||((f=this._board[te.h1])==null?void 0:f.color)!==ot)&&(this._castling.w&=-33),(!t||((m=this._board[te.a8])==null?void 0:m.type)!==$i||((g=this._board[te.a8])==null?void 0:g.color)!==At)&&(this._castling.b&=-65),(!t||((P=this._board[te.h8])==null?void 0:P.type)!==$i||((k=this._board[te.h8])==null?void 0:k.color)!==At)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){var s,a;if(this._epSquare===Ye)return;const e=this._epSquare+(this._turn===ot?-16:16),t=this._epSquare+(this._turn===ot?16:-16),r=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||((s=this._board[t])==null?void 0:s.color)!==Zi(this._turn)||((a=this._board[t])==null?void 0:a.type)!==Ve){this._hash^=this._epKey(),this._epSquare=Ye;return}const i=c=>{var l,h;return!(c&136)&&((l=this._board[c])==null?void 0:l.color)===this._turn&&((h=this._board[c])==null?void 0:h.type)===Ve};r.some(i)||(this._hash^=this._epKey(),this._epSquare=Ye)}_attacked(e,t,r){const i=[];for(let s=te.a8;s<=te.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;const a=this._board[s],c=s-t;if(c===0)continue;const l=c+119;if(m_[l]&__[a.type]){if(a.type===Ve){if(c>0&&a.color===ot||c<=0&&a.color===At)if(r)i.push(ze(s));else return!0;continue}if(a.type==="n"||a.type==="k")if(r){i.push(ze(s));continue}else return!0;const h=g_[l];let f=s+h,m=!1;for(;f!==t;){if(this._board[f]!=null){m=!0;break}f+=h}if(!m)if(r){i.push(ze(s));continue}else return!0}}return r?i:!1}attackers(e,t){return t?this._attacked(t,te[e],!0):this._attacked(this._turn,te[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(Zi(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,te[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let r=0,i=0;for(let s=te.a8;s<=te.h1;s++){if(i=(i+1)%2,s&136){s+=7;continue}const a=this._board[s];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===Mo&&t.push(i),r++)}if(r===2)return!0;if(r===3&&(e[Mo]===1||e[Wc]===1))return!0;if(r===e[Mo]+2){let s=0;const a=t.length;for(let c=0;c<a;c++)s+=t[c];if(s===0||s===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:r=void 0}={}){const i=this._moves({square:t,piece:r});return e?i.map(s=>new Eo(this,s)):i.map(s=>this._moveToSan(s,i))}_moves({legal:e=!0,piece:t=void 0,square:r=void 0}={}){var P;const i=r?r.toLowerCase():void 0,s=t==null?void 0:t.toLowerCase(),a=[],c=this._turn,l=Zi(c);let h=te.a8,f=te.h1,m=!1;if(i)if(i in te)h=f=te[i],m=!0;else return[];for(let k=h;k<=f;k++){if(k&136){k+=7;continue}if(!this._board[k]||this._board[k].color===l)continue;const{type:D}=this._board[k];let b;if(D===Ve){if(s&&s!==D)continue;b=k+Ec[c][0],this._board[b]||(bn(a,c,k,b,Ve),b=k+Ec[c][1],I_[c]===vr(k)&&!this._board[b]&&bn(a,c,k,b,Ve,void 0,ne.BIG_PAWN));for(let B=2;B<4;B++)b=k+Ec[c][B],!(b&136)&&(((P=this._board[b])==null?void 0:P.color)===l?bn(a,c,k,b,Ve,this._board[b].type,ne.CAPTURE):b===this._epSquare&&bn(a,c,k,b,Ve,Ve,ne.EP_CAPTURE))}else{if(s&&s!==D)continue;for(let B=0,q=Eh[D].length;B<q;B++){const K=Eh[D][B];for(b=k;b+=K,!(b&136);){if(!this._board[b])bn(a,c,k,b,D);else{if(this._board[b].color===c)break;bn(a,c,k,b,D,this._board[b].type,ne.CAPTURE);break}if(D===Wc||D===Le)break}}}}if((s===void 0||s===Le)&&(!m||f===this._kings[c])){if(this._castling[c]&ne.KSIDE_CASTLE){const k=this._kings[c],D=k+2;!this._board[k+1]&&!this._board[D]&&!this._attacked(l,this._kings[c])&&!this._attacked(l,k+1)&&!this._attacked(l,D)&&bn(a,c,this._kings[c],D,Le,void 0,ne.KSIDE_CASTLE)}if(this._castling[c]&ne.QSIDE_CASTLE){const k=this._kings[c],D=k-2;!this._board[k-1]&&!this._board[k-2]&&!this._board[k-3]&&!this._attacked(l,this._kings[c])&&!this._attacked(l,k-1)&&!this._attacked(l,D)&&bn(a,c,this._kings[c],D,Le,void 0,ne.QSIDE_CASTLE)}}if(!e||this._kings[c]===-1)return a;const g=[];for(let k=0,D=a.length;k<D;k++)this._makeMove(a[k]),this._isKingAttacked(c)||g.push(a[k]),this._undoMove();return g}move(e,{strict:t=!1}={}){let r=null;if(typeof e=="string")r=this._moveFromSan(e,t);else if(e===null)r=this._moveFromSan(Ac,t);else if(typeof e=="object"){const s=this._moves();for(let a=0,c=s.length;a<c;a++)if(e.from===ze(s[a].from)&&e.to===ze(s[a].to)&&(!("promotion"in s[a])||e.promotion===s[a].promotion)){r=s[a];break}}if(!r)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&r.flags&ne.NULL_MOVE)throw new Error("Null move not allowed when in check");const i=new Eo(this,r);return this._makeMove(r),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){var i,s,a,c;const t=this._turn,r=Zi(t);if(this._push(e),e.flags&ne.NULL_MOVE){t===At&&this._moveNumber++,this._halfMoves++,this._turn=r,this._epSquare=Ye;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&ne.EP_CAPTURE&&(this._turn===At?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Le){if(this._kings[t]=e.to,e.flags&ne.KSIDE_CASTLE){const l=e.to-1,h=e.to+1;this._movePiece(h,l)}else if(e.flags&ne.QSIDE_CASTLE){const l=e.to+1,h=e.to-2;this._movePiece(h,l)}this._castling[t]=0}if(this._castling[t]){for(let l=0,h=Tn[t].length;l<h;l++)if(e.from===Tn[t][l].square&&this._castling[t]&Tn[t][l].flag){this._castling[t]^=Tn[t][l].flag;break}}if(this._castling[r]){for(let l=0,h=Tn[r].length;l<h;l++)if(e.to===Tn[r][l].square&&this._castling[r]&Tn[r][l].flag){this._castling[r]^=Tn[r][l].flag;break}}if(this._hash^=this._castlingKey(),e.flags&ne.BIG_PAWN){let l;t===At?l=e.to-16:l=e.to+16,!(e.to-1&136)&&((i=this._board[e.to-1])==null?void 0:i.type)===Ve&&((s=this._board[e.to-1])==null?void 0:s.color)===r||!(e.to+1&136)&&((a=this._board[e.to+1])==null?void 0:a.type)===Ve&&((c=this._board[e.to+1])==null?void 0:c.color)===r?(this._epSquare=l,this._hash^=this._epKey()):this._epSquare=Ye}else this._epSquare=Ye;e.piece===Ve?this._halfMoves=0:e.flags&(ne.CAPTURE|ne.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===At&&this._moveNumber++,this._turn=r,this._hash^=vc}undo(){const e=this._hash,t=this._undoMove();if(t){const r=new Eo(this,t);return this._decPositionCount(e),r}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=vc;const r=this._turn,i=Zi(r);if(t.flags&ne.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:r})),t.captured)if(t.flags&ne.EP_CAPTURE){let s;r===At?s=t.to-16:s=t.to+16,this._set(s,{type:Ve,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(ne.KSIDE_CASTLE|ne.QSIDE_CASTLE)){let s,a;t.flags&ne.KSIDE_CASTLE?(s=t.to+1,a=t.to-1):(s=t.to-2,a=t.to+1),this._movePiece(a,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const r=[];let i=!1;for(const g in this._header)this._header[g]&&r.push(`[${g} "${this._header[g]}"]`+e),i=!0;i&&this._history.length&&r.push(e);const s=g=>{const P=this._comments[this.fen()];if(typeof P<"u"){const k=g.length>0?" ":"";g=`${g}${k}{${P}}`}return g},a=[];for(;this._history.length>0;)a.push(this._undoMove());const c=[];let l="";for(a.length===0&&c.push(s(""));a.length>0;){l=s(l);const g=a.pop();if(!g)break;if(!this._history.length&&g.color==="b"){const P=`${this._moveNumber}. ...`;l=l?`${l} ${P}`:P}else g.color==="w"&&(l.length&&c.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(g,this._moves({legal:!0})),this._makeMove(g)}if(l.length&&c.push(s(l)),c.push(this._header.Result||"*"),t===0)return r.join("")+c.join(" ");const h=function(){return r.length>0&&r[r.length-1]===" "?(r.pop(),!0):!1},f=function(g,P){for(const k of P.split(" "))if(k){if(g+k.length>t){for(;h();)g--;r.push(e),g=0}r.push(k),g+=k.length,r.push(" "),g++}return h()&&g--,g};let m=0;for(let g=0;g<c.length;g++){if(m+c[g].length>t&&c[g].includes("{")){m=f(m,c[g]);continue}m+c[g].length>t&&g!==0?(r[r.length-1]===" "&&r.pop(),r.push(e),m=0):g!==0&&(r.push(" "),m++),r.push(c[g]),m+=c[g].length}return r.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Qc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Qc[e]||null,!0):!1}getHeaders(){const e={};for(const[t,r]of Object.entries(this._header))r!==null&&(e[t]=r);return e}loadPgn(e,{strict:t=!1,newlineChar:r=`\r?
`}={}){r!==`\r?
`&&(e=e.replace(new RegExp(r,"g"),`
`));const i=c_(e);this.reset();const s=i.headers;let a="";for(const h in s)h.toLowerCase()==="fen"&&(a=s[h]),this.header(h,s[h]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let c=i.root;for(;c;){if(c.move){const h=this._moveFromSan(c.move,t);if(h==null)throw new Error(`Invalid move in PGN: ${c.move}`);this._makeMove(h),this._incPositionCount()}c.comment!==void 0&&(this._comments[this.fen()]=c.comment),c=c.variations[0]}const l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let r="";if(e.flags&ne.KSIDE_CASTLE)r="O-O";else if(e.flags&ne.QSIDE_CASTLE)r="O-O-O";else{if(e.flags&ne.NULL_MOVE)return Ac;if(e.piece!==Ve){const i=b_(e,t);r+=e.piece.toUpperCase()+i}e.flags&(ne.CAPTURE|ne.EP_CAPTURE)&&(e.piece===Ve&&(r+=ze(e.from)[0]),r+="x"),r+=ze(e.to),e.promotion&&(r+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?r+="#":r+="+"),this._undoMove(),r}_moveFromSan(e,t=!1){let r=Ic(e);if(t||(r==="0-0"?r="O-O":r==="0-0-0"&&(r="O-O-O")),r==Ac)return{color:this._turn,from:0,to:0,piece:"k",flags:ne.NULL_MOVE};let i=Ih(r),s=this._moves({legal:!0,piece:i});for(let g=0,P=s.length;g<P;g++)if(r===Ic(this._moveToSan(s[g],s)))return s[g];if(t)return null;let a,c,l,h,f,m=!1;if(c=r.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),c?(a=c[1],l=c[2],h=c[3],f=c[4],l.length==1&&(m=!0)):(c=r.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),c&&(a=c[1],l=c[2],h=c[3],f=c[4],l.length==1&&(m=!0))),i=Ih(r),s=this._moves({legal:!0,piece:a||i}),!h)return null;for(let g=0,P=s.length;g<P;g++)if(l){if((!a||a.toLowerCase()==s[g].piece)&&te[l]==s[g].from&&te[h]==s[g].to&&(!f||f.toLowerCase()==s[g].promotion))return s[g];if(m){const k=ze(s[g].from);if((!a||a.toLowerCase()==s[g].piece)&&te[h]==s[g].to&&(l==k[0]||l==k[1])&&(!f||f.toLowerCase()==s[g].promotion))return s[g]}}else if(r===Ic(this._moveToSan(s[g],s)).replace("x",""))return s[g];return null}ascii(){let e=`   +------------------------+
`;for(let t=te.a8;t<=te.h1;t++){if(ps(t)===0&&(e+=" "+"87654321"[vr(t)]+" |"),this._board[t]){const r=this._board[t].type,s=this._board[t].color===ot?r.toUpperCase():r.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let r=0;const i=this._turn;for(let s=0,a=t.length;s<a;s++)this._makeMove(t[s]),this._isKingAttacked(i)||(e-1>0?r+=this.perft(e-1):r++),this._undoMove();return r}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let r=te.a8;r<=te.h1;r++)this._board[r]==null?t.push(null):t.push({square:ze(r),type:this._board[r].type,color:this._board[r].color}),r+1&136&&(e.push(t),t=[],r+=8);return e}squareColor(e){if(e in te){const t=te[e];return(vr(t)+ps(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],r=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const i=t.pop();if(!i)break;e?r.push(new Eo(this,i)):r.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return r}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},r=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(r(this.fen());;){const i=e.pop();if(!i)break;this._makeMove(i),r(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const i of[Le,Sn])t[i]!==void 0&&(t[i]?this._castling[e]|=Ao[i]:this._castling[e]&=~Ao[i]);this._updateCastlingRights();const r=this.getCastlingRights(e);return(t[Le]===void 0||t[Le]===r[Le])&&(t[Sn]===void 0||t[Sn]===r[Sn])}getCastlingRights(e){return{[Le]:(this._castling[e]&Ao[Le])!==0,[Sn]:(this._castling[e]&Ao[Sn])!==0}}moveNumber(){return this._moveNumber}}const R_=()=>{};var Th={};/**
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
 */const kf=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},S_=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Df={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,h=l?n[i+2]:0,f=s>>2,m=(s&3)<<4|c>>4;let g=(c&15)<<2|h>>6,P=h&63;l||(P=64,a||(g=64)),r.push(t[f],t[m],t[g],t[P])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(kf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):S_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;const h=i<n.length?t[n.charAt(i)]:64;++i;const m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new P_;const g=s<<2|c>>4;if(r.push(g),h!==64){const P=c<<4&240|h>>2;if(r.push(P),m!==64){const k=h<<6&192|m;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class P_ extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const C_=function(n){const e=kf(n);return Df.encodeByteArray(e,!0)},Xo=function(n){return C_(n).replace(/\./g,"")},Nf=function(n){try{return Df.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function k_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const D_=()=>k_().__FIREBASE_DEFAULTS__,N_=()=>{if(typeof process>"u"||typeof Th>"u")return;const n=Th.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},V_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Nf(n[1]);return e&&JSON.parse(e)},Ra=()=>{try{return R_()||D_()||N_()||V_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Vf=n=>{var e,t;return(t=(e=Ra())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},O_=n=>{const e=Vf(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Of=()=>{var n;return(n=Ra())===null||n===void 0?void 0:n.config},xf=n=>{var e;return(e=Ra())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class x_{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function yi(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Mf(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function M_(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Xo(JSON.stringify(t)),Xo(JSON.stringify(a)),""].join(".")}const as={};function L_(){const n={prod:[],emulator:[]};for(const e of Object.keys(as))as[e]?n.emulator.push(e):n.prod.push(e);return n}function F_(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let bh=!1;function Lf(n,e){if(typeof window>"u"||typeof document>"u"||!yi(window.location.host)||as[n]===e||as[n]||bh)return;as[n]=e;function t(g){return`__firebase__banner__${g}`}const r="__firebase__banner",s=L_().prod.length>0;function a(){const g=document.getElementById(r);g&&g.remove()}function c(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function l(g,P){g.setAttribute("width","24"),g.setAttribute("id",P),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function h(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{bh=!0,a()},g}function f(g,P){g.setAttribute("id",P),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function m(){const g=F_(r),P=t("text"),k=document.getElementById(P)||document.createElement("span"),D=t("learnmore"),b=document.getElementById(D)||document.createElement("a"),B=t("preprendIcon"),q=document.getElementById(B)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const K=g.element;c(K),f(b,D);const W=h();l(q,B),K.append(q,k,b,W),document.body.appendChild(K)}s?(k.innerText="Preview backend disconnected.",q.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(q.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,k.innerText="Preview backend running in this workspace."),k.setAttribute("id",P)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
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
 */function ct(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function U_(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ct())}function B_(){var n;const e=(n=Ra())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function q_(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function bl(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function j_(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function z_(){const n=ct();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function H_(){return!B_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Rl(){try{return typeof indexedDB=="object"}catch{return!1}}function Sl(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}function Ff(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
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
 */const K_="FirebaseError";class Ht extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=K_,Object.setPrototypeOf(this,Ht.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Nr.prototype.create)}}class Nr{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?G_(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new Ht(i,c,r)}}function G_(n,e){return n.replace(W_,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const W_=/\{\$([^}]+)}/g;function Q_(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function qn(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(Rh(s)&&Rh(a)){if(!qn(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function Rh(n){return n!==null&&typeof n=="object"}/**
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
 */function Cs(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function es(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function ts(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Y_(n,e){const t=new X_(n,e);return t.subscribe.bind(t)}class X_{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");J_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Tc),i.error===void 0&&(i.error=Tc),i.complete===void 0&&(i.complete=Tc);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function J_(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Tc(){}/**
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
 */const Z_=1e3,$_=2,ey=14400*1e3,ty=.5;function Sh(n,e=Z_,t=$_){const r=e*Math.pow(t,n),i=Math.round(ty*r*(Math.random()-.5)*2);return Math.min(ey,r+i)}/**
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
 */function Ee(n){return n&&n._delegate?n._delegate:n}class jt{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const dr="[DEFAULT]";/**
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
 */class ny{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new x_;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(iy(e))try{this.getOrInitializeService({instanceIdentifier:dr})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=dr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=dr){return this.instances.has(e)}getOptions(e=dr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ry(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=dr){return this.component?this.component.multipleInstances?e:dr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ry(n){return n===dr?void 0:n}function iy(n){return n.instantiationMode==="EAGER"}/**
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
 */class sy{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new ny(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var ae;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ae||(ae={}));const oy={debug:ae.DEBUG,verbose:ae.VERBOSE,info:ae.INFO,warn:ae.WARN,error:ae.ERROR,silent:ae.SILENT},ay=ae.INFO,cy={[ae.DEBUG]:"log",[ae.VERBOSE]:"log",[ae.INFO]:"info",[ae.WARN]:"warn",[ae.ERROR]:"error"},ly=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=cy[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Sa{constructor(e){this.name=e,this._logLevel=ay,this._logHandler=ly,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?oy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ae.DEBUG,...e),this._logHandler(this,ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ae.VERBOSE,...e),this._logHandler(this,ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ae.INFO,...e),this._logHandler(this,ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ae.WARN,...e),this._logHandler(this,ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ae.ERROR,...e),this._logHandler(this,ae.ERROR,...e)}}const uy=(n,e)=>e.some(t=>n instanceof t);let Ph,Ch;function hy(){return Ph||(Ph=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function dy(){return Ch||(Ch=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Uf=new WeakMap,Yc=new WeakMap,Bf=new WeakMap,bc=new WeakMap,Pl=new WeakMap;function fy(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Mn(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Uf.set(t,n)}).catch(()=>{}),Pl.set(e,n),e}function py(n){if(Yc.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Yc.set(n,e)}let Xc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Yc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Bf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Mn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function my(n){Xc=n(Xc)}function gy(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(Rc(this),e,...t);return Bf.set(r,e.sort?e.sort():[e]),Mn(r)}:dy().includes(n)?function(...e){return n.apply(Rc(this),e),Mn(Uf.get(this))}:function(...e){return Mn(n.apply(Rc(this),e))}}function _y(n){return typeof n=="function"?gy(n):(n instanceof IDBTransaction&&py(n),uy(n,hy())?new Proxy(n,Xc):n)}function Mn(n){if(n instanceof IDBRequest)return fy(n);if(bc.has(n))return bc.get(n);const e=_y(n);return e!==n&&(bc.set(n,e),Pl.set(e,n)),e}const Rc=n=>Pl.get(n);function qf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),c=Mn(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Mn(a.result),l.oldVersion,l.newVersion,Mn(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}const yy=["get","getKey","getAll","getAllKeys","count"],vy=["put","add","delete","clear"],Sc=new Map;function kh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Sc.get(e))return Sc.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=vy.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||yy.includes(t)))return;const s=async function(a,...c){const l=this.transaction(a,i?"readwrite":"readonly");let h=l.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&l.done]))[0]};return Sc.set(e,s),s}my(n=>({...n,get:(e,t,r)=>kh(e,t)||n.get(e,t,r),has:(e,t)=>!!kh(e,t)||n.has(e,t)}));/**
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
 */class wy{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Ey(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function Ey(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Jc="@firebase/app",Dh="0.13.2";/**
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
 */const fn=new Sa("@firebase/app"),Ay="@firebase/app-compat",Iy="@firebase/analytics-compat",Ty="@firebase/analytics",by="@firebase/app-check-compat",Ry="@firebase/app-check",Sy="@firebase/auth",Py="@firebase/auth-compat",Cy="@firebase/database",ky="@firebase/data-connect",Dy="@firebase/database-compat",Ny="@firebase/functions",Vy="@firebase/functions-compat",Oy="@firebase/installations",xy="@firebase/installations-compat",My="@firebase/messaging",Ly="@firebase/messaging-compat",Fy="@firebase/performance",Uy="@firebase/performance-compat",By="@firebase/remote-config",qy="@firebase/remote-config-compat",jy="@firebase/storage",zy="@firebase/storage-compat",Hy="@firebase/firestore",Ky="@firebase/ai",Gy="@firebase/firestore-compat",Wy="firebase",Qy="11.10.0";/**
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
 */const Zc="[DEFAULT]",Yy={[Jc]:"fire-core",[Ay]:"fire-core-compat",[Ty]:"fire-analytics",[Iy]:"fire-analytics-compat",[Ry]:"fire-app-check",[by]:"fire-app-check-compat",[Sy]:"fire-auth",[Py]:"fire-auth-compat",[Cy]:"fire-rtdb",[ky]:"fire-data-connect",[Dy]:"fire-rtdb-compat",[Ny]:"fire-fn",[Vy]:"fire-fn-compat",[Oy]:"fire-iid",[xy]:"fire-iid-compat",[My]:"fire-fcm",[Ly]:"fire-fcm-compat",[Fy]:"fire-perf",[Uy]:"fire-perf-compat",[By]:"fire-rc",[qy]:"fire-rc-compat",[jy]:"fire-gcs",[zy]:"fire-gcs-compat",[Hy]:"fire-fst",[Gy]:"fire-fst-compat",[Ky]:"fire-vertex","fire-js":"fire-js",[Wy]:"fire-js-all"};/**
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
 */const Jo=new Map,Xy=new Map,$c=new Map;function Nh(n,e){try{n.container.addComponent(e)}catch(t){fn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function rn(n){const e=n.name;if($c.has(e))return fn.debug(`There were multiple attempts to register component ${e}.`),!1;$c.set(e,n);for(const t of Jo.values())Nh(t,n);for(const t of Xy.values())Nh(t,n);return!0}function Vr(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function mt(n){return n==null?!1:n.settings!==void 0}/**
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
 */const Jy={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ln=new Nr("app","Firebase",Jy);/**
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
 */class Zy{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new jt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ln.create("app-deleted",{appName:this._name})}}/**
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
 */const vi=Qy;function jf(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Zc,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw Ln.create("bad-app-name",{appName:String(i)});if(t||(t=Of()),!t)throw Ln.create("no-options");const s=Jo.get(i);if(s){if(qn(t,s.options)&&qn(r,s.config))return s;throw Ln.create("duplicate-app",{appName:i})}const a=new sy(i);for(const l of $c.values())a.addComponent(l);const c=new Zy(t,r,a);return Jo.set(i,c),c}function Cl(n=Zc){const e=Jo.get(n);if(!e&&n===Zc&&Of())return jf();if(!e)throw Ln.create("no-app",{appName:n});return e}function Dt(n,e,t){var r;let i=(r=Yy[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),fn.warn(c.join(" "));return}rn(new jt(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const $y="firebase-heartbeat-database",ev=1,ms="firebase-heartbeat-store";let Pc=null;function zf(){return Pc||(Pc=qf($y,ev,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ms)}catch(t){console.warn(t)}}}}).catch(n=>{throw Ln.create("idb-open",{originalErrorMessage:n.message})})),Pc}async function tv(n){try{const t=(await zf()).transaction(ms),r=await t.objectStore(ms).get(Hf(n));return await t.done,r}catch(e){if(e instanceof Ht)fn.warn(e.message);else{const t=Ln.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});fn.warn(t.message)}}}async function Vh(n,e){try{const r=(await zf()).transaction(ms,"readwrite");await r.objectStore(ms).put(e,Hf(n)),await r.done}catch(t){if(t instanceof Ht)fn.warn(t.message);else{const r=Ln.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});fn.warn(r.message)}}}function Hf(n){return`${n.name}!${n.options.appId}`}/**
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
 */const nv=1024,rv=30;class iv{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ov(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Oh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>rv){const a=av(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){fn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Oh(),{heartbeatsToSend:r,unsentEntries:i}=sv(this._heartbeatsCache.heartbeats),s=Xo(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return fn.warn(t),""}}}function Oh(){return new Date().toISOString().substring(0,10)}function sv(n,e=nv){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),xh(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),xh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class ov{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Rl()?Sl().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await tv(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Vh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Vh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function xh(n){return Xo(JSON.stringify({version:2,heartbeats:n})).length}function av(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function cv(n){rn(new jt("platform-logger",e=>new wy(e),"PRIVATE")),rn(new jt("heartbeat",e=>new iv(e),"PRIVATE")),Dt(Jc,Dh,n),Dt(Jc,Dh,"esm2017"),Dt("fire-js","")}cv("");var lv="firebase",uv="11.10.0";/**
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
 */Dt(lv,uv,"app");function kl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function Kf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const hv=Kf,Gf=new Nr("auth","Firebase",Kf());/**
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
 */const Zo=new Sa("@firebase/auth");function dv(n,...e){Zo.logLevel<=ae.WARN&&Zo.warn(`Auth (${vi}): ${n}`,...e)}function Lo(n,...e){Zo.logLevel<=ae.ERROR&&Zo.error(`Auth (${vi}): ${n}`,...e)}/**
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
 */function Nt(n,...e){throw Nl(n,...e)}function Bt(n,...e){return Nl(n,...e)}function Dl(n,e,t){const r=Object.assign(Object.assign({},hv()),{[e]:t});return new Nr("auth","Firebase",r).create(e,{appName:n.name})}function Xt(n){return Dl(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Wf(n,e,t){const r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&Nt(n,"argument-error"),Dl(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Nl(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Gf.create(n,...e)}function ee(n,e,...t){if(!n)throw Nl(e,...t)}function un(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Lo(e),new Error(e)}function pn(n,e){n||un(e)}/**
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
 */function el(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function fv(){return Mh()==="http:"||Mh()==="https:"}function Mh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function pv(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(fv()||bl()||"connection"in navigator)?navigator.onLine:!0}function mv(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ks{constructor(e,t){this.shortDelay=e,this.longDelay=t,pn(t>e,"Short delay should be less than long delay!"),this.isMobile=U_()||j_()}get(){return pv()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Vl(n,e){pn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class Qf{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;un("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;un("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;un("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const gv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const _v=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],yv=new ks(3e4,6e4);function Xn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Jn(n,e,t,r,i={}){return Yf(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});const c=Cs(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:l},s);return q_()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&yi(n.emulatorConfig.host)&&(h.credentials="include"),Qf.fetch()(await Xf(n,n.config.apiHost,t,c),h)})}async function Yf(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},gv),e);try{const i=new wv(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw Io(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const c=s.ok?a.errorMessage:a.error.message,[l,h]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Io(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Io(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Io(n,"user-disabled",a);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw Dl(n,f,h);Nt(n,f)}}catch(i){if(i instanceof Ht)throw i;Nt(n,"network-request-failed",{message:String(i)})}}async function Ds(n,e,t,r,i={}){const s=await Jn(n,e,t,r,i);return"mfaPendingCredential"in s&&Nt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Xf(n,e,t,r){const i=`${e}${t}?${r}`,s=n,a=s.config.emulator?Vl(n.config,i):`${n.config.apiScheme}://${i}`;return _v.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function vv(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class wv{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Bt(this.auth,"network-request-failed")),yv.get())})}}function Io(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const i=Bt(n,e,r);return i.customData._tokenResponse=t,i}function Lh(n){return n!==void 0&&n.enterprise!==void 0}class Ev{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return vv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Av(n,e){return Jn(n,"GET","/v2/recaptchaConfig",Xn(n,e))}/**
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
 */async function Iv(n,e){return Jn(n,"POST","/v1/accounts:delete",e)}async function $o(n,e){return Jn(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function cs(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Tv(n,e=!1){const t=Ee(n),r=await t.getIdToken(e),i=Ol(r);ee(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:cs(Cc(i.auth_time)),issuedAtTime:cs(Cc(i.iat)),expirationTime:cs(Cc(i.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function Cc(n){return Number(n)*1e3}function Ol(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Lo("JWT malformed, contained fewer than 3 sections"),null;try{const i=Nf(t);return i?JSON.parse(i):(Lo("Failed to decode base64 JWT payload"),null)}catch(i){return Lo("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Fh(n){const e=Ol(n);return ee(e,"internal-error"),ee(typeof e.exp<"u","internal-error"),ee(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function gs(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ht&&bv(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function bv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Rv{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class tl{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=cs(this.lastLoginAt),this.creationTime=cs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ea(n){var e;const t=n.auth,r=await n.getIdToken(),i=await gs(n,$o(t,{idToken:r}));ee(i==null?void 0:i.users.length,t,"internal-error");const s=i.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Jf(s.providerUserInfo):[],c=Pv(n.providerData,a),l=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(c!=null&&c.length),f=l?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new tl(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(n,m)}async function Sv(n){const e=Ee(n);await ea(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Pv(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Jf(n){return n.map(e=>{var{providerId:t}=e,r=kl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function Cv(n,e){const t=await Yf(n,{},async()=>{const r=Cs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await Xf(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:r};return n.emulatorConfig&&yi(n.emulatorConfig.host)&&(l.credentials="include"),Qf.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function kv(n,e){return Jn(n,"POST","/v2/accounts:revokeToken",Xn(n,e))}/**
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
 */class ni{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ee(e.idToken,"internal-error"),ee(typeof e.idToken<"u","internal-error"),ee(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Fh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ee(e.length!==0,"internal-error");const t=Fh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ee(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:i,expiresIn:s}=await Cv(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new ni;return r&&(ee(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ee(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ee(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ni,this.toJSON())}_performRefresh(){return un("not implemented")}}/**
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
 */function Rn(n,e){ee(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Ut{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=kl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Rv(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new tl(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await gs(this,this.stsTokenManager.getToken(this.auth,e));return ee(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Tv(this,e)}reload(){return Sv(this)}_assign(e){this!==e&&(ee(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ut(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){ee(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await ea(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(mt(this.auth.app))return Promise.reject(Xt(this.auth));const e=await this.getIdToken();return await gs(this,Iv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,c,l,h,f;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(i=t.email)!==null&&i!==void 0?i:void 0,P=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,k=(a=t.photoURL)!==null&&a!==void 0?a:void 0,D=(c=t.tenantId)!==null&&c!==void 0?c:void 0,b=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,B=(h=t.createdAt)!==null&&h!==void 0?h:void 0,q=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:K,emailVerified:W,isAnonymous:le,providerData:z,stsTokenManager:v}=t;ee(K&&v,e,"internal-error");const _=ni.fromJSON(this.name,v);ee(typeof K=="string",e,"internal-error"),Rn(m,e.name),Rn(g,e.name),ee(typeof W=="boolean",e,"internal-error"),ee(typeof le=="boolean",e,"internal-error"),Rn(P,e.name),Rn(k,e.name),Rn(D,e.name),Rn(b,e.name),Rn(B,e.name),Rn(q,e.name);const y=new Ut({uid:K,auth:e,email:g,emailVerified:W,displayName:m,isAnonymous:le,photoURL:k,phoneNumber:P,tenantId:D,stsTokenManager:_,createdAt:B,lastLoginAt:q});return z&&Array.isArray(z)&&(y.providerData=z.map(E=>Object.assign({},E))),b&&(y._redirectEventId=b),y}static async _fromIdTokenResponse(e,t,r=!1){const i=new ni;i.updateFromServerResponse(t);const s=new Ut({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await ea(s),s}static async _fromGetAccountInfoResponse(e,t,r){const i=t.users[0];ee(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?Jf(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new ni;c.updateFromIdToken(r);const l=new Ut({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new tl(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(l,h),l}}/**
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
 */const Uh=new Map;function hn(n){pn(n instanceof Function,"Expected a class definition");let e=Uh.get(n);return e?(pn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Uh.set(n,e),e)}/**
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
 */class Zf{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Zf.type="NONE";const Bh=Zf;/**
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
 */function Fo(n,e,t){return`firebase:${n}:${e}:${t}`}class ri{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=Fo(this.userKey,i.apiKey,s),this.fullPersistenceKey=Fo("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await $o(this.auth,{idToken:e}).catch(()=>{});return t?Ut._fromGetAccountInfoResponse(this.auth,t,e):null}return Ut._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new ri(hn(Bh),e,r);const i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let s=i[0]||hn(Bh);const a=Fo(r,e.config.apiKey,e.name);let c=null;for(const h of t)try{const f=await h._get(a);if(f){let m;if(typeof f=="string"){const g=await $o(e,{idToken:f}).catch(()=>{});if(!g)break;m=await Ut._fromGetAccountInfoResponse(e,g,f)}else m=Ut._fromJSON(e,f);h!==s&&(c=m),s=h;break}}catch{}const l=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new ri(s,e,r):(s=l[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new ri(s,e,r))}}/**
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
 */function qh(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(np(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if($f(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ip(e))return"Blackberry";if(sp(e))return"Webos";if(ep(e))return"Safari";if((e.includes("chrome/")||tp(e))&&!e.includes("edge/"))return"Chrome";if(rp(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function $f(n=ct()){return/firefox\//i.test(n)}function ep(n=ct()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function tp(n=ct()){return/crios\//i.test(n)}function np(n=ct()){return/iemobile/i.test(n)}function rp(n=ct()){return/android/i.test(n)}function ip(n=ct()){return/blackberry/i.test(n)}function sp(n=ct()){return/webos/i.test(n)}function xl(n=ct()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Dv(n=ct()){var e;return xl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Nv(){return z_()&&document.documentMode===10}function op(n=ct()){return xl(n)||rp(n)||sp(n)||ip(n)||/windows phone/i.test(n)||np(n)}/**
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
 */function ap(n,e=[]){let t;switch(n){case"Browser":t=qh(ct());break;case"Worker":t=`${qh(ct())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${vi}/${r}`}/**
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
 */class Vv{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=s=>new Promise((a,c)=>{try{const l=e(s);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function Ov(n,e={}){return Jn(n,"GET","/v2/passwordPolicy",Xn(n,e))}/**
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
 */const xv=6;class Mv{constructor(e){var t,r,i,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:xv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(s=l.containsUppercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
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
 */class Lv{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new jh(this),this.idTokenSubscription=new jh(this),this.beforeStateQueue=new Vv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Gf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=hn(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await ri.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await $o(this,{idToken:e}),r=await Ut._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(mt(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&(l!=null&&l.user)&&(i=l.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return ee(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ea(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=mv()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(mt(this.app))return Promise.reject(Xt(this));const t=e?Ee(e):null;return t&&ee(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ee(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return mt(this.app)?Promise.reject(Xt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return mt(this.app)?Promise.reject(Xt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(hn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Ov(this),t=new Mv(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Nr("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await kv(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&hn(e)||this._popupRedirectResolver;ee(t,this,"argument-error"),this.redirectPersistenceManager=await ri.create(this,[hn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ee(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,i);return()=>{a=!0,l()}}else{const l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ee(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ap(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(mt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&dv(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function yn(n){return Ee(n)}class jh{constructor(e){this.auth=e,this.observer=null,this.addObserver=Y_(t=>this.observer=t)}get next(){return ee(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Pa={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Fv(n){Pa=n}function cp(n){return Pa.loadJS(n)}function Uv(){return Pa.recaptchaEnterpriseScript}function Bv(){return Pa.gapiScript}function qv(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class jv{constructor(){this.enterprise=new zv}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class zv{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const Hv="recaptcha-enterprise",lp="NO_RECAPTCHA";class Kv{constructor(e){this.type=Hv,this.auth=yn(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{Av(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const h=new Ev(l);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(l=>{c(l)})})}function i(s,a,c){const l=window.grecaptcha;Lh(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(lp)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new jv().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Lh(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Uv();l.length!==0&&(l+=c),cp(l).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}}async function zh(n,e,t,r=!1,i=!1){const s=new Kv(n);let a;if(i)a=lp;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const l=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function nl(n,e,t,r,i){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await zh(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await zh(n,e,t,t==="getOobCode");return r(n,c)}else return Promise.reject(a)})}/**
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
 */function Gv(n,e){const t=Vr(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(qn(s,e??{}))return i;Nt(i,"already-initialized")}return t.initialize({options:e})}function Wv(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(hn);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Qv(n,e,t){const r=yn(n);ee(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=up(e),{host:a,port:c}=Yv(e),l=c===null?"":`:${c}`,h={url:`${s}//${a}${l}/`},f=Object.freeze({host:a,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){ee(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),ee(qn(h,r.config.emulator)&&qn(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,yi(a)?(Mf(`${s}//${a}${l}`),Lf("Auth",!0)):Xv()}function up(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Yv(n){const e=up(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:Hh(r.substr(s.length+1))}}else{const[s,a]=r.split(":");return{host:s,port:Hh(a)}}}function Hh(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function Xv(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Ml{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return un("not implemented")}_getIdTokenResponse(e){return un("not implemented")}_linkToIdToken(e,t){return un("not implemented")}_getReauthenticationResolver(e){return un("not implemented")}}async function Jv(n,e){return Jn(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function Zv(n,e){return Ds(n,"POST","/v1/accounts:signInWithPassword",Xn(n,e))}/**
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
 */async function $v(n,e){return Ds(n,"POST","/v1/accounts:signInWithEmailLink",Xn(n,e))}async function ew(n,e){return Ds(n,"POST","/v1/accounts:signInWithEmailLink",Xn(n,e))}/**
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
 */class _s extends Ml{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new _s(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new _s(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return nl(e,t,"signInWithPassword",Zv);case"emailLink":return $v(e,{email:this._email,oobCode:this._password});default:Nt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return nl(e,r,"signUpPassword",Jv);case"emailLink":return ew(e,{idToken:t,email:this._email,oobCode:this._password});default:Nt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function ii(n,e){return Ds(n,"POST","/v1/accounts:signInWithIdp",Xn(n,e))}/**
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
 */const tw="http://localhost";class Ir extends Ml{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ir(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Nt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=kl(t,["providerId","signInMethod"]);if(!r||!i)return null;const a=new Ir(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return ii(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,ii(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,ii(e,t)}buildRequest(){const e={requestUri:tw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Cs(t)}return e}}/**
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
 */function nw(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function rw(n){const e=es(ts(n)).link,t=e?es(ts(e)).deep_link_id:null,r=es(ts(n)).deep_link_id;return(r?es(ts(r)).link:null)||r||t||e||n}class Ll{constructor(e){var t,r,i,s,a,c;const l=es(ts(e)),h=(t=l.apiKey)!==null&&t!==void 0?t:null,f=(r=l.oobCode)!==null&&r!==void 0?r:null,m=nw((i=l.mode)!==null&&i!==void 0?i:null);ee(h&&f&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=f,this.continueUrl=(s=l.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=rw(e);try{return new Ll(t)}catch{return null}}}/**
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
 */class wi{constructor(){this.providerId=wi.PROVIDER_ID}static credential(e,t){return _s._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Ll.parseLink(t);return ee(r,"argument-error"),_s._fromEmailAndCode(e,r.code,r.tenantId)}}wi.PROVIDER_ID="password";wi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";wi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Ca{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Ns extends Ca{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Pn extends Ns{constructor(){super("facebook.com")}static credential(e){return Ir._fromParams({providerId:Pn.PROVIDER_ID,signInMethod:Pn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Pn.credentialFromTaggedObject(e)}static credentialFromError(e){return Pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Pn.credential(e.oauthAccessToken)}catch{return null}}}Pn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Pn.PROVIDER_ID="facebook.com";/**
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
 */class Yt extends Ns{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ir._fromParams({providerId:Yt.PROVIDER_ID,signInMethod:Yt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Yt.credentialFromTaggedObject(e)}static credentialFromError(e){return Yt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Yt.credential(t,r)}catch{return null}}}Yt.GOOGLE_SIGN_IN_METHOD="google.com";Yt.PROVIDER_ID="google.com";/**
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
 */class Cn extends Ns{constructor(){super("github.com")}static credential(e){return Ir._fromParams({providerId:Cn.PROVIDER_ID,signInMethod:Cn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Cn.credentialFromTaggedObject(e)}static credentialFromError(e){return Cn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Cn.credential(e.oauthAccessToken)}catch{return null}}}Cn.GITHUB_SIGN_IN_METHOD="github.com";Cn.PROVIDER_ID="github.com";/**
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
 */class kn extends Ns{constructor(){super("twitter.com")}static credential(e,t){return Ir._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return kn.credential(t,r)}catch{return null}}}kn.TWITTER_SIGN_IN_METHOD="twitter.com";kn.PROVIDER_ID="twitter.com";/**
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
 */async function iw(n,e){return Ds(n,"POST","/v1/accounts:signUp",Xn(n,e))}/**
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
 */class Tr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){const s=await Ut._fromIdTokenResponse(e,r,i),a=Kh(r);return new Tr({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const i=Kh(r);return new Tr({user:e,providerId:i,_tokenResponse:r,operationType:t})}}function Kh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class ta extends Ht{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,ta.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new ta(e,t,r,i)}}function hp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?ta._fromErrorAndOperation(n,s,e,r):s})}async function sw(n,e,t=!1){const r=await gs(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Tr._forOperation(n,"link",r)}/**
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
 */async function ow(n,e,t=!1){const{auth:r}=n;if(mt(r.app))return Promise.reject(Xt(r));const i="reauthenticate";try{const s=await gs(n,hp(r,i,e,n),t);ee(s.idToken,r,"internal-error");const a=Ol(s.idToken);ee(a,r,"internal-error");const{sub:c}=a;return ee(n.uid===c,r,"user-mismatch"),Tr._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Nt(r,"user-mismatch"),s}}/**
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
 */async function dp(n,e,t=!1){if(mt(n.app))return Promise.reject(Xt(n));const r="signIn",i=await hp(n,r,e),s=await Tr._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function aw(n,e){return dp(yn(n),e)}/**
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
 */async function fp(n){const e=yn(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function cw(n,e,t){if(mt(n.app))return Promise.reject(Xt(n));const r=yn(n),a=await nl(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",iw).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&fp(n),l}),c=await Tr._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(c.user),c}function lw(n,e,t){return mt(n.app)?Promise.reject(Xt(n)):aw(Ee(n),wi.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&fp(n),r})}function uw(n,e,t,r){return Ee(n).onIdTokenChanged(e,t,r)}function hw(n,e,t){return Ee(n).beforeAuthStateChanged(e,t)}function Gh(n,e,t,r){return Ee(n).onAuthStateChanged(e,t,r)}function dw(n){return Ee(n).signOut()}const na="__sak";/**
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
 */class pp{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(na,"1"),this.storage.removeItem(na),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const fw=1e3,pw=10;class mp extends pp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=op(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);Nv()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,pw):i()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},fw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}mp.type="LOCAL";const mw=mp;/**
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
 */class gp extends pp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}gp.type="SESSION";const _p=gp;/**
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
 */function gw(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class ka{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const r=new ka(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const c=Array.from(a).map(async h=>h(t.origin,s)),l=await gw(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ka.receivers=[];/**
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
 */function Fl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class _w{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,l)=>{const h=Fl("",20);i.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(m){const g=m;if(g.data.eventId===h)switch(g.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(g.data.response);break;default:clearTimeout(f),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function Jt(){return window}function yw(n){Jt().location.href=n}/**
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
 */function yp(){return typeof Jt().WorkerGlobalScope<"u"&&typeof Jt().importScripts=="function"}async function vw(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function ww(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Ew(){return yp()?self:null}/**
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
 */const vp="firebaseLocalStorageDb",Aw=1,ra="firebaseLocalStorage",wp="fbase_key";class Vs{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Da(n,e){return n.transaction([ra],e?"readwrite":"readonly").objectStore(ra)}function Iw(){const n=indexedDB.deleteDatabase(vp);return new Vs(n).toPromise()}function rl(){const n=indexedDB.open(vp,Aw);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(ra,{keyPath:wp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(ra)?e(r):(r.close(),await Iw(),e(await rl()))})})}async function Wh(n,e,t){const r=Da(n,!0).put({[wp]:e,value:t});return new Vs(r).toPromise()}async function Tw(n,e){const t=Da(n,!1).get(e),r=await new Vs(t).toPromise();return r===void 0?null:r.value}function Qh(n,e){const t=Da(n,!0).delete(e);return new Vs(t).toPromise()}const bw=800,Rw=3;class Ep{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await rl(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>Rw)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return yp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ka._getInstance(Ew()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await vw(),!this.activeServiceWorker)return;this.sender=new _w(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||ww()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await rl();return await Wh(e,na,"1"),await Qh(e,na),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Wh(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>Tw(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Qh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=Da(i,!1).getAll();return new Vs(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),bw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Ep.type="LOCAL";const Sw=Ep;new ks(3e4,6e4);/**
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
 */function Ul(n,e){return e?hn(e):(ee(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Bl extends Ml{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ii(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ii(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ii(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Pw(n){return dp(n.auth,new Bl(n),n.bypassAuthState)}function Cw(n){const{auth:e,user:t}=n;return ee(t,e,"internal-error"),ow(t,new Bl(n),n.bypassAuthState)}async function kw(n){const{auth:e,user:t}=n;return ee(t,e,"internal-error"),sw(t,new Bl(n),n.bypassAuthState)}/**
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
 */class Ap{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Pw;case"linkViaPopup":case"linkViaRedirect":return kw;case"reauthViaPopup":case"reauthViaRedirect":return Cw;default:Nt(this.auth,"internal-error")}}resolve(e){pn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){pn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Dw=new ks(2e3,1e4);async function Nw(n,e,t){if(mt(n.app))return Promise.reject(Bt(n,"operation-not-supported-in-this-environment"));const r=yn(n);Wf(n,e,Ca);const i=Ul(r,t);return new pr(r,"signInViaPopup",e,i).executeNotNull()}class pr extends Ap{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,pr.currentPopupAction&&pr.currentPopupAction.cancel(),pr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ee(e,this.auth,"internal-error"),e}async onExecution(){pn(this.filter.length===1,"Popup operations only handle one event");const e=Fl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Bt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Bt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,pr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Bt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Dw.get())};e()}}pr.currentPopupAction=null;/**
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
 */const Vw="pendingRedirect",Uo=new Map;class Ow extends Ap{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Uo.get(this.auth._key());if(!e){try{const r=await xw(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Uo.set(this.auth._key(),e)}return this.bypassAuthState||Uo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function xw(n,e){const t=Tp(e),r=Ip(n);if(!await r._isAvailable())return!1;const i=await r._get(t)==="true";return await r._remove(t),i}async function Mw(n,e){return Ip(n)._set(Tp(e),"true")}function Lw(n,e){Uo.set(n._key(),e)}function Ip(n){return hn(n._redirectPersistence)}function Tp(n){return Fo(Vw,n.config.apiKey,n.name)}/**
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
 */function Fw(n,e,t){return Uw(n,e,t)}async function Uw(n,e,t){if(mt(n.app))return Promise.reject(Xt(n));const r=yn(n);Wf(n,e,Ca),await r._initializationPromise;const i=Ul(r,t);return await Mw(i,r),i._openRedirect(r,e,"signInViaRedirect")}async function Bw(n,e,t=!1){if(mt(n.app))return Promise.reject(Xt(n));const r=yn(n),i=Ul(r,e),a=await new Ow(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const qw=600*1e3;class jw{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!zw(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!bp(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(Bt(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=qw&&this.cachedEventUids.clear(),this.cachedEventUids.has(Yh(e))}saveEventToCache(e){this.cachedEventUids.add(Yh(e)),this.lastProcessedEventTime=Date.now()}}function Yh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function bp({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function zw(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return bp(n);default:return!1}}/**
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
 */async function Hw(n,e={}){return Jn(n,"GET","/v1/projects",e)}/**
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
 */const Kw=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Gw=/^https?/;async function Ww(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Hw(n);for(const t of e)try{if(Qw(t))return}catch{}Nt(n,"unauthorized-domain")}function Qw(n){const e=el(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!Gw.test(t))return!1;if(Kw.test(n))return r===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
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
 */const Yw=new ks(3e4,6e4);function Xh(){const n=Jt().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Xw(n){return new Promise((e,t)=>{var r,i,s;function a(){Xh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Xh(),t(Bt(n,"network-request-failed"))},timeout:Yw.get()})}if(!((i=(r=Jt().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=Jt().gapi)===null||s===void 0)&&s.load)a();else{const c=qv("iframefcb");return Jt()[c]=()=>{gapi.load?a():t(Bt(n,"network-request-failed"))},cp(`${Bv()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Bo=null,e})}let Bo=null;function Jw(n){return Bo=Bo||Xw(n),Bo}/**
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
 */const Zw=new ks(5e3,15e3),$w="__/auth/iframe",e0="emulator/auth/iframe",t0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},n0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function r0(n){const e=n.config;ee(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Vl(e,e0):`https://${n.config.authDomain}/${$w}`,r={apiKey:e.apiKey,appName:n.name,v:vi},i=n0.get(n.config.apiHost);i&&(r.eid=i);const s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Cs(r).slice(1)}`}async function i0(n){const e=await Jw(n),t=Jt().gapi;return ee(t,n,"internal-error"),e.open({where:document.body,url:r0(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:t0,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const a=Bt(n,"network-request-failed"),c=Jt().setTimeout(()=>{s(a)},Zw.get());function l(){Jt().clearTimeout(c),i(r)}r.ping(l).then(l,()=>{s(a)})}))}/**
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
 */const s0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},o0=500,a0=600,c0="_blank",l0="http://localhost";class Jh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function u0(n,e,t,r=o0,i=a0){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},s0),{width:r.toString(),height:i.toString(),top:s,left:a}),h=ct().toLowerCase();t&&(c=tp(h)?c0:t),$f(h)&&(e=e||l0,l.scrollbars="yes");const f=Object.entries(l).reduce((g,[P,k])=>`${g}${P}=${k},`,"");if(Dv(h)&&c!=="_self")return h0(e||"",c),new Jh(null);const m=window.open(e||"",c,f);ee(m,n,"popup-blocked");try{m.focus()}catch{}return new Jh(m)}function h0(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const d0="__/auth/handler",f0="emulator/auth/handler",p0=encodeURIComponent("fac");async function Zh(n,e,t,r,i,s){ee(n.config.authDomain,n,"auth-domain-config-required"),ee(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:vi,eventId:i};if(e instanceof Ca){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Q_(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,m]of Object.entries({}))a[f]=m}if(e instanceof Ns){const f=e.getScopes().filter(m=>m!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);const c=a;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),h=l?`#${p0}=${encodeURIComponent(l)}`:"";return`${m0(n)}?${Cs(c).slice(1)}${h}`}function m0({config:n}){return n.emulator?Vl(n,f0):`https://${n.authDomain}/${d0}`}/**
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
 */const kc="webStorageSupport";class g0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=_p,this._completeRedirectFn=Bw,this._overrideRedirectResult=Lw}async _openPopup(e,t,r,i){var s;pn((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await Zh(e,t,r,el(),i);return u0(e,a,Fl())}async _openRedirect(e,t,r,i){await this._originValidation(e);const s=await Zh(e,t,r,el(),i);return yw(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(pn(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await i0(e),r=new jw(e);return t.register("authEvent",i=>(ee(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(kc,{type:kc},i=>{var s;const a=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[kc];a!==void 0&&t(!!a),Nt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Ww(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return op()||ep()||xl()}}const _0=g0;var $h="@firebase/auth",ed="1.10.8";/**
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
 */class y0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ee(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function v0(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function w0(n){rn(new jt("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ee(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ap(n)},h=new Lv(r,i,s,l);return Wv(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),rn(new jt("auth-internal",e=>{const t=yn(e.getProvider("auth").getImmediate());return(r=>new y0(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Dt($h,ed,v0(n)),Dt($h,ed,"esm2017")}/**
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
 */const E0=300,A0=xf("authIdTokenMaxAge")||E0;let td=null;const I0=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>A0)return;const i=t==null?void 0:t.token;td!==i&&(td=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function T0(n=Cl()){const e=Vr(n,"auth");if(e.isInitialized())return e.getImmediate();const t=Gv(n,{popupRedirectResolver:_0,persistence:[Sw,mw,_p]}),r=xf("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const a=I0(s.toString());hw(t,a,()=>a(t.currentUser)),uw(t,c=>a(c))}}const i=Vf("auth");return i&&Qv(t,`http://${i}`),t}function b0(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Fv({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{const s=Bt("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",b0().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});w0("Browser");var nd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Fn,Rp;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(v,_){function y(){}y.prototype=_.prototype,v.D=_.prototype,v.prototype=new y,v.prototype.constructor=v,v.C=function(E,I,T){for(var w=Array(arguments.length-2),de=2;de<arguments.length;de++)w[de-2]=arguments[de];return _.prototype[I].apply(E,w)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(v,_,y){y||(y=0);var E=Array(16);if(typeof _=="string")for(var I=0;16>I;++I)E[I]=_.charCodeAt(y++)|_.charCodeAt(y++)<<8|_.charCodeAt(y++)<<16|_.charCodeAt(y++)<<24;else for(I=0;16>I;++I)E[I]=_[y++]|_[y++]<<8|_[y++]<<16|_[y++]<<24;_=v.g[0],y=v.g[1],I=v.g[2];var T=v.g[3],w=_+(T^y&(I^T))+E[0]+3614090360&4294967295;_=y+(w<<7&4294967295|w>>>25),w=T+(I^_&(y^I))+E[1]+3905402710&4294967295,T=_+(w<<12&4294967295|w>>>20),w=I+(y^T&(_^y))+E[2]+606105819&4294967295,I=T+(w<<17&4294967295|w>>>15),w=y+(_^I&(T^_))+E[3]+3250441966&4294967295,y=I+(w<<22&4294967295|w>>>10),w=_+(T^y&(I^T))+E[4]+4118548399&4294967295,_=y+(w<<7&4294967295|w>>>25),w=T+(I^_&(y^I))+E[5]+1200080426&4294967295,T=_+(w<<12&4294967295|w>>>20),w=I+(y^T&(_^y))+E[6]+2821735955&4294967295,I=T+(w<<17&4294967295|w>>>15),w=y+(_^I&(T^_))+E[7]+4249261313&4294967295,y=I+(w<<22&4294967295|w>>>10),w=_+(T^y&(I^T))+E[8]+1770035416&4294967295,_=y+(w<<7&4294967295|w>>>25),w=T+(I^_&(y^I))+E[9]+2336552879&4294967295,T=_+(w<<12&4294967295|w>>>20),w=I+(y^T&(_^y))+E[10]+4294925233&4294967295,I=T+(w<<17&4294967295|w>>>15),w=y+(_^I&(T^_))+E[11]+2304563134&4294967295,y=I+(w<<22&4294967295|w>>>10),w=_+(T^y&(I^T))+E[12]+1804603682&4294967295,_=y+(w<<7&4294967295|w>>>25),w=T+(I^_&(y^I))+E[13]+4254626195&4294967295,T=_+(w<<12&4294967295|w>>>20),w=I+(y^T&(_^y))+E[14]+2792965006&4294967295,I=T+(w<<17&4294967295|w>>>15),w=y+(_^I&(T^_))+E[15]+1236535329&4294967295,y=I+(w<<22&4294967295|w>>>10),w=_+(I^T&(y^I))+E[1]+4129170786&4294967295,_=y+(w<<5&4294967295|w>>>27),w=T+(y^I&(_^y))+E[6]+3225465664&4294967295,T=_+(w<<9&4294967295|w>>>23),w=I+(_^y&(T^_))+E[11]+643717713&4294967295,I=T+(w<<14&4294967295|w>>>18),w=y+(T^_&(I^T))+E[0]+3921069994&4294967295,y=I+(w<<20&4294967295|w>>>12),w=_+(I^T&(y^I))+E[5]+3593408605&4294967295,_=y+(w<<5&4294967295|w>>>27),w=T+(y^I&(_^y))+E[10]+38016083&4294967295,T=_+(w<<9&4294967295|w>>>23),w=I+(_^y&(T^_))+E[15]+3634488961&4294967295,I=T+(w<<14&4294967295|w>>>18),w=y+(T^_&(I^T))+E[4]+3889429448&4294967295,y=I+(w<<20&4294967295|w>>>12),w=_+(I^T&(y^I))+E[9]+568446438&4294967295,_=y+(w<<5&4294967295|w>>>27),w=T+(y^I&(_^y))+E[14]+3275163606&4294967295,T=_+(w<<9&4294967295|w>>>23),w=I+(_^y&(T^_))+E[3]+4107603335&4294967295,I=T+(w<<14&4294967295|w>>>18),w=y+(T^_&(I^T))+E[8]+1163531501&4294967295,y=I+(w<<20&4294967295|w>>>12),w=_+(I^T&(y^I))+E[13]+2850285829&4294967295,_=y+(w<<5&4294967295|w>>>27),w=T+(y^I&(_^y))+E[2]+4243563512&4294967295,T=_+(w<<9&4294967295|w>>>23),w=I+(_^y&(T^_))+E[7]+1735328473&4294967295,I=T+(w<<14&4294967295|w>>>18),w=y+(T^_&(I^T))+E[12]+2368359562&4294967295,y=I+(w<<20&4294967295|w>>>12),w=_+(y^I^T)+E[5]+4294588738&4294967295,_=y+(w<<4&4294967295|w>>>28),w=T+(_^y^I)+E[8]+2272392833&4294967295,T=_+(w<<11&4294967295|w>>>21),w=I+(T^_^y)+E[11]+1839030562&4294967295,I=T+(w<<16&4294967295|w>>>16),w=y+(I^T^_)+E[14]+4259657740&4294967295,y=I+(w<<23&4294967295|w>>>9),w=_+(y^I^T)+E[1]+2763975236&4294967295,_=y+(w<<4&4294967295|w>>>28),w=T+(_^y^I)+E[4]+1272893353&4294967295,T=_+(w<<11&4294967295|w>>>21),w=I+(T^_^y)+E[7]+4139469664&4294967295,I=T+(w<<16&4294967295|w>>>16),w=y+(I^T^_)+E[10]+3200236656&4294967295,y=I+(w<<23&4294967295|w>>>9),w=_+(y^I^T)+E[13]+681279174&4294967295,_=y+(w<<4&4294967295|w>>>28),w=T+(_^y^I)+E[0]+3936430074&4294967295,T=_+(w<<11&4294967295|w>>>21),w=I+(T^_^y)+E[3]+3572445317&4294967295,I=T+(w<<16&4294967295|w>>>16),w=y+(I^T^_)+E[6]+76029189&4294967295,y=I+(w<<23&4294967295|w>>>9),w=_+(y^I^T)+E[9]+3654602809&4294967295,_=y+(w<<4&4294967295|w>>>28),w=T+(_^y^I)+E[12]+3873151461&4294967295,T=_+(w<<11&4294967295|w>>>21),w=I+(T^_^y)+E[15]+530742520&4294967295,I=T+(w<<16&4294967295|w>>>16),w=y+(I^T^_)+E[2]+3299628645&4294967295,y=I+(w<<23&4294967295|w>>>9),w=_+(I^(y|~T))+E[0]+4096336452&4294967295,_=y+(w<<6&4294967295|w>>>26),w=T+(y^(_|~I))+E[7]+1126891415&4294967295,T=_+(w<<10&4294967295|w>>>22),w=I+(_^(T|~y))+E[14]+2878612391&4294967295,I=T+(w<<15&4294967295|w>>>17),w=y+(T^(I|~_))+E[5]+4237533241&4294967295,y=I+(w<<21&4294967295|w>>>11),w=_+(I^(y|~T))+E[12]+1700485571&4294967295,_=y+(w<<6&4294967295|w>>>26),w=T+(y^(_|~I))+E[3]+2399980690&4294967295,T=_+(w<<10&4294967295|w>>>22),w=I+(_^(T|~y))+E[10]+4293915773&4294967295,I=T+(w<<15&4294967295|w>>>17),w=y+(T^(I|~_))+E[1]+2240044497&4294967295,y=I+(w<<21&4294967295|w>>>11),w=_+(I^(y|~T))+E[8]+1873313359&4294967295,_=y+(w<<6&4294967295|w>>>26),w=T+(y^(_|~I))+E[15]+4264355552&4294967295,T=_+(w<<10&4294967295|w>>>22),w=I+(_^(T|~y))+E[6]+2734768916&4294967295,I=T+(w<<15&4294967295|w>>>17),w=y+(T^(I|~_))+E[13]+1309151649&4294967295,y=I+(w<<21&4294967295|w>>>11),w=_+(I^(y|~T))+E[4]+4149444226&4294967295,_=y+(w<<6&4294967295|w>>>26),w=T+(y^(_|~I))+E[11]+3174756917&4294967295,T=_+(w<<10&4294967295|w>>>22),w=I+(_^(T|~y))+E[2]+718787259&4294967295,I=T+(w<<15&4294967295|w>>>17),w=y+(T^(I|~_))+E[9]+3951481745&4294967295,v.g[0]=v.g[0]+_&4294967295,v.g[1]=v.g[1]+(I+(w<<21&4294967295|w>>>11))&4294967295,v.g[2]=v.g[2]+I&4294967295,v.g[3]=v.g[3]+T&4294967295}r.prototype.u=function(v,_){_===void 0&&(_=v.length);for(var y=_-this.blockSize,E=this.B,I=this.h,T=0;T<_;){if(I==0)for(;T<=y;)i(this,v,T),T+=this.blockSize;if(typeof v=="string"){for(;T<_;)if(E[I++]=v.charCodeAt(T++),I==this.blockSize){i(this,E),I=0;break}}else for(;T<_;)if(E[I++]=v[T++],I==this.blockSize){i(this,E),I=0;break}}this.h=I,this.o+=_},r.prototype.v=function(){var v=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);v[0]=128;for(var _=1;_<v.length-8;++_)v[_]=0;var y=8*this.o;for(_=v.length-8;_<v.length;++_)v[_]=y&255,y/=256;for(this.u(v),v=Array(16),_=y=0;4>_;++_)for(var E=0;32>E;E+=8)v[y++]=this.g[_]>>>E&255;return v};function s(v,_){var y=c;return Object.prototype.hasOwnProperty.call(y,v)?y[v]:y[v]=_(v)}function a(v,_){this.h=_;for(var y=[],E=!0,I=v.length-1;0<=I;I--){var T=v[I]|0;E&&T==_||(y[I]=T,E=!1)}this.g=y}var c={};function l(v){return-128<=v&&128>v?s(v,function(_){return new a([_|0],0>_?-1:0)}):new a([v|0],0>v?-1:0)}function h(v){if(isNaN(v)||!isFinite(v))return m;if(0>v)return b(h(-v));for(var _=[],y=1,E=0;v>=y;E++)_[E]=v/y|0,y*=4294967296;return new a(_,0)}function f(v,_){if(v.length==0)throw Error("number format error: empty string");if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(v.charAt(0)=="-")return b(f(v.substring(1),_));if(0<=v.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=h(Math.pow(_,8)),E=m,I=0;I<v.length;I+=8){var T=Math.min(8,v.length-I),w=parseInt(v.substring(I,I+T),_);8>T?(T=h(Math.pow(_,T)),E=E.j(T).add(h(w))):(E=E.j(y),E=E.add(h(w)))}return E}var m=l(0),g=l(1),P=l(16777216);n=a.prototype,n.m=function(){if(D(this))return-b(this).m();for(var v=0,_=1,y=0;y<this.g.length;y++){var E=this.i(y);v+=(0<=E?E:4294967296+E)*_,_*=4294967296}return v},n.toString=function(v){if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(k(this))return"0";if(D(this))return"-"+b(this).toString(v);for(var _=h(Math.pow(v,6)),y=this,E="";;){var I=W(y,_).g;y=B(y,I.j(_));var T=((0<y.g.length?y.g[0]:y.h)>>>0).toString(v);if(y=I,k(y))return T+E;for(;6>T.length;)T="0"+T;E=T+E}},n.i=function(v){return 0>v?0:v<this.g.length?this.g[v]:this.h};function k(v){if(v.h!=0)return!1;for(var _=0;_<v.g.length;_++)if(v.g[_]!=0)return!1;return!0}function D(v){return v.h==-1}n.l=function(v){return v=B(this,v),D(v)?-1:k(v)?0:1};function b(v){for(var _=v.g.length,y=[],E=0;E<_;E++)y[E]=~v.g[E];return new a(y,~v.h).add(g)}n.abs=function(){return D(this)?b(this):this},n.add=function(v){for(var _=Math.max(this.g.length,v.g.length),y=[],E=0,I=0;I<=_;I++){var T=E+(this.i(I)&65535)+(v.i(I)&65535),w=(T>>>16)+(this.i(I)>>>16)+(v.i(I)>>>16);E=w>>>16,T&=65535,w&=65535,y[I]=w<<16|T}return new a(y,y[y.length-1]&-2147483648?-1:0)};function B(v,_){return v.add(b(_))}n.j=function(v){if(k(this)||k(v))return m;if(D(this))return D(v)?b(this).j(b(v)):b(b(this).j(v));if(D(v))return b(this.j(b(v)));if(0>this.l(P)&&0>v.l(P))return h(this.m()*v.m());for(var _=this.g.length+v.g.length,y=[],E=0;E<2*_;E++)y[E]=0;for(E=0;E<this.g.length;E++)for(var I=0;I<v.g.length;I++){var T=this.i(E)>>>16,w=this.i(E)&65535,de=v.i(I)>>>16,be=v.i(I)&65535;y[2*E+2*I]+=w*be,q(y,2*E+2*I),y[2*E+2*I+1]+=T*be,q(y,2*E+2*I+1),y[2*E+2*I+1]+=w*de,q(y,2*E+2*I+1),y[2*E+2*I+2]+=T*de,q(y,2*E+2*I+2)}for(E=0;E<_;E++)y[E]=y[2*E+1]<<16|y[2*E];for(E=_;E<2*_;E++)y[E]=0;return new a(y,0)};function q(v,_){for(;(v[_]&65535)!=v[_];)v[_+1]+=v[_]>>>16,v[_]&=65535,_++}function K(v,_){this.g=v,this.h=_}function W(v,_){if(k(_))throw Error("division by zero");if(k(v))return new K(m,m);if(D(v))return _=W(b(v),_),new K(b(_.g),b(_.h));if(D(_))return _=W(v,b(_)),new K(b(_.g),_.h);if(30<v.g.length){if(D(v)||D(_))throw Error("slowDivide_ only works with positive integers.");for(var y=g,E=_;0>=E.l(v);)y=le(y),E=le(E);var I=z(y,1),T=z(E,1);for(E=z(E,2),y=z(y,2);!k(E);){var w=T.add(E);0>=w.l(v)&&(I=I.add(y),T=w),E=z(E,1),y=z(y,1)}return _=B(v,I.j(_)),new K(I,_)}for(I=m;0<=v.l(_);){for(y=Math.max(1,Math.floor(v.m()/_.m())),E=Math.ceil(Math.log(y)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),T=h(y),w=T.j(_);D(w)||0<w.l(v);)y-=E,T=h(y),w=T.j(_);k(T)&&(T=g),I=I.add(T),v=B(v,w)}return new K(I,v)}n.A=function(v){return W(this,v).h},n.and=function(v){for(var _=Math.max(this.g.length,v.g.length),y=[],E=0;E<_;E++)y[E]=this.i(E)&v.i(E);return new a(y,this.h&v.h)},n.or=function(v){for(var _=Math.max(this.g.length,v.g.length),y=[],E=0;E<_;E++)y[E]=this.i(E)|v.i(E);return new a(y,this.h|v.h)},n.xor=function(v){for(var _=Math.max(this.g.length,v.g.length),y=[],E=0;E<_;E++)y[E]=this.i(E)^v.i(E);return new a(y,this.h^v.h)};function le(v){for(var _=v.g.length+1,y=[],E=0;E<_;E++)y[E]=v.i(E)<<1|v.i(E-1)>>>31;return new a(y,v.h)}function z(v,_){var y=_>>5;_%=32;for(var E=v.g.length-y,I=[],T=0;T<E;T++)I[T]=0<_?v.i(T+y)>>>_|v.i(T+y+1)<<32-_:v.i(T+y);return new a(I,v.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Rp=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=f,Fn=a}).apply(typeof nd<"u"?nd:typeof self<"u"?self:typeof window<"u"?window:{});var To=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Sp,ns,Pp,qo,il,Cp,kp,Dp;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,d){return o==Array.prototype||o==Object.prototype||(o[u]=d.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof To=="object"&&To];for(var u=0;u<o.length;++u){var d=o[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var d=r;o=o.split(".");for(var p=0;p<o.length-1;p++){var S=o[p];if(!(S in d))break e;d=d[S]}o=o[o.length-1],p=d[o],u=u(p),u!=p&&u!=null&&e(d,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var d=0,p=!1,S={next:function(){if(!p&&d<o.length){var x=d++;return{value:u(x,o[x]),done:!1}}return p=!0,{done:!0,value:void 0}}};return S[Symbol.iterator]=function(){return S},S}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,d){return d})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},c=this||self;function l(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function f(o,u,d){return o.call.apply(o.bind,arguments)}function m(o,u,d){if(!o)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var S=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(S,p),o.apply(u,S)}}return function(){return o.apply(u,arguments)}}function g(o,u,d){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:m,g.apply(null,arguments)}function P(o,u){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function k(o,u){function d(){}d.prototype=u.prototype,o.aa=u.prototype,o.prototype=new d,o.prototype.constructor=o,o.Qb=function(p,S,x){for(var j=Array(arguments.length-2),_e=2;_e<arguments.length;_e++)j[_e-2]=arguments[_e];return u.prototype[S].apply(p,j)}}function D(o){const u=o.length;if(0<u){const d=Array(u);for(let p=0;p<u;p++)d[p]=o[p];return d}return[]}function b(o,u){for(let d=1;d<arguments.length;d++){const p=arguments[d];if(l(p)){const S=o.length||0,x=p.length||0;o.length=S+x;for(let j=0;j<x;j++)o[S+j]=p[j]}else o.push(p)}}class B{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function q(o){return/^[\s\xa0]*$/.test(o)}function K(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function W(o){return W[" "](o),o}W[" "]=function(){};var le=K().indexOf("Gecko")!=-1&&!(K().toLowerCase().indexOf("webkit")!=-1&&K().indexOf("Edge")==-1)&&!(K().indexOf("Trident")!=-1||K().indexOf("MSIE")!=-1)&&K().indexOf("Edge")==-1;function z(o,u,d){for(const p in o)u.call(d,o[p],p,o)}function v(o,u){for(const d in o)u.call(void 0,o[d],d,o)}function _(o){const u={};for(const d in o)u[d]=o[d];return u}const y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(o,u){let d,p;for(let S=1;S<arguments.length;S++){p=arguments[S];for(d in p)o[d]=p[d];for(let x=0;x<y.length;x++)d=y[x],Object.prototype.hasOwnProperty.call(p,d)&&(o[d]=p[d])}}function I(o){var u=1;o=o.split(":");const d=[];for(;0<u&&o.length;)d.push(o.shift()),u--;return o.length&&d.push(o.join(":")),d}function T(o){c.setTimeout(()=>{throw o},0)}function w(){var o=Ae;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class de{constructor(){this.h=this.g=null}add(u,d){const p=be.get();p.set(u,d),this.h?this.h.next=p:this.g=p,this.h=p}}var be=new B(()=>new Vt,o=>o.reset());class Vt{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let ye,tt=!1,Ae=new de,wt=()=>{const o=c.Promise.resolve(void 0);ye=()=>{o.then(Ot)}};var Ot=()=>{for(var o;o=w();){try{o.h.call(o.g)}catch(d){T(d)}var u=be;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}tt=!1};function Ue(){this.s=this.s,this.C=this.C}Ue.prototype.s=!1,Ue.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ue.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function me(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}me.prototype.h=function(){this.defaultPrevented=!0};var tr=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const d=()=>{};c.addEventListener("test",d,u),c.removeEventListener("test",d,u)}catch{}return o})();function St(o,u){if(me.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var d=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(le){e:{try{W(u.nodeName);var S=!0;break e}catch{}S=!1}S||(u=null)}}else d=="mouseover"?u=o.fromElement:d=="mouseout"&&(u=o.toElement);this.relatedTarget=u,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:nr[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&St.aa.h.call(this)}}k(St,me);var nr={2:"touch",3:"pen",4:"mouse"};St.prototype.h=function(){St.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Pt="closure_listenable_"+(1e6*Math.random()|0),sc=0;function zs(o,u,d,p,S){this.listener=o,this.proxy=null,this.src=u,this.type=d,this.capture=!!p,this.ha=S,this.key=++sc,this.da=this.fa=!1}function Fr(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Ur(o){this.src=o,this.g={},this.h=0}Ur.prototype.add=function(o,u,d,p,S){var x=o.toString();o=this.g[x],o||(o=this.g[x]=[],this.h++);var j=Ci(o,u,p,S);return-1<j?(u=o[j],d||(u.fa=!1)):(u=new zs(u,this.src,x,!!p,S),u.fa=d,o.push(u)),u};function Pi(o,u){var d=u.type;if(d in o.g){var p=o.g[d],S=Array.prototype.indexOf.call(p,u,void 0),x;(x=0<=S)&&Array.prototype.splice.call(p,S,1),x&&(Fr(u),o.g[d].length==0&&(delete o.g[d],o.h--))}}function Ci(o,u,d,p){for(var S=0;S<o.length;++S){var x=o[S];if(!x.da&&x.listener==u&&x.capture==!!d&&x.ha==p)return S}return-1}var ki="closure_lm_"+(1e6*Math.random()|0),Br={};function Hs(o,u,d,p,S){if(Array.isArray(u)){for(var x=0;x<u.length;x++)Hs(o,u[x],d,p,S);return null}return d=Qs(d),o&&o[Pt]?o.K(u,d,h(p)?!!p.capture:!1,S):oc(o,u,d,!1,p,S)}function oc(o,u,d,p,S,x){if(!u)throw Error("Invalid event type");var j=h(S)?!!S.capture:!!S,_e=qr(o);if(_e||(o[ki]=_e=new Ur(o)),d=_e.add(u,d,p,j,x),d.proxy)return d;if(p=Ks(),d.proxy=p,p.src=o,p.listener=d,o.addEventListener)tr||(S=j),S===void 0&&(S=!1),o.addEventListener(u.toString(),p,S);else if(o.attachEvent)o.attachEvent(Ws(u.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Ks(){function o(d){return u.call(o.src,o.listener,d)}const u=ac;return o}function Gs(o,u,d,p,S){if(Array.isArray(u))for(var x=0;x<u.length;x++)Gs(o,u[x],d,p,S);else p=h(p)?!!p.capture:!!p,d=Qs(d),o&&o[Pt]?(o=o.i,u=String(u).toString(),u in o.g&&(x=o.g[u],d=Ci(x,d,p,S),-1<d&&(Fr(x[d]),Array.prototype.splice.call(x,d,1),x.length==0&&(delete o.g[u],o.h--)))):o&&(o=qr(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Ci(u,d,p,S)),(d=-1<o?u[o]:null)&&Di(d))}function Di(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Pt])Pi(u.i,o);else{var d=o.type,p=o.proxy;u.removeEventListener?u.removeEventListener(d,p,o.capture):u.detachEvent?u.detachEvent(Ws(d),p):u.addListener&&u.removeListener&&u.removeListener(p),(d=qr(u))?(Pi(d,o),d.h==0&&(d.src=null,u[ki]=null)):Fr(o)}}}function Ws(o){return o in Br?Br[o]:Br[o]="on"+o}function ac(o,u){if(o.da)o=!0;else{u=new St(u,this);var d=o.listener,p=o.ha||o.src;o.fa&&Di(o),o=d.call(p,u)}return o}function qr(o){return o=o[ki],o instanceof Ur?o:null}var Ni="__closure_events_fn_"+(1e9*Math.random()>>>0);function Qs(o){return typeof o=="function"?o:(o[Ni]||(o[Ni]=function(u){return o.handleEvent(u)}),o[Ni])}function Be(){Ue.call(this),this.i=new Ur(this),this.M=this,this.F=null}k(Be,Ue),Be.prototype[Pt]=!0,Be.prototype.removeEventListener=function(o,u,d,p){Gs(this,o,u,d,p)};function qe(o,u){var d,p=o.F;if(p)for(d=[];p;p=p.F)d.push(p);if(o=o.M,p=u.type||u,typeof u=="string")u=new me(u,o);else if(u instanceof me)u.target=u.target||o;else{var S=u;u=new me(p,o),E(u,S)}if(S=!0,d)for(var x=d.length-1;0<=x;x--){var j=u.g=d[x];S=jr(j,p,!0,u)&&S}if(j=u.g=o,S=jr(j,p,!0,u)&&S,S=jr(j,p,!1,u)&&S,d)for(x=0;x<d.length;x++)j=u.g=d[x],S=jr(j,p,!1,u)&&S}Be.prototype.N=function(){if(Be.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var d=o.g[u],p=0;p<d.length;p++)Fr(d[p]);delete o.g[u],o.h--}}this.F=null},Be.prototype.K=function(o,u,d,p){return this.i.add(String(o),u,!1,d,p)},Be.prototype.L=function(o,u,d,p){return this.i.add(String(o),u,!0,d,p)};function jr(o,u,d,p){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var S=!0,x=0;x<u.length;++x){var j=u[x];if(j&&!j.da&&j.capture==d){var _e=j.listener,Qe=j.ha||j.src;j.fa&&Pi(o.i,j),S=_e.call(Qe,p)!==!1&&S}}return S&&!p.defaultPrevented}function Ys(o,u,d){if(typeof o=="function")d&&(o=g(o,d));else if(o&&typeof o.handleEvent=="function")o=g(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function Xs(o){o.g=Ys(()=>{o.g=null,o.i&&(o.i=!1,Xs(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class cc extends Ue{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Xs(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function rr(o){Ue.call(this),this.h=o,this.g={}}k(rr,Ue);var Js=[];function Zs(o){z(o.g,function(u,d){this.g.hasOwnProperty(d)&&Di(u)},o),o.g={}}rr.prototype.N=function(){rr.aa.N.call(this),Zs(this)},rr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Vi=c.JSON.stringify,lc=c.JSON.parse,$s=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function Oi(){}Oi.prototype.h=null;function eo(o){return o.h||(o.h=o.i())}function to(){}var ir={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function xi(){me.call(this,"d")}k(xi,me);function Mi(){me.call(this,"c")}k(Mi,me);var on={},no=null;function zr(){return no=no||new Be}on.La="serverreachability";function ro(o){me.call(this,on.La,o)}k(ro,me);function sr(o){const u=zr();qe(u,new ro(u))}on.STAT_EVENT="statevent";function N(o,u){me.call(this,on.STAT_EVENT,o),this.stat=u}k(N,me);function Pe(o){const u=zr();qe(u,new N(u,o))}on.Ma="timingevent";function ht(o,u){me.call(this,on.Ma,o),this.size=u}k(ht,me);function Kt(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function U(){this.g=!0}U.prototype.xa=function(){this.g=!1};function or(o,u,d,p,S,x){o.info(function(){if(o.g)if(x)for(var j="",_e=x.split("&"),Qe=0;Qe<_e.length;Qe++){var fe=_e[Qe].split("=");if(1<fe.length){var nt=fe[0];fe=fe[1];var rt=nt.split("_");j=2<=rt.length&&rt[1]=="type"?j+(nt+"="+fe+"&"):j+(nt+"=redacted&")}}else j=null;else j=x;return"XMLHTTP REQ ("+p+") [attempt "+S+"]: "+u+`
`+d+`
`+j})}function Ne(o,u,d,p,S,x,j){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+S+"]: "+u+`
`+d+`
`+x+" "+j})}function We(o,u,d,p){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+dt(o,d)+(p?" "+p:"")})}function uc(o,u){o.info(function(){return"TIMEOUT: "+u})}U.prototype.info=function(){};function dt(o,u){if(!o.g)return u;if(!u)return null;try{var d=JSON.parse(u);if(d){for(o=0;o<d.length;o++)if(Array.isArray(d[o])){var p=d[o];if(!(2>p.length)){var S=p[1];if(Array.isArray(S)&&!(1>S.length)){var x=S[0];if(x!="noop"&&x!="stop"&&x!="close")for(var j=1;j<S.length;j++)S[j]=""}}}}return Vi(d)}catch{return u}}var ar={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Li={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Q;function Hr(){}k(Hr,Oi),Hr.prototype.g=function(){return new XMLHttpRequest},Hr.prototype.i=function(){return{}},Q=new Hr;function xt(o,u,d,p){this.j=o,this.i=u,this.l=d,this.R=p||1,this.U=new rr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new io}function io(){this.i=null,this.g="",this.h=!1}var Fi={},Ui={};function Bi(o,u,d){o.L=1,o.v=ho(an(u)),o.m=d,o.P=!0,so(o,null)}function so(o,u){o.F=Date.now(),Kr(o),o.A=an(o.v);var d=o.A,p=o.R;Array.isArray(p)||(p=[String(p)]),Zu(d.i,"t",p),o.C=0,d=o.j.J,o.h=new io,o.g=gh(o.j,d?u:null,!o.m),0<o.O&&(o.M=new cc(g(o.Y,o,o.g),o.O)),u=o.U,d=o.g,p=o.ca;var S="readystatechange";Array.isArray(S)||(S&&(Js[0]=S.toString()),S=Js);for(var x=0;x<S.length;x++){var j=Hs(d,S[x],p||u.handleEvent,!1,u.h||u);if(!j)break;u.g[j.key]=j}u=o.H?_(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),sr(),or(o.i,o.u,o.A,o.l,o.R,o.m)}xt.prototype.ca=function(o){o=o.target;const u=this.M;u&&cn(o)==3?u.j():this.Y(o)},xt.prototype.Y=function(o){try{if(o==this.g)e:{const rt=cn(this.g);var u=this.g.Ba();const Qr=this.g.Z();if(!(3>rt)&&(rt!=3||this.g&&(this.h.h||this.g.oa()||sh(this.g)))){this.J||rt!=4||u==7||(u==8||0>=Qr?sr(3):sr(2)),ji(this);var d=this.g.Z();this.X=d;t:if(qi(this)){var p=sh(this.g);o="";var S=p.length,x=cn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Mt(this),En(this);var j="";break t}this.h.i=new c.TextDecoder}for(u=0;u<S;u++)this.h.h=!0,o+=this.h.i.decode(p[u],{stream:!(x&&u==S-1)});p.length=0,this.h.g+=o,this.C=0,j=this.h.g}else j=this.g.oa();if(this.o=d==200,Ne(this.i,this.u,this.A,this.l,this.R,rt,d),this.o){if(this.T&&!this.K){t:{if(this.g){var _e,Qe=this.g;if((_e=Qe.g?Qe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!q(_e)){var fe=_e;break t}}fe=null}if(d=fe)We(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,zi(this,d);else{this.o=!1,this.s=3,Pe(12),Mt(this),En(this);break e}}if(this.P){d=!0;let Lt;for(;!this.J&&this.C<j.length;)if(Lt=oo(this,j),Lt==Ui){rt==4&&(this.s=4,Pe(14),d=!1),We(this.i,this.l,null,"[Incomplete Response]");break}else if(Lt==Fi){this.s=4,Pe(15),We(this.i,this.l,j,"[Invalid Chunk]"),d=!1;break}else We(this.i,this.l,Lt,null),zi(this,Lt);if(qi(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),rt!=4||j.length!=0||this.h.h||(this.s=1,Pe(16),d=!1),this.o=this.o&&d,!d)We(this.i,this.l,j,"[Invalid Chunked Response]"),Mt(this),En(this);else if(0<j.length&&!this.W){this.W=!0;var nt=this.j;nt.g==this&&nt.ba&&!nt.M&&(nt.j.info("Great, no buffering proxy detected. Bytes received: "+j.length),mc(nt),nt.M=!0,Pe(11))}}else We(this.i,this.l,j,null),zi(this,j);rt==4&&Mt(this),this.o&&!this.J&&(rt==4?dh(this.j,this):(this.o=!1,Kr(this)))}else $g(this.g),d==400&&0<j.indexOf("Unknown SID")?(this.s=3,Pe(12)):(this.s=0,Pe(13)),Mt(this),En(this)}}}catch{}finally{}};function qi(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function oo(o,u){var d=o.C,p=u.indexOf(`
`,d);return p==-1?Ui:(d=Number(u.substring(d,p)),isNaN(d)?Fi:(p+=1,p+d>u.length?Ui:(u=u.slice(p,p+d),o.C=p+d,u)))}xt.prototype.cancel=function(){this.J=!0,Mt(this)};function Kr(o){o.S=Date.now()+o.I,ao(o,o.I)}function ao(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Kt(g(o.ba,o),u)}function ji(o){o.B&&(c.clearTimeout(o.B),o.B=null)}xt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(uc(this.i,this.A),this.L!=2&&(sr(),Pe(17)),Mt(this),this.s=2,En(this)):ao(this,this.S-o)};function En(o){o.j.G==0||o.J||dh(o.j,o)}function Mt(o){ji(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,Zs(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function zi(o,u){try{var d=o.j;if(d.G!=0&&(d.g==o||R(d.h,o))){if(!o.K&&R(d.h,o)&&d.G==3){try{var p=d.Da.g.parse(u)}catch{p=null}if(Array.isArray(p)&&p.length==3){var S=p;if(S[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<o.F)yo(d),go(d);else break e;pc(d),Pe(18)}}else d.za=S[1],0<d.za-d.T&&37500>S[2]&&d.F&&d.v==0&&!d.C&&(d.C=Kt(g(d.Za,d),6e3));if(1>=je(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else ur(d,11)}else if((o.K||d.g==o)&&yo(d),!q(u))for(S=d.Da.g.parse(u),u=0;u<S.length;u++){let fe=S[u];if(d.T=fe[0],fe=fe[1],d.G==2)if(fe[0]=="c"){d.K=fe[1],d.ia=fe[2];const nt=fe[3];nt!=null&&(d.la=nt,d.j.info("VER="+d.la));const rt=fe[4];rt!=null&&(d.Aa=rt,d.j.info("SVER="+d.Aa));const Qr=fe[5];Qr!=null&&typeof Qr=="number"&&0<Qr&&(p=1.5*Qr,d.L=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;const Lt=o.g;if(Lt){const wo=Lt.g?Lt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(wo){var x=p.h;x.g||wo.indexOf("spdy")==-1&&wo.indexOf("quic")==-1&&wo.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(V(x,x.h),x.h=null))}if(p.D){const gc=Lt.g?Lt.g.getResponseHeader("X-HTTP-Session-Id"):null;gc&&(p.ya=gc,ve(p.I,p.D,gc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-o.F,d.j.info("Handshake RTT: "+d.R+"ms")),p=d;var j=o;if(p.qa=mh(p,p.J?p.ia:null,p.W),j.K){O(p.h,j);var _e=j,Qe=p.L;Qe&&(_e.I=Qe),_e.B&&(ji(_e),Kr(_e)),p.g=j}else uh(p);0<d.i.length&&_o(d)}else fe[0]!="stop"&&fe[0]!="close"||ur(d,7);else d.G==3&&(fe[0]=="stop"||fe[0]=="close"?fe[0]=="stop"?ur(d,7):fc(d):fe[0]!="noop"&&d.l&&d.l.ta(fe),d.v=0)}}sr(4)}catch{}}var hc=class{constructor(o,u){this.g=o,this.map=u}};function Hi(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function co(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function je(o){return o.h?1:o.g?o.g.size:0}function R(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function V(o,u){o.g?o.g.add(u):o.h=u}function O(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Hi.prototype.cancel=function(){if(this.i=Y(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Y(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const d of o.g.values())u=u.concat(d.D);return u}return D(o.i)}function J(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var u=[],d=o.length,p=0;p<d;p++)u.push(o[p]);return u}u=[],d=0;for(p in o)u[d++]=o[p];return u}function pe(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var u=[];o=o.length;for(var d=0;d<o;d++)u.push(d);return u}u=[],d=0;for(const p in o)u[d++]=p;return u}}}function Gt(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var d=pe(o),p=J(o),S=p.length,x=0;x<S;x++)u.call(void 0,p[x],d&&d[x],o)}var cr=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Bg(o,u){if(o){o=o.split("&");for(var d=0;d<o.length;d++){var p=o[d].indexOf("="),S=null;if(0<=p){var x=o[d].substring(0,p);S=o[d].substring(p+1)}else x=o[d];u(x,S?decodeURIComponent(S.replace(/\+/g," ")):"")}}}function lr(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof lr){this.h=o.h,lo(this,o.j),this.o=o.o,this.g=o.g,uo(this,o.s),this.l=o.l;var u=o.i,d=new Wi;d.i=u.i,u.g&&(d.g=new Map(u.g),d.h=u.h),Qu(this,d),this.m=o.m}else o&&(u=String(o).match(cr))?(this.h=!1,lo(this,u[1]||"",!0),this.o=Ki(u[2]||""),this.g=Ki(u[3]||"",!0),uo(this,u[4]),this.l=Ki(u[5]||"",!0),Qu(this,u[6]||"",!0),this.m=Ki(u[7]||"")):(this.h=!1,this.i=new Wi(null,this.h))}lr.prototype.toString=function(){var o=[],u=this.j;u&&o.push(Gi(u,Yu,!0),":");var d=this.g;return(d||u=="file")&&(o.push("//"),(u=this.o)&&o.push(Gi(u,Yu,!0),"@"),o.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&o.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(Gi(d,d.charAt(0)=="/"?zg:jg,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",Gi(d,Kg)),o.join("")};function an(o){return new lr(o)}function lo(o,u,d){o.j=d?Ki(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function uo(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Qu(o,u,d){u instanceof Wi?(o.i=u,Gg(o.i,o.h)):(d||(u=Gi(u,Hg)),o.i=new Wi(u,o.h))}function ve(o,u,d){o.i.set(u,d)}function ho(o){return ve(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Ki(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Gi(o,u,d){return typeof o=="string"?(o=encodeURI(o).replace(u,qg),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function qg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Yu=/[#\/\?@]/g,jg=/[#\?:]/g,zg=/[#\?]/g,Hg=/[#\?@]/g,Kg=/#/g;function Wi(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function An(o){o.g||(o.g=new Map,o.h=0,o.i&&Bg(o.i,function(u,d){o.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=Wi.prototype,n.add=function(o,u){An(this),this.i=null,o=Gr(this,o);var d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(u),this.h+=1,this};function Xu(o,u){An(o),u=Gr(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Ju(o,u){return An(o),u=Gr(o,u),o.g.has(u)}n.forEach=function(o,u){An(this),this.g.forEach(function(d,p){d.forEach(function(S){o.call(u,S,p,this)},this)},this)},n.na=function(){An(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),d=[];for(let p=0;p<u.length;p++){const S=o[p];for(let x=0;x<S.length;x++)d.push(u[p])}return d},n.V=function(o){An(this);let u=[];if(typeof o=="string")Ju(this,o)&&(u=u.concat(this.g.get(Gr(this,o))));else{o=Array.from(this.g.values());for(let d=0;d<o.length;d++)u=u.concat(o[d])}return u},n.set=function(o,u){return An(this),this.i=null,o=Gr(this,o),Ju(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Zu(o,u,d){Xu(o,u),0<d.length&&(o.i=null,o.g.set(Gr(o,u),D(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var d=0;d<u.length;d++){var p=u[d];const x=encodeURIComponent(String(p)),j=this.V(p);for(p=0;p<j.length;p++){var S=x;j[p]!==""&&(S+="="+encodeURIComponent(String(j[p]))),o.push(S)}}return this.i=o.join("&")};function Gr(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Gg(o,u){u&&!o.j&&(An(o),o.i=null,o.g.forEach(function(d,p){var S=p.toLowerCase();p!=S&&(Xu(this,p),Zu(this,S,d))},o)),o.j=u}function Wg(o,u){const d=new U;if(c.Image){const p=new Image;p.onload=P(In,d,"TestLoadImage: loaded",!0,u,p),p.onerror=P(In,d,"TestLoadImage: error",!1,u,p),p.onabort=P(In,d,"TestLoadImage: abort",!1,u,p),p.ontimeout=P(In,d,"TestLoadImage: timeout",!1,u,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else u(!1)}function Qg(o,u){const d=new U,p=new AbortController,S=setTimeout(()=>{p.abort(),In(d,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:p.signal}).then(x=>{clearTimeout(S),x.ok?In(d,"TestPingServer: ok",!0,u):In(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(S),In(d,"TestPingServer: error",!1,u)})}function In(o,u,d,p,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),p(d)}catch{}}function Yg(){this.g=new $s}function Xg(o,u,d){const p=d||"";try{Gt(o,function(S,x){let j=S;h(S)&&(j=Vi(S)),u.push(p+x+"="+encodeURIComponent(j))})}catch(S){throw u.push(p+"type="+encodeURIComponent("_badmap")),S}}function fo(o){this.l=o.Ub||null,this.j=o.eb||!1}k(fo,Oi),fo.prototype.g=function(){return new po(this.l,this.j)},fo.prototype.i=(function(o){return function(){return o}})({});function po(o,u){Be.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}k(po,Be),n=po.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,Yi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Qi(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Yi(this)),this.g&&(this.readyState=3,Yi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;$u(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function $u(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Qi(this):Yi(this),this.readyState==3&&$u(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Qi(this))},n.Qa=function(o){this.g&&(this.response=o,Qi(this))},n.ga=function(){this.g&&Qi(this)};function Qi(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Yi(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=u.next();return o.join(`\r
`)};function Yi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(po.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function eh(o){let u="";return z(o,function(d,p){u+=p,u+=":",u+=d,u+=`\r
`}),u}function dc(o,u,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=eh(d),typeof o=="string"?d!=null&&encodeURIComponent(String(d)):ve(o,u,d))}function Ce(o){Be.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}k(Ce,Be);var Jg=/^https?$/i,Zg=["POST","PUT"];n=Ce.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Q.g(),this.v=this.o?eo(this.o):eo(Q),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(x){th(this,x);return}if(o=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var S in p)d.set(S,p[S]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(const x of p.keys())d.set(x,p.get(x));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(x=>x.toLowerCase()=="content-type"),S=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Zg,u,void 0))||p||S||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[x,j]of d)this.g.setRequestHeader(x,j);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{ih(this),this.u=!0,this.g.send(o),this.u=!1}catch(x){th(this,x)}};function th(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,nh(o),mo(o)}function nh(o){o.A||(o.A=!0,qe(o,"complete"),qe(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,qe(this,"complete"),qe(this,"abort"),mo(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),mo(this,!0)),Ce.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?rh(this):this.bb())},n.bb=function(){rh(this)};function rh(o){if(o.h&&typeof a<"u"&&(!o.v[1]||cn(o)!=4||o.Z()!=2)){if(o.u&&cn(o)==4)Ys(o.Ea,0,o);else if(qe(o,"readystatechange"),cn(o)==4){o.h=!1;try{const j=o.Z();e:switch(j){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var p;if(p=j===0){var S=String(o.D).match(cr)[1]||null;!S&&c.self&&c.self.location&&(S=c.self.location.protocol.slice(0,-1)),p=!Jg.test(S?S.toLowerCase():"")}d=p}if(d)qe(o,"complete"),qe(o,"success");else{o.m=6;try{var x=2<cn(o)?o.g.statusText:""}catch{x=""}o.l=x+" ["+o.Z()+"]",nh(o)}}finally{mo(o)}}}}function mo(o,u){if(o.g){ih(o);const d=o.g,p=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||qe(o,"ready");try{d.onreadystatechange=p}catch{}}}function ih(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function cn(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<cn(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),lc(u)}};function sh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function $g(o){const u={};o=(o.g&&2<=cn(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(q(o[p]))continue;var d=I(o[p]);const S=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const x=u[S]||[];u[S]=x,x.push(d)}v(u,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Xi(o,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||u}function oh(o){this.Aa=0,this.i=[],this.j=new U,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Xi("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Xi("baseRetryDelayMs",5e3,o),this.cb=Xi("retryDelaySeedMs",1e4,o),this.Wa=Xi("forwardChannelMaxRetries",2,o),this.wa=Xi("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Hi(o&&o.concurrentRequestLimit),this.Da=new Yg,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=oh.prototype,n.la=8,n.G=1,n.connect=function(o,u,d,p){Pe(0),this.W=o,this.H=u||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.I=mh(this,null,this.W),_o(this)};function fc(o){if(ah(o),o.G==3){var u=o.U++,d=an(o.I);if(ve(d,"SID",o.K),ve(d,"RID",u),ve(d,"TYPE","terminate"),Ji(o,d),u=new xt(o,o.j,u),u.L=2,u.v=ho(an(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=u.v,d=!0),d||(u.g=gh(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Kr(u)}ph(o)}function go(o){o.g&&(mc(o),o.g.cancel(),o.g=null)}function ah(o){go(o),o.u&&(c.clearTimeout(o.u),o.u=null),yo(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function _o(o){if(!co(o.h)&&!o.s){o.s=!0;var u=o.Ga;ye||wt(),tt||(ye(),tt=!0),Ae.add(u,o),o.B=0}}function e_(o,u){return je(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Kt(g(o.Ga,o,u),fh(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const S=new xt(this,this.j,o);let x=this.o;if(this.S&&(x?(x=_(x),E(x,this.S)):x=this.S),this.m!==null||this.O||(S.H=x,x=null),this.P)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(u+=p,4096<u){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=lh(this,S,u),d=an(this.I),ve(d,"RID",o),ve(d,"CVER",22),this.D&&ve(d,"X-HTTP-Session-Id",this.D),Ji(this,d),x&&(this.O?u="headers="+encodeURIComponent(String(eh(x)))+"&"+u:this.m&&dc(d,this.m,x)),V(this.h,S),this.Ua&&ve(d,"TYPE","init"),this.P?(ve(d,"$req",u),ve(d,"SID","null"),S.T=!0,Bi(S,d,null)):Bi(S,d,u),this.G=2}}else this.G==3&&(o?ch(this,o):this.i.length==0||co(this.h)||ch(this))};function ch(o,u){var d;u?d=u.l:d=o.U++;const p=an(o.I);ve(p,"SID",o.K),ve(p,"RID",d),ve(p,"AID",o.T),Ji(o,p),o.m&&o.o&&dc(p,o.m,o.o),d=new xt(o,o.j,d,o.B+1),o.m===null&&(d.H=o.o),u&&(o.i=u.D.concat(o.i)),u=lh(o,d,1e3),d.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),V(o.h,d),Bi(d,p,u)}function Ji(o,u){o.H&&z(o.H,function(d,p){ve(u,p,d)}),o.l&&Gt({},function(d,p){ve(u,p,d)})}function lh(o,u,d){d=Math.min(o.i.length,d);var p=o.l?g(o.l.Na,o.l,o):null;e:{var S=o.i;let x=-1;for(;;){const j=["count="+d];x==-1?0<d?(x=S[0].g,j.push("ofs="+x)):x=0:j.push("ofs="+x);let _e=!0;for(let Qe=0;Qe<d;Qe++){let fe=S[Qe].g;const nt=S[Qe].map;if(fe-=x,0>fe)x=Math.max(0,S[Qe].g-100),_e=!1;else try{Xg(nt,j,"req"+fe+"_")}catch{p&&p(nt)}}if(_e){p=j.join("&");break e}}}return o=o.i.splice(0,d),u.D=o,p}function uh(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;ye||wt(),tt||(ye(),tt=!0),Ae.add(u,o),o.v=0}}function pc(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Kt(g(o.Fa,o),fh(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,hh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Kt(g(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Pe(10),go(this),hh(this))};function mc(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function hh(o){o.g=new xt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=an(o.qa);ve(u,"RID","rpc"),ve(u,"SID",o.K),ve(u,"AID",o.T),ve(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ve(u,"TO",o.ja),ve(u,"TYPE","xmlhttp"),Ji(o,u),o.m&&o.o&&dc(u,o.m,o.o),o.L&&(o.g.I=o.L);var d=o.g;o=o.ia,d.L=1,d.v=ho(an(u)),d.m=null,d.P=!0,so(d,o)}n.Za=function(){this.C!=null&&(this.C=null,go(this),pc(this),Pe(19))};function yo(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function dh(o,u){var d=null;if(o.g==u){yo(o),mc(o),o.g=null;var p=2}else if(R(o.h,u))d=u.D,O(o.h,u),p=1;else return;if(o.G!=0){if(u.o)if(p==1){d=u.m?u.m.length:0,u=Date.now()-u.F;var S=o.B;p=zr(),qe(p,new ht(p,d)),_o(o)}else uh(o);else if(S=u.s,S==3||S==0&&0<u.X||!(p==1&&e_(o,u)||p==2&&pc(o)))switch(d&&0<d.length&&(u=o.h,u.i=u.i.concat(d)),S){case 1:ur(o,5);break;case 4:ur(o,10);break;case 3:ur(o,6);break;default:ur(o,2)}}}function fh(o,u){let d=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(d*=2),d*u}function ur(o,u){if(o.j.info("Error code "+u),u==2){var d=g(o.fb,o),p=o.Xa;const S=!p;p=new lr(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||lo(p,"https"),ho(p),S?Wg(p.toString(),d):Qg(p.toString(),d)}else Pe(2);o.G=0,o.l&&o.l.sa(u),ph(o),ah(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Pe(2)):(this.j.info("Failed to ping google.com"),Pe(1))};function ph(o){if(o.G=0,o.ka=[],o.l){const u=Y(o.h);(u.length!=0||o.i.length!=0)&&(b(o.ka,u),b(o.ka,o.i),o.h.i.length=0,D(o.i),o.i.length=0),o.l.ra()}}function mh(o,u,d){var p=d instanceof lr?an(d):new lr(d);if(p.g!="")u&&(p.g=u+"."+p.g),uo(p,p.s);else{var S=c.location;p=S.protocol,u=u?u+"."+S.hostname:S.hostname,S=+S.port;var x=new lr(null);p&&lo(x,p),u&&(x.g=u),S&&uo(x,S),d&&(x.l=d),p=x}return d=o.D,u=o.ya,d&&u&&ve(p,d,u),ve(p,"VER",o.la),Ji(o,p),p}function gh(o,u,d){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new Ce(new fo({eb:d})):new Ce(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function _h(){}n=_h.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function vo(){}vo.prototype.g=function(o,u){return new Et(o,u)};function Et(o,u){Be.call(this),this.g=new oh(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!q(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!q(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Wr(this)}k(Et,Be),Et.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Et.prototype.close=function(){fc(this.g)},Et.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.u&&(d={},d.__data__=Vi(o),o=d);u.i.push(new hc(u.Ya++,o)),u.G==3&&_o(u)},Et.prototype.N=function(){this.g.l=null,delete this.j,fc(this.g),delete this.g,Et.aa.N.call(this)};function yh(o){xi.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const d in u){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}k(yh,xi);function vh(){Mi.call(this),this.status=1}k(vh,Mi);function Wr(o){this.g=o}k(Wr,_h),Wr.prototype.ua=function(){qe(this.g,"a")},Wr.prototype.ta=function(o){qe(this.g,new yh(o))},Wr.prototype.sa=function(o){qe(this.g,new vh)},Wr.prototype.ra=function(){qe(this.g,"b")},vo.prototype.createWebChannel=vo.prototype.g,Et.prototype.send=Et.prototype.o,Et.prototype.open=Et.prototype.m,Et.prototype.close=Et.prototype.close,Dp=function(){return new vo},kp=function(){return zr()},Cp=on,il={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ar.NO_ERROR=0,ar.TIMEOUT=8,ar.HTTP_ERROR=6,qo=ar,Li.COMPLETE="complete",Pp=Li,to.EventType=ir,ir.OPEN="a",ir.CLOSE="b",ir.ERROR="c",ir.MESSAGE="d",Be.prototype.listen=Be.prototype.K,ns=to,Ce.prototype.listenOnce=Ce.prototype.L,Ce.prototype.getLastError=Ce.prototype.Ka,Ce.prototype.getLastErrorCode=Ce.prototype.Ba,Ce.prototype.getStatus=Ce.prototype.Z,Ce.prototype.getResponseJson=Ce.prototype.Oa,Ce.prototype.getResponseText=Ce.prototype.oa,Ce.prototype.send=Ce.prototype.ea,Ce.prototype.setWithCredentials=Ce.prototype.Ha,Sp=Ce}).apply(typeof To<"u"?To:typeof self<"u"?self:typeof window<"u"?window:{});const rd="@firebase/firestore",id="4.8.0";/**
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
 */class at{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}at.UNAUTHENTICATED=new at(null),at.GOOGLE_CREDENTIALS=new at("google-credentials-uid"),at.FIRST_PARTY=new at("first-party-uid"),at.MOCK_USER=new at("mock-user");/**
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
 */let Ei="11.10.0";/**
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
 */const br=new Sa("@firebase/firestore");function Yr(){return br.logLevel}function G(n,...e){if(br.logLevel<=ae.DEBUG){const t=e.map(ql);br.debug(`Firestore (${Ei}): ${n}`,...t)}}function mn(n,...e){if(br.logLevel<=ae.ERROR){const t=e.map(ql);br.error(`Firestore (${Ei}): ${n}`,...t)}}function jn(n,...e){if(br.logLevel<=ae.WARN){const t=e.map(ql);br.warn(`Firestore (${Ei}): ${n}`,...t)}}function ql(n){if(typeof n=="string")return n;try{/**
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
 */function Z(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Np(n,r,t)}function Np(n,e,t){let r=`FIRESTORE (${Ei}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw mn(r),new Error(r)}function he(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Np(e,i,r)}function re(n,e){return n}/**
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
 */const M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class H extends Ht{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Zt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class Vp{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class R0{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(at.UNAUTHENTICATED)))}shutdown(){}}class S0{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class P0{constructor(e){this.t=e,this.currentUser=at.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){he(this.o===void 0,42304);let r=this.i;const i=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let s=new Zt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Zt,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const l=s;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Zt)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(he(typeof r.accessToken=="string",31837,{l:r}),new Vp(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return he(e===null||typeof e=="string",2055,{h:e}),new at(e)}}class C0{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=at.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class k0{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new C0(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(at.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class sd{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class D0{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,mt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){he(this.o===void 0,3512);const r=s=>{s.error!=null&&G("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,G("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};const i=s=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new sd(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(he(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new sd(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function N0(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */function Op(){return new TextEncoder}/**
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
 */class jl{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=N0(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function oe(n,e){return n<e?-1:n>e?1:0}function sl(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return oe(r,i);{const s=Op(),a=V0(s.encode(od(n,t)),s.encode(od(e,t)));return a!==0?a:oe(r,i)}}t+=r>65535?2:1}return oe(n.length,e.length)}function od(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function V0(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return oe(n[t],e[t]);return oe(n.length,e.length)}function ui(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */const ad="__name__";class Qt{constructor(e,t,r){t===void 0?t=0:t>e.length&&Z(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&Z(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Qt.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Qt?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=Qt.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return oe(e.length,t.length)}static compareSegments(e,t){const r=Qt.isNumericId(e),i=Qt.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?Qt.extractNumericId(e).compare(Qt.extractNumericId(t)):sl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Fn.fromString(e.substring(4,e.length-2))}}class ge extends Qt{construct(e,t,r){return new ge(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new H(M.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new ge(t)}static emptyPath(){return new ge([])}}const O0=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ze extends Qt{construct(e,t,r){return new Ze(e,t,r)}static isValidIdentifier(e){return O0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ze.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===ad}static keyField(){return new Ze([ad])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new H(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const c=e[i];if(c==="\\"){if(i+1===e.length)throw new H(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new H(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new H(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ze(t)}static emptyPath(){return new Ze([])}}/**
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
 */class X{constructor(e){this.path=e}static fromPath(e){return new X(ge.fromString(e))}static fromName(e){return new X(ge.fromString(e).popFirst(5))}static empty(){return new X(ge.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ge.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ge.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new X(new ge(e.slice()))}}/**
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
 */function xp(n,e,t){if(!t)throw new H(M.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function x0(n,e,t,r){if(e===!0&&r===!0)throw new H(M.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function cd(n){if(!X.isDocumentKey(n))throw new H(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function ld(n){if(X.isDocumentKey(n))throw new H(M.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Mp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Na(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Z(12329,{type:typeof n})}function _t(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new H(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Na(n);throw new H(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function Me(n,e){const t={typeString:n};return e&&(t.value=e),t}function Os(n,e){if(!Mp(n))throw new H(M.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new H(M.INVALID_ARGUMENT,t);return!0}/**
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
 */const ud=-62135596800,hd=1e6;class we{static now(){return we.fromMillis(Date.now())}static fromDate(e){return we.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*hd);return new we(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new H(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new H(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<ud)throw new H(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new H(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/hd}_compareTo(e){return this.seconds===e.seconds?oe(this.nanoseconds,e.nanoseconds):oe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:we._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Os(e,we._jsonSchema))return new we(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-ud;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}we._jsonSchemaVersion="firestore/timestamp/1.0",we._jsonSchema={type:Me("string",we._jsonSchemaVersion),seconds:Me("number"),nanoseconds:Me("number")};/**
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
 */class ${static fromTimestamp(e){return new $(e)}static min(){return new $(new we(0,0))}static max(){return new $(new we(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const ys=-1;function M0(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=$.fromTimestamp(r===1e9?new we(t+1,0):new we(t,r));return new zn(i,X.empty(),e)}function L0(n){return new zn(n.readTime,n.key,ys)}class zn{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new zn($.min(),X.empty(),ys)}static max(){return new zn($.max(),X.empty(),ys)}}function F0(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=X.comparator(n.documentKey,e.documentKey),t!==0?t:oe(n.largestBatchId,e.largestBatchId))}/**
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
 */const U0="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class B0{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function Ai(n){if(n.code!==M.FAILED_PRECONDITION||n.message!==U0)throw n;G("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):L.reject(t)}static resolve(e){return new L(((t,r)=>{t(e)}))}static reject(e){return new L(((t,r)=>{r(e)}))}static waitFor(e){return new L(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(l=>r(l)))})),a=!0,s===i&&t()}))}static or(e){let t=L.resolve(!1);for(const r of e)t=t.next((i=>i?L.resolve(i):r()));return t}static forEach(e,t){const r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new L(((r,i)=>{const s=e.length,a=new Array(s);let c=0;for(let l=0;l<s;l++){const h=l;t(e[h]).next((f=>{a[h]=f,++c,c===s&&r(a)}),(f=>i(f)))}}))}static doWhile(e,t){return new L(((r,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}}function q0(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Ii(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Va{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Va.ue=-1;/**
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
 */const zl=-1;function xs(n){return n==null}function ia(n){return n===0&&1/n==-1/0}function j0(n){return typeof n=="number"&&Number.isInteger(n)&&!ia(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const Lp="";function z0(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=dd(e)),e=H0(n.get(t),e);return dd(e)}function H0(n,e){let t=e;const r=n.length;for(let i=0;i<r;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case Lp:t+="";break;default:t+=s}}return t}function dd(n){return n+Lp+""}/**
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
 */function fd(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Zn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Fp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Se{constructor(e,t){this.comparator=e,this.root=t||Xe.EMPTY}insert(e,t){return new Se(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Xe.BLACK,null,null))}remove(e){return new Se(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Xe.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new bo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new bo(this.root,e,this.comparator,!1)}getReverseIterator(){return new bo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new bo(this.root,e,this.comparator,!0)}}class bo{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Xe{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??Xe.RED,this.left=i??Xe.EMPTY,this.right=s??Xe.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new Xe(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Xe.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return Xe.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Xe.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Xe.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Z(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Z(27949);return e+(this.isRed()?0:1)}}Xe.EMPTY=null,Xe.RED=!0,Xe.BLACK=!1;Xe.EMPTY=new class{constructor(){this.size=0}get key(){throw Z(57766)}get value(){throw Z(16141)}get color(){throw Z(16727)}get left(){throw Z(29726)}get right(){throw Z(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Xe(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Fe{constructor(e){this.comparator=e,this.data=new Se(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new pd(this.data.getIterator())}getIteratorFrom(e){return new pd(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof Fe)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Fe(this.comparator);return t.data=e,t}}class pd{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Tt{constructor(e){this.fields=e,e.sort(Ze.comparator)}static empty(){return new Tt([])}unionWith(e){let t=new Fe(Ze.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Tt(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ui(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class Up extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class $e{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Up("Invalid base64 string: "+s):s}})(e);return new $e(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new $e(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return oe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}$e.EMPTY_BYTE_STRING=new $e("");const K0=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Hn(n){if(he(!!n,39018),typeof n=="string"){let e=0;const t=K0.exec(n);if(he(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ke(n.seconds),nanos:ke(n.nanos)}}function ke(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Kn(n){return typeof n=="string"?$e.fromBase64String(n):$e.fromUint8Array(n)}/**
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
 */const Bp="server_timestamp",qp="__type__",jp="__previous_value__",zp="__local_write_time__";function Hl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[qp])===null||t===void 0?void 0:t.stringValue)===Bp}function Oa(n){const e=n.mapValue.fields[jp];return Hl(e)?Oa(e):e}function vs(n){const e=Hn(n.mapValue.fields[zp].timestampValue);return new we(e.seconds,e.nanos)}/**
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
 */class G0{constructor(e,t,r,i,s,a,c,l,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=h,this.isUsingEmulator=f}}const sa="(default)";class ws{constructor(e,t){this.projectId=e,this.database=t||sa}static empty(){return new ws("","")}get isDefaultDatabase(){return this.database===sa}isEqual(e){return e instanceof ws&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Hp="__type__",W0="__max__",Ro={mapValue:{}},Kp="__vector__",oa="value";function Gn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Hl(n)?4:Y0(n)?9007199254740991:Q0(n)?10:11:Z(28295,{value:n})}function sn(n,e){if(n===e)return!0;const t=Gn(n);if(t!==Gn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return vs(n).isEqual(vs(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=Hn(i.timestampValue),c=Hn(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Kn(i.bytesValue).isEqual(Kn(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return ke(i.geoPointValue.latitude)===ke(s.geoPointValue.latitude)&&ke(i.geoPointValue.longitude)===ke(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return ke(i.integerValue)===ke(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=ke(i.doubleValue),c=ke(s.doubleValue);return a===c?ia(a)===ia(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return ui(n.arrayValue.values||[],e.arrayValue.values||[],sn);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(fd(a)!==fd(c))return!1;for(const l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!sn(a[l],c[l])))return!1;return!0})(n,e);default:return Z(52216,{left:n})}}function Es(n,e){return(n.values||[]).find((t=>sn(t,e)))!==void 0}function hi(n,e){if(n===e)return 0;const t=Gn(n),r=Gn(e);if(t!==r)return oe(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return oe(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const c=ke(s.integerValue||s.doubleValue),l=ke(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return md(n.timestampValue,e.timestampValue);case 4:return md(vs(n),vs(e));case 5:return sl(n.stringValue,e.stringValue);case 6:return(function(s,a){const c=Kn(s),l=Kn(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const c=s.split("/"),l=a.split("/");for(let h=0;h<c.length&&h<l.length;h++){const f=oe(c[h],l[h]);if(f!==0)return f}return oe(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const c=oe(ke(s.latitude),ke(a.latitude));return c!==0?c:oe(ke(s.longitude),ke(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return gd(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var c,l,h,f;const m=s.fields||{},g=a.fields||{},P=(c=m[oa])===null||c===void 0?void 0:c.arrayValue,k=(l=g[oa])===null||l===void 0?void 0:l.arrayValue,D=oe(((h=P==null?void 0:P.values)===null||h===void 0?void 0:h.length)||0,((f=k==null?void 0:k.values)===null||f===void 0?void 0:f.length)||0);return D!==0?D:gd(P,k)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Ro.mapValue&&a===Ro.mapValue)return 0;if(s===Ro.mapValue)return 1;if(a===Ro.mapValue)return-1;const c=s.fields||{},l=Object.keys(c),h=a.fields||{},f=Object.keys(h);l.sort(),f.sort();for(let m=0;m<l.length&&m<f.length;++m){const g=sl(l[m],f[m]);if(g!==0)return g;const P=hi(c[l[m]],h[f[m]]);if(P!==0)return P}return oe(l.length,f.length)})(n.mapValue,e.mapValue);default:throw Z(23264,{le:t})}}function md(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return oe(n,e);const t=Hn(n),r=Hn(e),i=oe(t.seconds,r.seconds);return i!==0?i:oe(t.nanos,r.nanos)}function gd(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=hi(t[i],r[i]);if(s)return s}return oe(t.length,r.length)}function di(n){return ol(n)}function ol(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=Hn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Kn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return X.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(const s of t.values||[])i?i=!1:r+=",",r+=ol(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const a of r)s?s=!1:i+=",",i+=`${a}:${ol(t.fields[a])}`;return i+"}"})(n.mapValue):Z(61005,{value:n})}function jo(n){switch(Gn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Oa(n);return e?16+jo(e):16;case 5:return 2*n.stringValue.length;case 6:return Kn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+jo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Zn(r.fields,((s,a)=>{i+=s.length+jo(a)})),i})(n.mapValue);default:throw Z(13486,{value:n})}}function _d(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function al(n){return!!n&&"integerValue"in n}function Kl(n){return!!n&&"arrayValue"in n}function yd(n){return!!n&&"nullValue"in n}function vd(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function zo(n){return!!n&&"mapValue"in n}function Q0(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Hp])===null||t===void 0?void 0:t.stringValue)===Kp}function ls(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Zn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=ls(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ls(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Y0(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===W0}/**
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
 */class lt{constructor(e){this.value=e}static empty(){return new lt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!zo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ls(t)}setAll(e){let t=Ze.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=ls(a):i.push(c.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());zo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return sn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];zo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Zn(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new lt(ls(this.value))}}function Gp(n){const e=[];return Zn(n.fields,((t,r)=>{const i=new Ze([t]);if(zo(r)){const s=Gp(r.mapValue).fields;if(s.length===0)e.push(i);else for(const a of s)e.push(i.child(a))}else e.push(i)})),new Tt(e)}/**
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
 */class Ke{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new Ke(e,0,$.min(),$.min(),$.min(),lt.empty(),0)}static newFoundDocument(e,t,r,i){return new Ke(e,1,t,$.min(),r,i,0)}static newNoDocument(e,t){return new Ke(e,2,t,$.min(),$.min(),lt.empty(),0)}static newUnknownDocument(e,t){return new Ke(e,3,t,$.min(),$.min(),lt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual($.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=$.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Ke&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Ke(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class aa{constructor(e,t){this.position=e,this.inclusive=t}}function wd(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){const s=e[i],a=n.position[i];if(s.field.isKeyField()?r=X.comparator(X.fromName(a.referenceValue),t.key):r=hi(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Ed(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!sn(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class As{constructor(e,t="asc"){this.field=e,this.dir=t}}function X0(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Wp{}class xe extends Wp{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Z0(e,t,r):t==="array-contains"?new tE(e,r):t==="in"?new nE(e,r):t==="not-in"?new rE(e,r):t==="array-contains-any"?new iE(e,r):new xe(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new $0(e,r):new eE(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(hi(t,this.value)):t!==null&&Gn(this.value)===Gn(t)&&this.matchesComparison(hi(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class zt extends Wp{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new zt(e,t)}matches(e){return Qp(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Qp(n){return n.op==="and"}function Yp(n){return J0(n)&&Qp(n)}function J0(n){for(const e of n.filters)if(e instanceof zt)return!1;return!0}function cl(n){if(n instanceof xe)return n.field.canonicalString()+n.op.toString()+di(n.value);if(Yp(n))return n.filters.map((e=>cl(e))).join(",");{const e=n.filters.map((t=>cl(t))).join(",");return`${n.op}(${e})`}}function Xp(n,e){return n instanceof xe?(function(r,i){return i instanceof xe&&r.op===i.op&&r.field.isEqual(i.field)&&sn(r.value,i.value)})(n,e):n instanceof zt?(function(r,i){return i instanceof zt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Xp(a,i.filters[c])),!0):!1})(n,e):void Z(19439)}function Jp(n){return n instanceof xe?(function(t){return`${t.field.canonicalString()} ${t.op} ${di(t.value)}`})(n):n instanceof zt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Jp).join(" ,")+"}"})(n):"Filter"}class Z0 extends xe{constructor(e,t,r){super(e,t,r),this.key=X.fromName(r.referenceValue)}matches(e){const t=X.comparator(e.key,this.key);return this.matchesComparison(t)}}class $0 extends xe{constructor(e,t){super(e,"in",t),this.keys=Zp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class eE extends xe{constructor(e,t){super(e,"not-in",t),this.keys=Zp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Zp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>X.fromName(r.referenceValue)))}class tE extends xe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Kl(t)&&Es(t.arrayValue,this.value)}}class nE extends xe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Es(this.value.arrayValue,t)}}class rE extends xe{constructor(e,t){super(e,"not-in",t)}matches(e){if(Es(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Es(this.value.arrayValue,t)}}class iE extends xe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Kl(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Es(this.value.arrayValue,r)))}}/**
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
 */class sE{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Pe=null}}function Ad(n,e=null,t=[],r=[],i=null,s=null,a=null){return new sE(n,e,t,r,i,s,a)}function Gl(n){const e=re(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>cl(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),xs(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>di(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>di(r))).join(",")),e.Pe=t}return e.Pe}function Wl(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!X0(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Xp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Ed(n.startAt,e.startAt)&&Ed(n.endAt,e.endAt)}function ll(n){return X.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class Ti{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function oE(n,e,t,r,i,s,a,c){return new Ti(n,e,t,r,i,s,a,c)}function xa(n){return new Ti(n)}function Id(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function $p(n){return n.collectionGroup!==null}function us(n){const e=re(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Fe(Ze.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new As(s,r))})),t.has(Ze.keyField().canonicalString())||e.Te.push(new As(Ze.keyField(),r))}return e.Te}function $t(n){const e=re(n);return e.Ie||(e.Ie=aE(e,us(n))),e.Ie}function aE(n,e){if(n.limitType==="F")return Ad(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new As(i.field,s)}));const t=n.endAt?new aa(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new aa(n.startAt.position,n.startAt.inclusive):null;return Ad(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function ul(n,e){const t=n.filters.concat([e]);return new Ti(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ca(n,e,t){return new Ti(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ma(n,e){return Wl($t(n),$t(e))&&n.limitType===e.limitType}function em(n){return`${Gl($t(n))}|lt:${n.limitType}`}function Xr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Jp(i))).join(", ")}]`),xs(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>di(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>di(i))).join(",")),`Target(${r})`})($t(n))}; limitType=${n.limitType})`}function La(n,e){return e.isFoundDocument()&&(function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):X.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(const s of us(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,l){const h=wd(a,c,l);return a.inclusive?h<=0:h<0})(r.startAt,us(r),i)||r.endAt&&!(function(a,c,l){const h=wd(a,c,l);return a.inclusive?h>=0:h>0})(r.endAt,us(r),i))})(n,e)}function cE(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function tm(n){return(e,t)=>{let r=!1;for(const i of us(n)){const s=lE(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function lE(n,e,t){const r=n.field.isKeyField()?X.comparator(e.key,t.key):(function(s,a,c){const l=a.data.field(s),h=c.data.field(s);return l!==null&&h!==null?hi(l,h):Z(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Z(19790,{direction:n.dir})}}/**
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
 */class Or{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Zn(this.inner,((t,r)=>{for(const[i,s]of r)e(i,s)}))}isEmpty(){return Fp(this.inner)}size(){return this.innerSize}}/**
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
 */const uE=new Se(X.comparator);function gn(){return uE}const nm=new Se(X.comparator);function rs(...n){let e=nm;for(const t of n)e=e.insert(t.key,t);return e}function rm(n){let e=nm;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function mr(){return hs()}function im(){return hs()}function hs(){return new Or((n=>n.toString()),((n,e)=>n.isEqual(e)))}const hE=new Se(X.comparator),dE=new Fe(X.comparator);function ce(...n){let e=dE;for(const t of n)e=e.add(t);return e}const fE=new Fe(oe);function pE(){return fE}/**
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
 */function Ql(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ia(e)?"-0":e}}function sm(n){return{integerValue:""+n}}function mE(n,e){return j0(e)?sm(e):Ql(n,e)}/**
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
 */class Fa{constructor(){this._=void 0}}function gE(n,e,t){return n instanceof Is?(function(i,s){const a={fields:{[qp]:{stringValue:Bp},[zp]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Hl(s)&&(s=Oa(s)),s&&(a.fields[jp]=s),{mapValue:a}})(t,e):n instanceof Ts?am(n,e):n instanceof bs?cm(n,e):(function(i,s){const a=om(i,s),c=Td(a)+Td(i.Ee);return al(a)&&al(i.Ee)?sm(c):Ql(i.serializer,c)})(n,e)}function _E(n,e,t){return n instanceof Ts?am(n,e):n instanceof bs?cm(n,e):t}function om(n,e){return n instanceof la?(function(r){return al(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}class Is extends Fa{}class Ts extends Fa{constructor(e){super(),this.elements=e}}function am(n,e){const t=lm(e);for(const r of n.elements)t.some((i=>sn(i,r)))||t.push(r);return{arrayValue:{values:t}}}class bs extends Fa{constructor(e){super(),this.elements=e}}function cm(n,e){let t=lm(e);for(const r of n.elements)t=t.filter((i=>!sn(i,r)));return{arrayValue:{values:t}}}class la extends Fa{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Td(n){return ke(n.integerValue||n.doubleValue)}function lm(n){return Kl(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class yE{constructor(e,t){this.field=e,this.transform=t}}function vE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof Ts&&i instanceof Ts||r instanceof bs&&i instanceof bs?ui(r.elements,i.elements,sn):r instanceof la&&i instanceof la?sn(r.Ee,i.Ee):r instanceof Is&&i instanceof Is})(n.transform,e.transform)}class wE{constructor(e,t){this.version=e,this.transformResults=t}}class Ge{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ge}static exists(e){return new Ge(void 0,e)}static updateTime(e){return new Ge(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ho(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ua{}function um(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ba(n.key,Ge.none()):new Ms(n.key,n.data,Ge.none());{const t=n.data,r=lt.empty();let i=new Fe(Ze.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new $n(n.key,r,new Tt(i.toArray()),Ge.none())}}function EE(n,e,t){n instanceof Ms?(function(i,s,a){const c=i.value.clone(),l=Rd(i.fieldTransforms,s,a.transformResults);c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof $n?(function(i,s,a){if(!Ho(i.precondition,s))return void s.convertToUnknownDocument(a.version);const c=Rd(i.fieldTransforms,s,a.transformResults),l=s.data;l.setAll(hm(i)),l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ds(n,e,t,r){return n instanceof Ms?(function(s,a,c,l){if(!Ho(s.precondition,a))return c;const h=s.value.clone(),f=Sd(s.fieldTransforms,l,a);return h.setAll(f),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof $n?(function(s,a,c,l){if(!Ho(s.precondition,a))return c;const h=Sd(s.fieldTransforms,l,a),f=a.data;return f.setAll(hm(s)),f.setAll(h),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(s,a,c){return Ho(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function AE(n,e){let t=null;for(const r of n.fieldTransforms){const i=e.data.field(r.field),s=om(r.transform,i||null);s!=null&&(t===null&&(t=lt.empty()),t.set(r.field,s))}return t||null}function bd(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ui(r,i,((s,a)=>vE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Ms extends Ua{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class $n extends Ua{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function hm(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Rd(n,e,t){const r=new Map;he(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,_E(a,c,t[i]))}return r}function Sd(n,e,t){const r=new Map;for(const i of n){const s=i.transform,a=t.data.field(i.field);r.set(i.field,gE(s,a,e))}return r}class Ba extends Ua{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class dm extends Ua{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class IE{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&EE(s,e,r[i])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=ds(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=ds(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=im();return this.mutations.forEach((i=>{const s=e.get(i.key),a=s.overlayedDocument;let c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;const l=um(a,c);l!==null&&r.set(i.key,l),a.isValidDocument()||a.convertToNoDocument($.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ce())}isEqual(e){return this.batchId===e.batchId&&ui(this.mutations,e.mutations,((t,r)=>bd(t,r)))&&ui(this.baseMutations,e.baseMutations,((t,r)=>bd(t,r)))}}class Yl{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){he(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=(function(){return hE})();const s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new Yl(e,t,r,i)}}/**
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
 */class TE{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class bE{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Oe,ue;function fm(n){switch(n){case M.OK:return Z(64938);case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0;default:return Z(15467,{code:n})}}function pm(n){if(n===void 0)return mn("GRPC error has no .code"),M.UNKNOWN;switch(n){case Oe.OK:return M.OK;case Oe.CANCELLED:return M.CANCELLED;case Oe.UNKNOWN:return M.UNKNOWN;case Oe.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case Oe.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case Oe.INTERNAL:return M.INTERNAL;case Oe.UNAVAILABLE:return M.UNAVAILABLE;case Oe.UNAUTHENTICATED:return M.UNAUTHENTICATED;case Oe.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case Oe.NOT_FOUND:return M.NOT_FOUND;case Oe.ALREADY_EXISTS:return M.ALREADY_EXISTS;case Oe.PERMISSION_DENIED:return M.PERMISSION_DENIED;case Oe.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case Oe.ABORTED:return M.ABORTED;case Oe.OUT_OF_RANGE:return M.OUT_OF_RANGE;case Oe.UNIMPLEMENTED:return M.UNIMPLEMENTED;case Oe.DATA_LOSS:return M.DATA_LOSS;default:return Z(39323,{code:n})}}(ue=Oe||(Oe={}))[ue.OK=0]="OK",ue[ue.CANCELLED=1]="CANCELLED",ue[ue.UNKNOWN=2]="UNKNOWN",ue[ue.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ue[ue.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ue[ue.NOT_FOUND=5]="NOT_FOUND",ue[ue.ALREADY_EXISTS=6]="ALREADY_EXISTS",ue[ue.PERMISSION_DENIED=7]="PERMISSION_DENIED",ue[ue.UNAUTHENTICATED=16]="UNAUTHENTICATED",ue[ue.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ue[ue.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ue[ue.ABORTED=10]="ABORTED",ue[ue.OUT_OF_RANGE=11]="OUT_OF_RANGE",ue[ue.UNIMPLEMENTED=12]="UNIMPLEMENTED",ue[ue.INTERNAL=13]="INTERNAL",ue[ue.UNAVAILABLE=14]="UNAVAILABLE",ue[ue.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const RE=new Fn([4294967295,4294967295],0);function Pd(n){const e=Op().encode(n),t=new Rp;return t.update(e),new Uint8Array(t.digest())}function Cd(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Fn([t,r],0),new Fn([i,s],0)]}class Xl{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new is(`Invalid padding: ${t}`);if(r<0)throw new is(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new is(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new is(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Fn.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(Fn.fromNumber(r)));return i.compare(RE)===1&&(i=new Fn([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Pd(e),[r,i]=Cd(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new Xl(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;const t=Pd(e),[r,i]=Cd(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class is extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class qa{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const i=new Map;return i.set(e,Ls.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new qa($.min(),i,new Se(oe),gn(),ce())}}class Ls{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Ls(r,t,ce(),ce(),ce())}}/**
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
 */class Ko{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}}class mm{constructor(e,t){this.targetId=e,this.De=t}}class gm{constructor(e,t,r=$e.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}}class kd{constructor(){this.ve=0,this.Ce=Dd(),this.Fe=$e.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ce(),t=ce(),r=ce();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:Z(38017,{changeType:s})}})),new Ls(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=Dd()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,he(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class SE{constructor(e){this.We=e,this.Ge=new Map,this.ze=gn(),this.je=So(),this.Je=So(),this.He=new Se(oe)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:Z(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,r=e.De.count,i=this.st(t);if(i){const s=i.target;if(ll(s))if(r===0){const a=new X(s.path);this.Xe(t,a,Ke.newNoDocument(a,$.min()))}else he(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);const h=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t;let a,c;try{a=Kn(r).toUint8Array()}catch(l){if(l instanceof Up)return jn("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Xl(a,i,s)}catch(l){return jn(l instanceof is?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let i=0;return r.forEach((s=>{const a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((s,a)=>{const c=this.st(a);if(c){if(s.current&&ll(c.target)){const l=new X(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,Ke.newNoDocument(l,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=ce();this.Je.forEach(((s,a)=>{let c=!0;a.forEachWhile((l=>{const h=this.st(l);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));const i=new qa(e,t,this.He,this.ze,r);return this.ze=gn(),this.je=So(),this.Je=So(),this.He=new Se(oe),i}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new kd,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Fe(oe),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Fe(oe),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||G("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new kd),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function So(){return new Se(X.comparator)}function Dd(){return new Se(X.comparator)}const PE={asc:"ASCENDING",desc:"DESCENDING"},CE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},kE={and:"AND",or:"OR"};class DE{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function hl(n,e){return n.useProto3Json||xs(e)?e:{value:e}}function ua(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function _m(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function NE(n,e){return ua(n,e.toTimestamp())}function bt(n){return he(!!n,49232),$.fromTimestamp((function(t){const r=Hn(t);return new we(r.seconds,r.nanos)})(n))}function Jl(n,e){return dl(n,e).canonicalString()}function dl(n,e){const t=(function(i){return new ge(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function ym(n){const e=ge.fromString(n);return he(Tm(e),10190,{key:e.toString()}),e}function ha(n,e){return Jl(n.databaseId,e.path)}function fs(n,e){const t=ym(e);if(t.get(1)!==n.databaseId.projectId)throw new H(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new H(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new X(wm(t))}function vm(n,e){return Jl(n.databaseId,e)}function VE(n){const e=ym(n);return e.length===4?ge.emptyPath():wm(e)}function fl(n){return new ge(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function wm(n){return he(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Nd(n,e,t){return{name:ha(n,e),fields:t.value.mapValue.fields}}function OE(n,e){return"found"in e?(function(r,i){he(!!i.found,43571),i.found.name,i.found.updateTime;const s=fs(r,i.found.name),a=bt(i.found.updateTime),c=i.found.createTime?bt(i.found.createTime):$.min(),l=new lt({mapValue:{fields:i.found.fields}});return Ke.newFoundDocument(s,a,c,l)})(n,e):"missing"in e?(function(r,i){he(!!i.missing,3894),he(!!i.readTime,22933);const s=fs(r,i.missing),a=bt(i.readTime);return Ke.newNoDocument(s,a)})(n,e):Z(7234,{result:e})}function xE(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:Z(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,f){return h.useProto3Json?(he(f===void 0||typeof f=="string",58123),$e.fromBase64String(f||"")):(he(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),$e.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){const f=h.code===void 0?M.UNKNOWN:pm(h.code);return new H(f,h.message||"")})(a);t=new gm(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=fs(n,r.document.name),s=bt(r.document.updateTime),a=r.document.createTime?bt(r.document.createTime):$.min(),c=new lt({mapValue:{fields:r.document.fields}}),l=Ke.newFoundDocument(i,s,a,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new Ko(h,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=fs(n,r.document),s=r.readTime?bt(r.readTime):$.min(),a=Ke.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Ko([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=fs(n,r.document),s=r.removedTargetIds||[];t=new Ko([],s,i,null)}else{if(!("filter"in e))return Z(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,a=new bE(i,s),c=r.targetId;t=new mm(c,a)}}return t}function Em(n,e){let t;if(e instanceof Ms)t={update:Nd(n,e.key,e.value)};else if(e instanceof Ba)t={delete:ha(n,e.key)};else if(e instanceof $n)t={update:Nd(n,e.key,e.data),updateMask:HE(e.fieldMask)};else{if(!(e instanceof dm))return Z(16599,{Rt:e.type});t={verify:ha(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const c=a.transform;if(c instanceof Is)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Ts)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof bs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof la)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw Z(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:NE(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:Z(27497)})(n,e.precondition)),t}function ME(n,e){return n&&n.length>0?(he(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?bt(i.updateTime):bt(s);return a.isEqual($.min())&&(a=bt(s)),new wE(a,i.transformResults||[])})(t,e)))):[]}function LE(n,e){return{documents:[vm(n,e.path)]}}function FE(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=vm(n,i);const s=(function(h){if(h.length!==0)return Im(zt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(h){if(h.length!==0)return h.map((f=>(function(g){return{field:Jr(g.field),direction:qE(g.dir)}})(f)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const c=hl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function UE(n){let e=VE(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let i=null;if(r>0){he(r===1,65062);const f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=(function(m){const g=Am(m);return g instanceof zt&&Yp(g)?g.getFilters():[g]})(t.where));let a=[];t.orderBy&&(a=(function(m){return m.map((g=>(function(k){return new As(Zr(k.field),(function(b){switch(b){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(k.direction))})(g)))})(t.orderBy));let c=null;t.limit&&(c=(function(m){let g;return g=typeof m=="object"?m.value:m,xs(g)?null:g})(t.limit));let l=null;t.startAt&&(l=(function(m){const g=!!m.before,P=m.values||[];return new aa(P,g)})(t.startAt));let h=null;return t.endAt&&(h=(function(m){const g=!m.before,P=m.values||[];return new aa(P,g)})(t.endAt)),oE(e,i,a,s,c,"F",l,h)}function BE(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Am(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Zr(t.unaryFilter.field);return xe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Zr(t.unaryFilter.field);return xe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Zr(t.unaryFilter.field);return xe.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Zr(t.unaryFilter.field);return xe.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Z(61313);default:return Z(60726)}})(n):n.fieldFilter!==void 0?(function(t){return xe.create(Zr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Z(58110);default:return Z(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return zt.create(t.compositeFilter.filters.map((r=>Am(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return Z(1026)}})(t.compositeFilter.op))})(n):Z(30097,{filter:n})}function qE(n){return PE[n]}function jE(n){return CE[n]}function zE(n){return kE[n]}function Jr(n){return{fieldPath:n.canonicalString()}}function Zr(n){return Ze.fromServerFormat(n.fieldPath)}function Im(n){return n instanceof xe?(function(t){if(t.op==="=="){if(vd(t.value))return{unaryFilter:{field:Jr(t.field),op:"IS_NAN"}};if(yd(t.value))return{unaryFilter:{field:Jr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(vd(t.value))return{unaryFilter:{field:Jr(t.field),op:"IS_NOT_NAN"}};if(yd(t.value))return{unaryFilter:{field:Jr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Jr(t.field),op:jE(t.op),value:t.value}}})(n):n instanceof zt?(function(t){const r=t.getFilters().map((i=>Im(i)));return r.length===1?r[0]:{compositeFilter:{op:zE(t.op),filters:r}}})(n):Z(54877,{filter:n})}function HE(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Tm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Nn{constructor(e,t,r,i,s=$.min(),a=$.min(),c=$e.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new Nn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Nn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Nn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Nn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class KE{constructor(e){this.gt=e}}function GE(n){const e=UE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ca(e,e.limit,"L"):e}/**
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
 */class WE{constructor(){this.Dn=new QE}addToCollectionParentIndex(e,t){return this.Dn.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(zn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(zn.min())}updateCollectionGroup(e,t,r){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class QE{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Fe(ge.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Fe(ge.comparator)).toArray()}}/**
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
 */const Vd={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},bm=41943040;class pt{static withCacheSize(e){return new pt(e,pt.DEFAULT_COLLECTION_PERCENTILE,pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */pt.DEFAULT_COLLECTION_PERCENTILE=10,pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,pt.DEFAULT=new pt(bm,pt.DEFAULT_COLLECTION_PERCENTILE,pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),pt.DISABLED=new pt(-1,0,0);/**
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
 */class fi{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new fi(0)}static ur(){return new fi(-1)}}/**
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
 */const Od="LruGarbageCollector",YE=1048576;function xd([n,e],[t,r]){const i=oe(n,t);return i===0?oe(e,r):i}class XE{constructor(e){this.Tr=e,this.buffer=new Fe(xd),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();xd(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class JE{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){G(Od,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ii(t)?G(Od,"Ignoring IndexedDB error during garbage collection: ",t):await Ai(t)}await this.Rr(3e5)}))}}class ZE{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return L.resolve(Va.ue);const r=new XE(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(G("LruGarbageCollector","Garbage collection skipped; disabled"),L.resolve(Vd)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(G("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Vd):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,c,l,h;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(G("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,a=Date.now(),this.nthSequenceNumber(e,i)))).next((m=>(r=m,c=Date.now(),this.removeTargets(e,r,t)))).next((m=>(s=m,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(h=Date.now(),Yr()<=ae.DEBUG&&G("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(l-c)+`ms
	Removed ${m} documents in `+(h-l)+`ms
Total Duration: ${h-f}ms`),L.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m}))))}}function $E(n,e){return new ZE(n,e)}/**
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
 */class eA{constructor(){this.changes=new Or((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ke.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?L.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class tA{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class nA{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ds(r.mutation,i,Tt.empty(),we.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ce()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ce()){const i=mr();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=rs();return s.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=mr();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ce())))}populateOverlays(e,t,r){const i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=gn();const a=hs(),c=(function(){return hs()})();return t.forEach(((l,h)=>{const f=r.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof $n)?s=s.insert(h.key,h):f!==void 0?(a.set(h.key,f.mutation.getFieldMask()),ds(f.mutation,h,f.mutation.getFieldMask(),we.now())):a.set(h.key,Tt.empty())})),this.recalculateAndSaveOverlays(e,s).next((l=>(l.forEach(((h,f)=>a.set(h,f))),t.forEach(((h,f)=>{var m;return c.set(h,new tA(f,(m=a.get(h))!==null&&m!==void 0?m:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=hs();let i=new Se(((a,c)=>a-c)),s=ce();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const c of a)c.keys().forEach((l=>{const h=t.get(l);if(h===null)return;let f=r.get(l)||Tt.empty();f=c.applyToLocalView(h,f),r.set(l,f);const m=(i.get(c.batchId)||ce()).add(l);i=i.insert(c.batchId,m)}))})).next((()=>{const a=[],c=i.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),h=l.key,f=l.value,m=im();f.forEach((g=>{if(!s.has(g)){const P=um(t.get(g),r.get(g));P!==null&&m.set(g,P),s=s.add(g)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,m))}return L.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return X.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):$p(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{const a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):L.resolve(mr());let c=ys,l=s;return a.next((h=>L.forEach(h,((f,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(f)?L.resolve():this.remoteDocumentCache.getEntry(e,f).next((g=>{l=l.insert(f,g)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,l,h,ce()))).next((f=>({batchId:c,changes:rm(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new X(t)).next((r=>{let i=rs();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){const s=t.collectionGroup;let a=rs();return this.indexManager.getCollectionParents(e,s).next((c=>L.forEach(c,(l=>{const h=(function(m,g){return new Ti(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,l.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((f=>{f.forEach(((m,g)=>{a=a.insert(m,g)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((l,h)=>{const f=h.getKey();a.get(f)===null&&(a=a.insert(f,Ke.newInvalidDocument(f)))}));let c=rs();return a.forEach(((l,h)=>{const f=s.get(l);f!==void 0&&ds(f.mutation,h,Tt.empty(),we.now()),La(t,h)&&(c=c.insert(l,h))})),c}))}}/**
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
 */class rA{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return L.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:bt(i.createTime)}})(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:GE(i.bundledQuery),readTime:bt(i.readTime)}})(t)),L.resolve()}}/**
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
 */class iA{constructor(){this.overlays=new Se(X.comparator),this.kr=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const r=mr();return L.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),L.resolve()}removeOverlaysForBatchId(e,t,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),L.resolve()}getOverlaysForCollection(e,t,r){const i=mr(),s=t.length+1,a=new X(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const l=c.getNext().value,h=l.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return L.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Se(((h,f)=>h-f));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=s.get(h.largestBatchId);f===null&&(f=mr(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}const c=mr(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((h,f)=>c.set(h,f))),!(c.size()>=i)););return L.resolve(c)}wt(e,t,r){const i=this.overlays.get(r.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new TE(t,r));let s=this.kr.get(t);s===void 0&&(s=ce(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}}/**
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
 */class sA{constructor(){this.sessionToken=$e.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}/**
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
 */class Zl{constructor(){this.qr=new Fe(He.Qr),this.$r=new Fe(He.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new He(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new He(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new X(new ge([])),r=new He(t,e),i=new He(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new X(new ge([])),r=new He(t,e),i=new He(t,e+1);let s=ce();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){const t=new He(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class He{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return X.comparator(e.key,t.key)||oe(e.Hr,t.Hr)}static Ur(e,t){return oe(e.Hr,t.Hr)||X.comparator(e.key,t.key)}}/**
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
 */class oA{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Fe(He.Qr)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new IE(s,t,r,i);this.mutationQueue.push(a);for(const c of i)this.Yr=this.Yr.add(new He(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return L.resolve(a)}lookupMutationBatch(e,t){return L.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,i=this.Xr(r),s=i<0?0:i;return L.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?zl:this.er-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new He(t,0),i=new He(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{const c=this.Zr(a.Hr);s.push(c)})),L.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Fe(oe);return t.forEach((i=>{const s=new He(i,0),a=new He(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(c=>{r=r.add(c.Hr)}))})),L.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,i=r.length+1;let s=r;X.isDocumentKey(s)||(s=s.child(""));const a=new He(new X(s),0);let c=new Fe(oe);return this.Yr.forEachWhile((l=>{const h=l.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(l.Hr)),!0)}),a),L.resolve(this.ei(c))}ei(e){const t=[];return e.forEach((r=>{const i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){he(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return L.forEach(t.mutations,(i=>{const s=new He(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new He(t,0),i=this.Yr.firstAfterOrEqual(r);return L.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class aA{constructor(e){this.ni=e,this.docs=(function(){return new Se(X.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return L.resolve(r?r.document.mutableCopy():Ke.newInvalidDocument(t))}getEntries(e,t){let r=gn();return t.forEach((i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():Ke.newInvalidDocument(i))})),L.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=gn();const a=t.path,c=new X(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:h,value:{document:f}}=l.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||F0(L0(f),r)<=0||(i.has(f.key)||La(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return L.resolve(s)}getAllFromCollectionGroup(e,t,r,i){Z(9500)}ri(e,t){return L.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new cA(this)}getSize(e){return L.resolve(this.size)}}class cA extends eA{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),L.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class lA{constructor(e){this.persistence=e,this.ii=new Or((t=>Gl(t)),Wl),this.lastRemoteSnapshotVersion=$.min(),this.highestTargetId=0,this.si=0,this.oi=new Zl,this.targetCount=0,this._i=fi.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),L.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new fi(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.hr(t),L.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,r){let i=0;const s=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),L.waitFor(s).next((()=>i))}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return L.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),L.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),L.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),L.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return L.resolve(r)}containsKey(e,t){return L.resolve(this.oi.containsKey(t))}}/**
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
 */class Rm{constructor(e,t){this.ai={},this.overlays={},this.ui=new Va(0),this.ci=!1,this.ci=!0,this.li=new sA,this.referenceDelegate=e(this),this.hi=new lA(this),this.indexManager=new WE,this.remoteDocumentCache=(function(i){return new aA(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new KE(t),this.Ti=new rA(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new iA,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new oA(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){G("MemoryPersistence","Starting transaction:",e);const i=new uA(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return L.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class uA extends B0{constructor(e){super(),this.currentSequenceNumber=e}}class $l{constructor(e){this.persistence=e,this.Ai=new Zl,this.Ri=null}static Vi(e){return new $l(e)}get mi(){if(this.Ri)return this.Ri;throw Z(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),L.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),L.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.mi,(r=>{const i=X.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,$.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return L.or([()=>L.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class da{constructor(e,t){this.persistence=e,this.gi=new Or((r=>z0(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=$E(this,t)}static Vi(e,t){return new da(e,t)}Ii(){}di(e){return L.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return L.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?L.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(r++,s.removeEntry(a,$.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),L.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),L.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),L.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),L.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=jo(e.data.value)),t}Sr(e,t,r){return L.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return L.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class eu{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=ce(),i=ce();for(const s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new eu(e,t.fromCache,r,i)}}/**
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
 */class hA{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class dA{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return H_()?8:q0(ct())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){const s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;const a=new hA;return this.ws(e,t,a).next((c=>{if(s.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(Yr()<=ae.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",Xr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),L.resolve()):(Yr()<=ae.DEBUG&&G("QueryEngine","Query:",Xr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Yr()<=ae.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",Xr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,$t(t))):L.resolve())}ps(e,t){if(Id(t))return L.resolve(null);let r=$t(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=ca(t,null,"F"),r=$t(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{const a=ce(...s);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const h=this.bs(t,c);return this.Ds(t,h,a,l.readTime)?this.ps(e,ca(t,null,"F")):this.vs(e,h,t,l)}))))})))))}ys(e,t,r,i){return Id(t)||i.isEqual($.min())?L.resolve(null):this.gs.getDocuments(e,r).next((s=>{const a=this.bs(t,s);return this.Ds(t,a,r,i)?L.resolve(null):(Yr()<=ae.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Xr(t)),this.vs(e,a,t,M0(i,ys)).next((c=>c)))}))}bs(e,t){let r=new Fe(tm(e));return t.forEach(((i,s)=>{La(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return Yr()<=ae.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",Xr(t)),this.gs.getDocumentsMatchingQuery(e,t,zn.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}}/**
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
 */const tu="LocalStore",fA=3e8;class pA{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Se(oe),this.Ms=new Or((s=>Gl(s)),Wl),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new nA(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function mA(n,e,t,r){return new pA(n,e,t,r)}async function Sm(n,e){const t=re(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{const a=[],c=[];let l=ce();for(const h of i){a.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}for(const h of s){c.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function gA(n,e){const t=re(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,h,f){const m=h.batch,g=m.keys();let P=L.resolve();return g.forEach((k=>{P=P.next((()=>f.getEntry(l,k))).next((D=>{const b=h.docVersions.get(k);he(b!==null,48541),D.version.compareTo(b)<0&&(m.applyToRemoteDocument(D,h),D.isValidDocument()&&(D.setReadTime(h.commitVersion),f.addEntry(D)))}))})),P.next((()=>c.mutationQueue.removeMutationBatch(l,m)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=ce();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(l=l.add(c.batch.mutations[h].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Pm(n){const e=re(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function _A(n,e){const t=re(n),r=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const c=[];e.targetChanges.forEach(((f,m)=>{const g=i.get(m);if(!g)return;c.push(t.hi.removeMatchingKeys(s,f.removedDocuments,m).next((()=>t.hi.addMatchingKeys(s,f.addedDocuments,m))));let P=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?P=P.withResumeToken($e.EMPTY_BYTE_STRING,$.min()).withLastLimboFreeSnapshotVersion($.min()):f.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(f.resumeToken,r)),i=i.insert(m,P),(function(D,b,B){return D.resumeToken.approximateByteSize()===0||b.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=fA?!0:B.addedDocuments.size+B.modifiedDocuments.size+B.removedDocuments.size>0})(g,P,f)&&c.push(t.hi.updateTargetData(s,P))}));let l=gn(),h=ce();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))})),c.push(yA(s,a,e.documentUpdates).next((f=>{l=f.Ls,h=f.ks}))),!r.isEqual($.min())){const f=t.hi.getLastRemoteSnapshotVersion(s).next((m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(f)}return L.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,l,h))).next((()=>l))})).then((s=>(t.Fs=i,s)))}function yA(n,e,t){let r=ce(),i=ce();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=gn();return t.forEach(((c,l)=>{const h=s.get(c);l.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual($.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!h.isValidDocument()||l.version.compareTo(h.version)>0||l.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):G(tu,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",l.version)})),{Ls:a,ks:i}}))}function vA(n,e){const t=re(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=zl),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function wA(n,e){const t=re(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,L.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new Nn(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{const i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function pl(n,e,t){const r=re(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Ii(a))throw a;G(tu,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function Md(n,e,t){const r=re(n);let i=$.min(),s=ce();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,h,f){const m=re(l),g=m.Ms.get(f);return g!==void 0?L.resolve(m.Fs.get(g)):m.hi.getTargetData(h,f)})(r,a,$t(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{s=l}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:$.min(),t?s:ce()))).next((c=>(EA(r,cE(e),c),{documents:c,qs:s})))))}function EA(n,e,t){let r=n.xs.get(e)||$.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}class Ld{constructor(){this.activeTargetIds=pE()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class AA{constructor(){this.Fo=new Ld,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Ld,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class IA{xo(e){}shutdown(){}}/**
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
 */const Fd="ConnectivityMonitor";class Ud{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){G(Fd,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){G(Fd,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Po=null;function ml(){return Po===null?Po=(function(){return 268435456+Math.round(2147483648*Math.random())})():Po++,"0x"+Po.toString(16)}/**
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
 */const Dc="RestConnection",TA={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class bA{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===sa?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){const a=ml(),c=this.Go(e,t.toUriEncodedString());G(Dc,`Sending RPC '${e}' ${a}:`,c,r);const l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,i,s);const{host:h}=new URL(c),f=yi(h);return this.jo(e,c,l,r,f).then((m=>(G(Dc,`Received RPC '${e}' ${a}: `,m),m)),(m=>{throw jn(Dc,`RPC '${e}' ${a} failed with error: `,m,"url: ",c,"request:",r),m}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ei})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){const r=TA[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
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
 */class RA{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const it="WebChannelConnection";class SA extends bA{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){const a=ml();return new Promise(((c,l)=>{const h=new Sp;h.setWithCredentials(!0),h.listenOnce(Pp.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case qo.NO_ERROR:const m=h.getResponseJson();G(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(m)),c(m);break;case qo.TIMEOUT:G(it,`RPC '${e}' ${a} timed out`),l(new H(M.DEADLINE_EXCEEDED,"Request time out"));break;case qo.HTTP_ERROR:const g=h.getStatus();if(G(it,`RPC '${e}' ${a} failed with status:`,g,"response text:",h.getResponseText()),g>0){let P=h.getResponseJson();Array.isArray(P)&&(P=P[0]);const k=P==null?void 0:P.error;if(k&&k.status&&k.message){const D=(function(B){const q=B.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(q)>=0?q:M.UNKNOWN})(k.status);l(new H(D,k.message))}else l(new H(M.UNKNOWN,"Server responded with status "+h.getStatus()))}else l(new H(M.UNAVAILABLE,"Connection failed."));break;default:Z(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{G(it,`RPC '${e}' ${a} completed.`)}}));const f=JSON.stringify(i);G(it,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",f,r,15)}))}P_(e,t,r){const i=ml(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Dp(),c=kp(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(l.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=s.join("");G(it,`Creating RPC '${e}' stream ${i}: ${f}`,l);const m=a.createWebChannel(f,l);this.T_(m);let g=!1,P=!1;const k=new RA({Ho:b=>{P?G(it,`Not sending because RPC '${e}' stream ${i} is closed:`,b):(g||(G(it,`Opening RPC '${e}' stream ${i} transport.`),m.open(),g=!0),G(it,`RPC '${e}' stream ${i} sending:`,b),m.send(b))},Yo:()=>m.close()}),D=(b,B,q)=>{b.listen(B,(K=>{try{q(K)}catch(W){setTimeout((()=>{throw W}),0)}}))};return D(m,ns.EventType.OPEN,(()=>{P||(G(it,`RPC '${e}' stream ${i} transport opened.`),k.s_())})),D(m,ns.EventType.CLOSE,(()=>{P||(P=!0,G(it,`RPC '${e}' stream ${i} transport closed`),k.__(),this.I_(m))})),D(m,ns.EventType.ERROR,(b=>{P||(P=!0,jn(it,`RPC '${e}' stream ${i} transport errored. Name:`,b.name,"Message:",b.message),k.__(new H(M.UNAVAILABLE,"The operation could not be completed")))})),D(m,ns.EventType.MESSAGE,(b=>{var B;if(!P){const q=b.data[0];he(!!q,16349);const K=q,W=(K==null?void 0:K.error)||((B=K[0])===null||B===void 0?void 0:B.error);if(W){G(it,`RPC '${e}' stream ${i} received error:`,W);const le=W.status;let z=(function(y){const E=Oe[y];if(E!==void 0)return pm(E)})(le),v=W.message;z===void 0&&(z=M.INTERNAL,v="Unknown error status: "+le+" with message "+W.message),P=!0,k.__(new H(z,v)),m.close()}else G(it,`RPC '${e}' stream ${i} received:`,q),k.a_(q)}})),D(c,Cp.STAT_EVENT,(b=>{b.stat===il.PROXY?G(it,`RPC '${e}' stream ${i} detected buffering proxy`):b.stat===il.NOPROXY&&G(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{k.o_()}),0),k}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Nc(){return typeof document<"u"?document:null}/**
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
 */function ja(n){return new DE(n,!0)}/**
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
 */class nu{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&G("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const Bd="PersistentStream";class Cm{constructor(e,t,r,i,s,a,c,l){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new nu(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===M.RESOURCE_EXHAUSTED?(mn(t.toString()),mn("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{const i=new H(M.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return G(Bd,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(G(Bd,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class PA extends Cm{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=xE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return $.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?$.min():a.readTime?bt(a.readTime):$.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=fl(this.serializer),t.addTarget=(function(s,a){let c;const l=a.target;if(c=ll(l)?{documents:LE(s,l)}:{query:FE(s,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=_m(s,a.resumeToken);const h=hl(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo($.min())>0){c.readTime=ua(s,a.snapshotVersion.toTimestamp());const h=hl(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);const r=BE(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=fl(this.serializer),t.removeTarget=e,this.k_(t)}}class CA extends Cm{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return he(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,he(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){he(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=ME(e.writeResults,e.commitTime),r=bt(e.commitTime);return this.listener.ta(r,t)}na(){const e={};e.database=fl(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>Em(this.serializer,r)))};this.k_(t)}}/**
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
 */class kA{}class DA extends kA{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new H(M.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,dl(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new H(M.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,dl(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new H(M.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class NA{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(mn(t),this._a=!1):G("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Rr="RemoteStore";class VA{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{xr(this)&&(G(Rr,"Restarting streams for network reachability change."),await(async function(l){const h=re(l);h.Ia.add(4),await Fs(h),h.Aa.set("Unknown"),h.Ia.delete(4),await za(h)})(this))}))})),this.Aa=new NA(r,i)}}async function za(n){if(xr(n))for(const e of n.da)await e(!0)}async function Fs(n){for(const e of n.da)await e(!1)}function km(n,e){const t=re(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),ou(t)?su(t):bi(t).x_()&&iu(t,e))}function ru(n,e){const t=re(n),r=bi(t);t.Ta.delete(e),r.x_()&&Dm(t,e),t.Ta.size===0&&(r.x_()?r.B_():xr(t)&&t.Aa.set("Unknown"))}function iu(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo($.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}bi(n).H_(e)}function Dm(n,e){n.Ra.$e(e),bi(n).Y_(e)}function su(n){n.Ra=new SE({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),bi(n).start(),n.Aa.aa()}function ou(n){return xr(n)&&!bi(n).M_()&&n.Ta.size>0}function xr(n){return re(n).Ia.size===0}function Nm(n){n.Ra=void 0}async function OA(n){n.Aa.set("Online")}async function xA(n){n.Ta.forEach(((e,t)=>{iu(n,e)}))}async function MA(n,e){Nm(n),ou(n)?(n.Aa.la(e),su(n)):n.Aa.set("Unknown")}async function LA(n,e,t){if(n.Aa.set("Online"),e instanceof gm&&e.state===2&&e.cause)try{await(async function(i,s){const a=s.cause;for(const c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ta.delete(c),i.Ra.removeTarget(c))})(n,e)}catch(r){G(Rr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await fa(n,r)}else if(e instanceof Ko?n.Ra.Ye(e):e instanceof mm?n.Ra.it(e):n.Ra.et(e),!t.isEqual($.min()))try{const r=await Pm(n.localStore);t.compareTo(r)>=0&&await(function(s,a){const c=s.Ra.Pt(a);return c.targetChanges.forEach(((l,h)=>{if(l.resumeToken.approximateByteSize()>0){const f=s.Ta.get(h);f&&s.Ta.set(h,f.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,h)=>{const f=s.Ta.get(l);if(!f)return;s.Ta.set(l,f.withResumeToken($e.EMPTY_BYTE_STRING,f.snapshotVersion)),Dm(s,l);const m=new Nn(f.target,l,h,f.sequenceNumber);iu(s,m)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){G(Rr,"Failed to raise snapshot:",r),await fa(n,r)}}async function fa(n,e,t){if(!Ii(e))throw e;n.Ia.add(1),await Fs(n),n.Aa.set("Offline"),t||(t=()=>Pm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{G(Rr,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await za(n)}))}function Vm(n,e){return e().catch((t=>fa(n,t,e)))}async function Ha(n){const e=re(n),t=Wn(e);let r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:zl;for(;FA(e);)try{const i=await vA(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,UA(e,i)}catch(i){await fa(e,i)}Om(e)&&xm(e)}function FA(n){return xr(n)&&n.Pa.length<10}function UA(n,e){n.Pa.push(e);const t=Wn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Om(n){return xr(n)&&!Wn(n).M_()&&n.Pa.length>0}function xm(n){Wn(n).start()}async function BA(n){Wn(n).na()}async function qA(n){const e=Wn(n);for(const t of n.Pa)e.X_(t.mutations)}async function jA(n,e,t){const r=n.Pa.shift(),i=Yl.from(r,e,t);await Vm(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Ha(n)}async function zA(n,e){e&&Wn(n).Z_&&await(async function(r,i){if((function(a){return fm(a)&&a!==M.ABORTED})(i.code)){const s=r.Pa.shift();Wn(r).N_(),await Vm(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Ha(r)}})(n,e),Om(n)&&xm(n)}async function qd(n,e){const t=re(n);t.asyncQueue.verifyOperationInProgress(),G(Rr,"RemoteStore received new credentials");const r=xr(t);t.Ia.add(3),await Fs(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await za(t)}async function HA(n,e){const t=re(n);e?(t.Ia.delete(2),await za(t)):e||(t.Ia.add(2),await Fs(t),t.Aa.set("Unknown"))}function bi(n){return n.Va||(n.Va=(function(t,r,i){const s=re(t);return s.ia(),new PA(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:OA.bind(null,n),e_:xA.bind(null,n),n_:MA.bind(null,n),J_:LA.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),ou(n)?su(n):n.Aa.set("Unknown")):(await n.Va.stop(),Nm(n))}))),n.Va}function Wn(n){return n.ma||(n.ma=(function(t,r,i){const s=re(t);return s.ia(),new CA(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:BA.bind(null,n),n_:zA.bind(null,n),ea:qA.bind(null,n),ta:jA.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Ha(n)):(await n.ma.stop(),n.Pa.length>0&&(G(Rr,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class au{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Zt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){const a=Date.now()+r,c=new au(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new H(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function cu(n,e){if(mn("AsyncQueue",`${e}: ${n}`),Ii(n))return new H(M.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class si{static emptySet(e){return new si(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||X.comparator(t.key,r.key):(t,r)=>X.comparator(t.key,r.key),this.keyedMap=rs(),this.sortedSet=new Se(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof si)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new si;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class jd{constructor(){this.fa=new Se(X.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):Z(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class pi{constructor(e,t,r,i,s,a,c,l,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){const a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new pi(e,t,si.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ma(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class KA{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class GA{constructor(){this.queries=zd(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const i=re(t),s=i.queries;i.queries=zd(),s.forEach(((a,c)=>{for(const l of c.wa)l.onError(r)}))})(this,new H(M.ABORTED,"Firestore shutting down"))}}function zd(){return new Or((n=>em(n)),Ma)}async function lu(n,e){const t=re(n);let r=3;const i=e.query;let s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new KA,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const c=cu(a,`Initialization of query '${Xr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&hu(t)}async function uu(n,e){const t=re(n),r=e.query;let i=3;const s=t.queries.get(r);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function WA(n,e){const t=re(n);let r=!1;for(const i of e){const s=i.query,a=t.queries.get(s);if(a){for(const c of a.wa)c.Ca(i)&&(r=!0);a.ya=i}}r&&hu(t)}function QA(n,e,t){const r=re(n),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(t);r.queries.delete(e)}function hu(n){n.Da.forEach((e=>{e.next()}))}var gl,Hd;(Hd=gl||(gl={})).Fa="default",Hd.Cache="cache";class du{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new pi(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=pi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==gl.Cache}}/**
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
 */class Mm{constructor(e){this.key=e}}class Lm{constructor(e){this.key=e}}class YA{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ce(),this.mutatedKeys=ce(),this.Xa=tm(e),this.eu=new si(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new jd,i=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1;const l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((f,m)=>{const g=i.get(f),P=La(this.query,m)?m:null,k=!!g&&this.mutatedKeys.has(g.key),D=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations);let b=!1;g&&P?g.data.isEqual(P.data)?k!==D&&(r.track({type:3,doc:P}),b=!0):this.iu(g,P)||(r.track({type:2,doc:P}),b=!0,(l&&this.Xa(P,l)>0||h&&this.Xa(P,h)<0)&&(c=!0)):!g&&P?(r.track({type:0,doc:P}),b=!0):g&&!P&&(r.track({type:1,doc:g}),b=!0,(l||h)&&(c=!0)),b&&(P?(a=a.add(P),s=D?s.add(f):s.delete(f)):(a=a.delete(f),s=s.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{eu:a,ru:r,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((f,m)=>(function(P,k){const D=b=>{switch(b){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z(20277,{At:b})}};return D(P)-D(k)})(f.type,m.type)||this.Xa(f.doc,m.doc))),this.su(r),i=i!=null&&i;const c=t&&!i?this.ou():[],l=this.Za.size===0&&this.current&&!i?1:0,h=l!==this.Ya;return this.Ya=l,a.length!==0||h?{snapshot:new pi(this.query,e.eu,s,a,e.mutatedKeys,l===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new jd,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=ce(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new Lm(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new Mm(r))})),t}uu(e){this.Ha=e.qs,this.Za=ce();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return pi.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const fu="SyncEngine";class XA{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class JA{constructor(e){this.key=e,this.lu=!1}}class ZA{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Or((c=>em(c)),Ma),this.Tu=new Map,this.Iu=new Set,this.du=new Se(X.comparator),this.Eu=new Map,this.Au=new Zl,this.Ru={},this.Vu=new Map,this.mu=fi.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function $A(n,e,t=!0){const r=zm(n);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Fm(r,e,t,!0),i}async function eI(n,e){const t=zm(n);await Fm(t,e,!0,!1)}async function Fm(n,e,t,r){const i=await wA(n.localStore,$t(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let c;return r&&(c=await tI(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&km(n.remoteStore,i),c}async function tI(n,e,t,r,i){n.gu=(m,g,P)=>(async function(D,b,B,q){let K=b.view.nu(B);K.Ds&&(K=await Md(D.localStore,b.query,!1).then((({documents:v})=>b.view.nu(v,K))));const W=q&&q.targetChanges.get(b.targetId),le=q&&q.targetMismatches.get(b.targetId)!=null,z=b.view.applyChanges(K,D.isPrimaryClient,W,le);return Gd(D,b.targetId,z._u),z.snapshot})(n,m,g,P);const s=await Md(n.localStore,e,!0),a=new YA(e,s.qs),c=a.nu(s.documents),l=Ls.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,l);Gd(n,t,h._u);const f=new XA(e,t,a);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function nI(n,e,t){const r=re(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!Ma(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await pl(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&ru(r.remoteStore,i.targetId),_l(r,i.targetId)})).catch(Ai)):(_l(r,i.targetId),await pl(r.localStore,i.targetId,!0))}async function rI(n,e){const t=re(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),ru(t.remoteStore,r.targetId))}async function iI(n,e,t){const r=hI(n);try{const i=await(function(a,c){const l=re(a),h=we.now(),f=c.reduce(((P,k)=>P.add(k.key)),ce());let m,g;return l.persistence.runTransaction("Locally write mutations","readwrite",(P=>{let k=gn(),D=ce();return l.Os.getEntries(P,f).next((b=>{k=b,k.forEach(((B,q)=>{q.isValidDocument()||(D=D.add(B))}))})).next((()=>l.localDocuments.getOverlayedDocuments(P,k))).next((b=>{m=b;const B=[];for(const q of c){const K=AE(q,m.get(q.key).overlayedDocument);K!=null&&B.push(new $n(q.key,K,Gp(K.value.mapValue),Ge.exists(!0)))}return l.mutationQueue.addMutationBatch(P,h,B,c)})).next((b=>{g=b;const B=b.applyToLocalDocumentSet(m,D);return l.documentOverlayCache.saveOverlays(P,b.batchId,B)}))})).then((()=>({batchId:g.batchId,changes:rm(m)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,l){let h=a.Ru[a.currentUser.toKey()];h||(h=new Se(oe)),h=h.insert(c,l),a.Ru[a.currentUser.toKey()]=h})(r,i.batchId,t),await Us(r,i.changes),await Ha(r.remoteStore)}catch(i){const s=cu(i,"Failed to persist write");t.reject(s)}}async function Um(n,e){const t=re(n);try{const r=await _A(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const a=t.Eu.get(s);a&&(he(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?he(a.lu,14607):i.removedDocuments.size>0&&(he(a.lu,42227),a.lu=!1))})),await Us(t,r,e)}catch(r){await Ai(r)}}function Kd(n,e,t){const r=re(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const i=[];r.Pu.forEach(((s,a)=>{const c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){const l=re(a);l.onlineState=c;let h=!1;l.queries.forEach(((f,m)=>{for(const g of m.wa)g.va(c)&&(h=!0)})),h&&hu(l)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function sI(n,e,t){const r=re(n);r.sharedClientState.updateQueryState(e,"rejected",t);const i=r.Eu.get(e),s=i&&i.key;if(s){let a=new Se(X.comparator);a=a.insert(s,Ke.newNoDocument(s,$.min()));const c=ce().add(s),l=new qa($.min(),new Map,new Se(oe),a,c);await Um(r,l),r.du=r.du.remove(s),r.Eu.delete(e),pu(r)}else await pl(r.localStore,e,!1).then((()=>_l(r,e,t))).catch(Ai)}async function oI(n,e){const t=re(n),r=e.batch.batchId;try{const i=await gA(t.localStore,e);qm(t,r,null),Bm(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Us(t,i)}catch(i){await Ai(i)}}async function aI(n,e,t){const r=re(n);try{const i=await(function(a,c){const l=re(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let f;return l.mutationQueue.lookupMutationBatch(h,c).next((m=>(he(m!==null,37113),f=m.keys(),l.mutationQueue.removeMutationBatch(h,m)))).next((()=>l.mutationQueue.performConsistencyCheck(h))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(h,f,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f))).next((()=>l.localDocuments.getDocuments(h,f)))}))})(r.localStore,e);qm(r,e,t),Bm(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Us(r,i)}catch(i){await Ai(i)}}function Bm(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function qm(n,e,t){const r=re(n);let i=r.Ru[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function _l(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||jm(n,r)}))}function jm(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(ru(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),pu(n))}function Gd(n,e,t){for(const r of t)r instanceof Mm?(n.Au.addReference(r.key,e),cI(n,r)):r instanceof Lm?(G(fu,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||jm(n,r.key)):Z(19791,{yu:r})}function cI(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(G(fu,"New document in limbo: "+t),n.Iu.add(r),pu(n))}function pu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new X(ge.fromString(e)),r=n.mu.next();n.Eu.set(r,new JA(t)),n.du=n.du.insert(t,r),km(n.remoteStore,new Nn($t(xa(t.path)),r,"TargetPurposeLimboResolution",Va.ue))}}async function Us(n,e,t){const r=re(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((c,l)=>{a.push(r.gu(l,e,t).then((h=>{var f;if((h||t)&&r.isPrimaryClient){const m=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,m?"current":"not-current")}if(h){i.push(h);const m=eu.Es(l.targetId,h);s.push(m)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(l,h){const f=re(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>L.forEach(h,(g=>L.forEach(g.Is,(P=>f.persistence.referenceDelegate.addReference(m,g.targetId,P))).next((()=>L.forEach(g.ds,(P=>f.persistence.referenceDelegate.removeReference(m,g.targetId,P)))))))))}catch(m){if(!Ii(m))throw m;G(tu,"Failed to update sequence numbers: "+m)}for(const m of h){const g=m.targetId;if(!m.fromCache){const P=f.Fs.get(g),k=P.snapshotVersion,D=P.withLastLimboFreeSnapshotVersion(k);f.Fs=f.Fs.insert(g,D)}}})(r.localStore,s))}async function lI(n,e){const t=re(n);if(!t.currentUser.isEqual(e)){G(fu,"User change. New user:",e.toKey());const r=await Sm(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((c=>{c.forEach((l=>{l.reject(new H(M.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Us(t,r.Bs)}}function uI(n,e){const t=re(n),r=t.Eu.get(e);if(r&&r.lu)return ce().add(r.key);{let i=ce();const s=t.Tu.get(e);if(!s)return i;for(const a of s){const c=t.Pu.get(a);i=i.unionWith(c.view.tu)}return i}}function zm(n){const e=re(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Um.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=uI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=sI.bind(null,e),e.hu.J_=WA.bind(null,e.eventManager),e.hu.pu=QA.bind(null,e.eventManager),e}function hI(n){const e=re(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=oI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=aI.bind(null,e),e}class pa{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ja(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return mA(this.persistence,new dA,e.initialUser,this.serializer)}Du(e){return new Rm($l.Vi,this.serializer)}bu(e){return new AA}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}pa.provider={build:()=>new pa};class dI extends pa{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){he(this.persistence.referenceDelegate instanceof da,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new JE(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?pt.withCacheSize(this.cacheSizeBytes):pt.DEFAULT;return new Rm((r=>da.Vi(r,t)),this.serializer)}}class yl{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Kd(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=lI.bind(null,this.syncEngine),await HA(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new GA})()}createDatastore(e){const t=ja(e.databaseInfo.databaseId),r=(function(s){return new SA(s)})(e.databaseInfo);return(function(s,a,c,l){return new DA(s,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new VA(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Kd(this.syncEngine,t,0)),(function(){return Ud.C()?new Ud:new IA})())}createSyncEngine(e,t){return(function(i,s,a,c,l,h,f){const m=new ZA(i,s,a,c,l,h);return f&&(m.fu=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const s=re(i);G(Rr,"RemoteStore shutting down."),s.Ia.add(5),await Fs(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}yl.provider={build:()=>new yl};/**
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
 */class mu{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):mn("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class fI{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new H(M.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(i,s){const a=re(i),c={documents:s.map((m=>ha(a.serializer,m)))},l=await a.Jo("BatchGetDocuments",a.serializer.databaseId,ge.emptyPath(),c,s.length),h=new Map;l.forEach((m=>{const g=OE(a.serializer,m);h.set(g.key.toString(),g)}));const f=[];return s.forEach((m=>{const g=h.get(m.toString());he(!!g,55234,{key:m}),f.push(g)})),f})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Ba(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const i=X.fromPath(r);this.mutations.push(new dm(i,this.precondition(i)))})),await(async function(r,i){const s=re(r),a={writes:i.map((c=>Em(s.serializer,c)))};await s.Wo("Commit",s.serializer.databaseId,ge.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw Z(50498,{Wu:e.constructor.name});t=$.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new H(M.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual($.min())?Ge.exists(!1):Ge.updateTime(t):Ge.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual($.min()))throw new H(M.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ge.updateTime(t)}return Ge.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class pI{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new nu(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new fI(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Hu(i)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!xs(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!fm(t)}return!1}}/**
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
 */const Qn="FirestoreClient";class mI{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=at.UNAUTHENTICATED,this.clientId=jl.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{G(Qn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(G(Qn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Zt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=cu(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function Vc(n,e){n.asyncQueue.verifyOperationInProgress(),G(Qn,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Sm(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{jn("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{G("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{jn("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function Wd(n,e){n.asyncQueue.verifyOperationInProgress();const t=await gI(n);G(Qn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>qd(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>qd(e.remoteStore,i))),n._onlineComponents=e}async function gI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){G(Qn,"Using user provided OfflineComponentProvider");try{await Vc(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===M.FAILED_PRECONDITION||i.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;jn("Error using user provided cache. Falling back to memory cache: "+t),await Vc(n,new pa)}}else G(Qn,"Using default OfflineComponentProvider"),await Vc(n,new dI(void 0));return n._offlineComponents}async function gu(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(G(Qn,"Using user provided OnlineComponentProvider"),await Wd(n,n._uninitializedComponentsProvider._online)):(G(Qn,"Using default OnlineComponentProvider"),await Wd(n,new yl))),n._onlineComponents}function _I(n){return gu(n).then((e=>e.syncEngine))}function yI(n){return gu(n).then((e=>e.datastore))}async function ma(n){const e=await gu(n),t=e.eventManager;return t.onListen=$A.bind(null,e.syncEngine),t.onUnlisten=nI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=eI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=rI.bind(null,e.syncEngine),t}function vI(n,e,t={}){const r=new Zt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){const f=new mu({next:g=>{f.Ou(),a.enqueueAndForget((()=>uu(s,m)));const P=g.docs.has(c);!P&&g.fromCache?h.reject(new H(M.UNAVAILABLE,"Failed to get document because the client is offline.")):P&&g.fromCache&&l&&l.source==="server"?h.reject(new H(M.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(g)},error:g=>h.reject(g)}),m=new du(xa(c.path),f,{includeMetadataChanges:!0,ka:!0});return lu(s,m)})(await ma(n),n.asyncQueue,e,t,r))),r.promise}function wI(n,e,t={}){const r=new Zt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){const f=new mu({next:g=>{f.Ou(),a.enqueueAndForget((()=>uu(s,m))),g.fromCache&&l.source==="server"?h.reject(new H(M.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(g)},error:g=>h.reject(g)}),m=new du(c,f,{includeMetadataChanges:!0,ka:!0});return lu(s,m)})(await ma(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Hm(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const Qd=new Map;/**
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
 */const Km="firestore.googleapis.com",Yd=!0;class Xd{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new H(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Km,this.ssl=Yd}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Yd;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=bm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<YE)throw new H(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}x0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Hm((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new H(M.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new H(M.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new H(M.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Ka{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Xd({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new H(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new H(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Xd(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new R0;switch(r.type){case"firstParty":return new k0(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new H(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=Qd.get(t);r&&(G("ComponentProvider","Removing Datastore"),Qd.delete(t),r.terminate())})(this),Promise.resolve()}}function EI(n,e,t,r={}){var i;n=_t(n,Ka);const s=yi(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;s&&(Mf(`https://${l}`),Lf("Firestore",!0)),a.host!==Km&&a.host!==l&&jn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const h=Object.assign(Object.assign({},a),{host:l,ssl:s,emulatorOptions:r});if(!qn(h,c)&&(n._setSettings(h),r.mockUserToken)){let f,m;if(typeof r.mockUserToken=="string")f=r.mockUserToken,m=at.MOCK_USER;else{f=M_(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new H(M.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");m=new at(g)}n._authCredentials=new S0(new Vp(f,m))}}/**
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
 */class vn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new vn(this.firestore,e,this._query)}}class Re{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Un(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Re(this.firestore,e,this._key)}toJSON(){return{type:Re._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Os(t,Re._jsonSchema))return new Re(e,r||null,new X(ge.fromString(t.referencePath)))}}Re._jsonSchemaVersion="firestore/documentReference/1.0",Re._jsonSchema={type:Me("string",Re._jsonSchemaVersion),referencePath:Me("string")};class Un extends vn{constructor(e,t,r){super(e,t,xa(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Re(this.firestore,null,new X(e))}withConverter(e){return new Un(this.firestore,e,this._path)}}function Co(n,e,...t){if(n=Ee(n),xp("collection","path",e),n instanceof Ka){const r=ge.fromString(e,...t);return ld(r),new Un(n,null,r)}{if(!(n instanceof Re||n instanceof Un))throw new H(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ge.fromString(e,...t));return ld(r),new Un(n.firestore,null,r)}}function AI(n,e,...t){if(n=Ee(n),arguments.length===1&&(e=jl.newId()),xp("doc","path",e),n instanceof Ka){const r=ge.fromString(e,...t);return cd(r),new Re(n,null,new X(r))}{if(!(n instanceof Re||n instanceof Un))throw new H(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ge.fromString(e,...t));return cd(r),new Re(n.firestore,n instanceof Un?n.converter:null,new X(r))}}/**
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
 */const Jd="AsyncQueue";class Zd{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new nu(this,"async_queue_retry"),this.oc=()=>{const r=Nc();r&&G(Jd,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=Nc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Nc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Zt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Ii(e))throw e;G(Jd,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,mn("INTERNAL UNHANDLED ERROR: ",$d(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=au.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&Z(47125,{hc:$d(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function $d(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function ef(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;const i=t;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}class _n extends Ka{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Zd,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Zd(e),this._firestoreClient=void 0,await e}}}function II(n,e){const t=typeof n=="object"?n:Cl(),r=typeof n=="string"?n:sa,i=Vr(t,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=O_("firestore");s&&EI(i,...s)}return i}function Ri(n){if(n._terminated)throw new H(M.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||TI(n),n._firestoreClient}function TI(n){var e,t,r;const i=n._freezeSettings(),s=(function(c,l,h,f){return new G0(c,l,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Hm(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new mI(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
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
 */class It{constructor(e){this._byteString=e}static fromBase64String(e){try{return new It($e.fromBase64String(e))}catch(t){throw new H(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new It($e.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:It._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Os(e,It._jsonSchema))return It.fromBase64String(e.bytes)}}It._jsonSchemaVersion="firestore/bytes/1.0",It._jsonSchema={type:Me("string",It._jsonSchemaVersion),bytes:Me("string")};/**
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
 */class Si{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new H(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ze(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Ga{constructor(e){this._methodName=e}}/**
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
 */class en{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new H(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new H(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return oe(this._lat,e._lat)||oe(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:en._jsonSchemaVersion}}static fromJSON(e){if(Os(e,en._jsonSchema))return new en(e.latitude,e.longitude)}}en._jsonSchemaVersion="firestore/geoPoint/1.0",en._jsonSchema={type:Me("string",en._jsonSchemaVersion),latitude:Me("number"),longitude:Me("number")};/**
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
 */class tn{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:tn._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Os(e,tn._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new tn(e.vectorValues);throw new H(M.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}tn._jsonSchemaVersion="firestore/vectorValue/1.0",tn._jsonSchema={type:Me("string",tn._jsonSchemaVersion),vectorValues:Me("object")};/**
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
 */const bI=/^__.*__$/;class RI{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new $n(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ms(e,this.data,t,this.fieldTransforms)}}class Gm{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new $n(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Wm(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z(40011,{Ec:n})}}class _u{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new _u(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return ga(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Wm(this.Ec)&&bI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class SI{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ja(e)}Dc(e,t,r,i=!1){return new _u({Ec:e,methodName:t,bc:r,path:Ze.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Bs(n){const e=n._freezeSettings(),t=ja(n._databaseId);return new SI(n._databaseId,!!e.ignoreUndefinedProperties,t)}function yu(n,e,t,r,i,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);Au("Data must be an object, but it was:",a,r);const c=Qm(r,a);let l,h;if(s.merge)l=new Tt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){const f=[];for(const m of s.mergeFields){const g=vl(e,m,t);if(!a.contains(g))throw new H(M.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Xm(f,g)||f.push(g)}l=new Tt(f),h=a.fieldTransforms.filter((m=>l.covers(m.field)))}else l=null,h=a.fieldTransforms;return new RI(new lt(c),l,h)}class Wa extends Ga{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Wa}}class vu extends Ga{_toFieldTransform(e){return new yE(e.path,new Is)}isEqual(e){return e instanceof vu}}function wu(n,e,t,r){const i=n.Dc(1,e,t);Au("Data must be an object, but it was:",i,r);const s=[],a=lt.empty();Zn(r,((l,h)=>{const f=Iu(e,l,t);h=Ee(h);const m=i.gc(f);if(h instanceof Wa)s.push(f);else{const g=qs(h,m);g!=null&&(s.push(f),a.set(f,g))}}));const c=new Tt(s);return new Gm(a,c,i.fieldTransforms)}function Eu(n,e,t,r,i,s){const a=n.Dc(1,e,t),c=[vl(e,r,t)],l=[i];if(s.length%2!=0)throw new H(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<s.length;g+=2)c.push(vl(e,s[g])),l.push(s[g+1]);const h=[],f=lt.empty();for(let g=c.length-1;g>=0;--g)if(!Xm(h,c[g])){const P=c[g];let k=l[g];k=Ee(k);const D=a.gc(P);if(k instanceof Wa)h.push(P);else{const b=qs(k,D);b!=null&&(h.push(P),f.set(P,b))}}const m=new Tt(h);return new Gm(f,m,a.fieldTransforms)}function PI(n,e,t,r=!1){return qs(t,n.Dc(r?4:3,e))}function qs(n,e){if(Ym(n=Ee(n)))return Au("Unsupported field value:",e,n),Qm(n,e);if(n instanceof Ga)return(function(r,i){if(!Wm(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const c of r){let l=qs(c,i.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ee(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return mE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=we.fromDate(r);return{timestampValue:ua(i.serializer,s)}}if(r instanceof we){const s=new we(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ua(i.serializer,s)}}if(r instanceof en)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof It)return{bytesValue:_m(i.serializer,r._byteString)};if(r instanceof Re){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Jl(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof tn)return(function(a,c){return{mapValue:{fields:{[Hp]:{stringValue:Kp},[oa]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return Ql(c.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Na(r)}`)})(n,e)}function Qm(n,e){const t={};return Fp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Zn(n,((r,i)=>{const s=qs(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Ym(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof we||n instanceof en||n instanceof It||n instanceof Re||n instanceof Ga||n instanceof tn)}function Au(n,e,t){if(!Ym(t)||!Mp(t)){const r=Na(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function vl(n,e,t){if((e=Ee(e))instanceof Si)return e._internalPath;if(typeof e=="string")return Iu(n,e);throw ga("Field path arguments must be of type string or ",n,!1,void 0,t)}const CI=new RegExp("[~\\*/\\[\\]]");function Iu(n,e,t){if(e.search(CI)>=0)throw ga(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Si(...e.split("."))._internalPath}catch{throw ga(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function ga(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field ${r}`),a&&(l+=` in document ${i}`),l+=")"),new H(M.INVALID_ARGUMENT,c+n+l)}function Xm(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class _a{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Re(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new kI(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Qa("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class kI extends _a{data(){return super.data()}}function Qa(n,e){return typeof e=="string"?Iu(n,e):e instanceof Si?e._internalPath:e._delegate._internalPath}/**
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
 */function Jm(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new H(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Tu{}class bu extends Tu{}function ko(n,e,...t){let r=[];e instanceof Tu&&r.push(e),r=r.concat(t),(function(s){const a=s.filter((l=>l instanceof Ru)).length,c=s.filter((l=>l instanceof Ya)).length;if(a>1||a>0&&c>0)throw new H(M.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const i of r)n=i._apply(n);return n}class Ya extends bu{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Ya(e,t,r)}_apply(e){const t=this._parse(e);return Zm(e._query,t),new vn(e.firestore,e.converter,ul(e._query,t))}_parse(e){const t=Bs(e.firestore);return(function(s,a,c,l,h,f,m){let g;if(h.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new H(M.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){nf(m,f);const k=[];for(const D of m)k.push(tf(l,s,D));g={arrayValue:{values:k}}}else g=tf(l,s,m)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||nf(m,f),g=PI(c,a,m,f==="in"||f==="not-in");return xe.create(h,f,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Do(n,e,t){const r=e,i=Qa("where",n);return Ya._create(i,r,t)}class Ru extends Tu{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Ru(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:zt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i;const c=s.getFlattenedFilters();for(const l of c)Zm(a,l),a=ul(a,l)})(e._query,t),new vn(e.firestore,e.converter,ul(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Su extends bu{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Su(e,t)}_apply(e){const t=(function(i,s,a){if(i.startAt!==null)throw new H(M.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new H(M.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new As(s,a)})(e._query,this._field,this._direction);return new vn(e.firestore,e.converter,(function(i,s){const a=i.explicitOrderBy.concat([s]);return new Ti(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function DI(n,e="asc"){const t=e,r=Qa("orderBy",n);return Su._create(r,t)}class Pu extends bu{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Pu(e,t,r)}_apply(e){return new vn(e.firestore,e.converter,ca(e._query,this._limit,this._limitType))}}function No(n){return Pu._create("limit",n,"F")}function tf(n,e,t){if(typeof(t=Ee(t))=="string"){if(t==="")throw new H(M.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!$p(e)&&t.indexOf("/")!==-1)throw new H(M.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(ge.fromString(t));if(!X.isDocumentKey(r))throw new H(M.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return _d(n,new X(r))}if(t instanceof Re)return _d(n,t._key);throw new H(M.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Na(t)}.`)}function nf(n,e){if(!Array.isArray(n)||n.length===0)throw new H(M.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Zm(n,e){const t=(function(i,s){for(const a of i)for(const c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new H(M.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new H(M.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class $m{convertValue(e,t="none"){switch(Gn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Kn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Zn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[oa].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>ke(a.doubleValue)));return new tn(s)}convertGeoPoint(e){return new en(ke(e.latitude),ke(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Oa(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(vs(e));default:return null}}convertTimestamp(e){const t=Hn(e);return new we(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=ge.fromString(e);he(Tm(r),9688,{name:e});const i=new ws(r.get(1),r.get(3)),s=new X(r.popFirst(5));return i.isEqual(t)||mn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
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
 */function Cu(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class NI extends $m{constructor(e){super(),this.firestore=e}convertBytes(e){return new It(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Re(this.firestore,null,t)}}class $r{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Bn extends _a{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Go(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Qa("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new H(M.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Bn._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Bn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Bn._jsonSchema={type:Me("string",Bn._jsonSchemaVersion),bundleSource:Me("string","DocumentSnapshot"),bundleName:Me("string"),bundle:Me("string")};class Go extends Bn{data(e={}){return super.data(e)}}class wr{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new $r(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Go(this._firestore,this._userDataWriter,r.key,r,new $r(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new H(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{const l=new Go(i._firestore,i._userDataWriter,c.doc.key,c.doc,new $r(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{const l=new Go(i._firestore,i._userDataWriter,c.doc.key,c.doc,new $r(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);let h=-1,f=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:VI(c.type),doc:l,oldIndex:h,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new H(M.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=wr._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=jl.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function VI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z(61501,{type:n})}}/**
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
 */function Vo(n){n=_t(n,Re);const e=_t(n.firestore,_n);return vI(Ri(e),n._key).then((t=>eg(e,n,t)))}wr._jsonSchemaVersion="firestore/querySnapshot/1.0",wr._jsonSchema={type:Me("string",wr._jsonSchemaVersion),bundleSource:Me("string","QuerySnapshot"),bundleName:Me("string"),bundle:Me("string")};class Xa extends $m{constructor(e){super(),this.firestore=e}convertBytes(e){return new It(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Re(this.firestore,null,t)}}function Oc(n){n=_t(n,vn);const e=_t(n.firestore,_n),t=Ri(e),r=new Xa(e);return Jm(n._query),wI(t,n._query).then((i=>new wr(e,r,n,i)))}function OI(n,e,t){n=_t(n,Re);const r=_t(n.firestore,_n),i=Cu(n.converter,e,t);return ku(r,[yu(Bs(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,Ge.none())])}function rf(n,e,t,...r){n=_t(n,Re);const i=_t(n.firestore,_n),s=Bs(i);let a;return a=typeof(e=Ee(e))=="string"||e instanceof Si?Eu(s,"updateDoc",n._key,e,t,r):wu(s,"updateDoc",n._key,e),ku(i,[a.toMutation(n._key,Ge.exists(!0))])}function sf(n,...e){var t,r,i;n=Ee(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||ef(e[a])||(s=e[a++]);const c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(ef(e[a])){const m=e[a];e[a]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[a+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[a+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let l,h,f;if(n instanceof Re)h=_t(n.firestore,_n),f=xa(n._key.path),l={next:m=>{e[a]&&e[a](eg(h,n,m))},error:e[a+1],complete:e[a+2]};else{const m=_t(n,vn);h=_t(m.firestore,_n),f=m._query;const g=new Xa(h);l={next:P=>{e[a]&&e[a](new wr(h,g,m,P))},error:e[a+1],complete:e[a+2]},Jm(n._query)}return(function(g,P,k,D){const b=new mu(D),B=new du(P,b,k);return g.asyncQueue.enqueueAndForget((async()=>lu(await ma(g),B))),()=>{b.Ou(),g.asyncQueue.enqueueAndForget((async()=>uu(await ma(g),B)))}})(Ri(h),f,c,l)}function ku(n,e){return(function(r,i){const s=new Zt;return r.asyncQueue.enqueueAndForget((async()=>iI(await _I(r),i,s))),s.promise})(Ri(n),e)}function eg(n,e,t){const r=t.docs.get(e._key),i=new Xa(n);return new Bn(n,i,e._key,r,new $r(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */const xI={maxAttempts:5};/**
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
 */class MI{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Bs(e)}set(e,t,r){this._verifyNotCommitted();const i=Vn(e,this._firestore),s=Cu(i.converter,t,r),a=yu(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,Ge.none())),this}update(e,t,r,...i){this._verifyNotCommitted();const s=Vn(e,this._firestore);let a;return a=typeof(t=Ee(t))=="string"||t instanceof Si?Eu(this._dataReader,"WriteBatch.update",s._key,t,r,i):wu(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(a.toMutation(s._key,Ge.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Vn(e,this._firestore);return this._mutations=this._mutations.concat(new Ba(t._key,Ge.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new H(M.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Vn(n,e){if((n=Ee(n)).firestore!==e)throw new H(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */class LI{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Bs(e)}get(e){const t=Vn(e,this._firestore),r=new NI(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return Z(24041);const s=i[0];if(s.isFoundDocument())return new _a(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new _a(this._firestore,r,t._key,null,t.converter);throw Z(18433,{doc:s})}))}set(e,t,r){const i=Vn(e,this._firestore),s=Cu(i.converter,t,r),a=yu(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){const s=Vn(e,this._firestore);let a;return a=typeof(t=Ee(t))=="string"||t instanceof Si?Eu(this._dataReader,"Transaction.update",s._key,t,r,i):wu(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=Vn(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */class FI extends LI{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Vn(e,this._firestore),r=new Xa(this._firestore);return super.get(e).then((i=>new Bn(this._firestore,r,t._key,i._document,new $r(!1,!1),t.converter)))}}function xc(n,e,t){n=_t(n,_n);const r=Object.assign(Object.assign({},xI),t);return(function(s){if(s.maxAttempts<1)throw new H(M.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){const l=new Zt;return s.asyncQueue.enqueueAndForget((async()=>{const h=await yI(s);new pI(s.asyncQueue,h,c,a,l).zu()})),l.promise})(Ri(n),(i=>e(new FI(n,i))),r)}function UI(){return new vu("serverTimestamp")}/**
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
 */function of(n){return Ri(n=_t(n,_n)),new MI(n,(e=>ku(n,e)))}(function(e,t=!0){(function(i){Ei=i})(vi),rn(new jt("firestore",((r,{instanceIdentifier:i,options:s})=>{const a=r.getProvider("app").getImmediate(),c=new _n(new P0(r.getProvider("auth-internal")),new D0(a,r.getProvider("app-check-internal")),(function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new H(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ws(h.options.projectId,f)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Dt(rd,id,e),Dt(rd,id,"esm2017")})();const tg="@firebase/installations",Du="0.6.18";/**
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
 */const ng=1e4,rg=`w:${Du}`,ig="FIS_v2",BI="https://firebaseinstallations.googleapis.com/v1",qI=3600*1e3,jI="installations",zI="Installations";/**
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
 */const HI={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Sr=new Nr(jI,zI,HI);function sg(n){return n instanceof Ht&&n.code.includes("request-failed")}/**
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
 */function og({projectId:n}){return`${BI}/projects/${n}/installations`}function ag(n){return{token:n.token,requestStatus:2,expiresIn:GI(n.expiresIn),creationTime:Date.now()}}async function cg(n,e){const r=(await e.json()).error;return Sr.create("request-failed",{requestName:n,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function lg({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function KI(n,{refreshToken:e}){const t=lg(n);return t.append("Authorization",WI(e)),t}async function ug(n){const e=await n();return e.status>=500&&e.status<600?n():e}function GI(n){return Number(n.replace("s","000"))}function WI(n){return`${ig} ${n}`}/**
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
 */async function QI({appConfig:n,heartbeatServiceProvider:e},{fid:t}){const r=og(n),i=lg(n),s=e.getImmediate({optional:!0});if(s){const h=await s.getHeartbeatsHeader();h&&i.append("x-firebase-client",h)}const a={fid:t,authVersion:ig,appId:n.appId,sdkVersion:rg},c={method:"POST",headers:i,body:JSON.stringify(a)},l=await ug(()=>fetch(r,c));if(l.ok){const h=await l.json();return{fid:h.fid||t,registrationStatus:2,refreshToken:h.refreshToken,authToken:ag(h.authToken)}}else throw await cg("Create Installation",l)}/**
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
 */function hg(n){return new Promise(e=>{setTimeout(e,n)})}/**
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
 */function YI(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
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
 */const XI=/^[cdef][\w-]{21}$/,wl="";function JI(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const t=ZI(n);return XI.test(t)?t:wl}catch{return wl}}function ZI(n){return YI(n).substr(0,22)}/**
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
 */function Ja(n){return`${n.appName}!${n.appId}`}/**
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
 */const dg=new Map;function fg(n,e){const t=Ja(n);pg(t,e),$I(t,e)}function pg(n,e){const t=dg.get(n);if(t)for(const r of t)r(e)}function $I(n,e){const t=eT();t&&t.postMessage({key:n,fid:e}),tT()}let gr=null;function eT(){return!gr&&"BroadcastChannel"in self&&(gr=new BroadcastChannel("[Firebase] FID Change"),gr.onmessage=n=>{pg(n.data.key,n.data.fid)}),gr}function tT(){dg.size===0&&gr&&(gr.close(),gr=null)}/**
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
 */const nT="firebase-installations-database",rT=1,Pr="firebase-installations-store";let Mc=null;function Nu(){return Mc||(Mc=qf(nT,rT,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(Pr)}}})),Mc}async function ya(n,e){const t=Ja(n),i=(await Nu()).transaction(Pr,"readwrite"),s=i.objectStore(Pr),a=await s.get(t);return await s.put(e,t),await i.done,(!a||a.fid!==e.fid)&&fg(n,e.fid),e}async function mg(n){const e=Ja(n),r=(await Nu()).transaction(Pr,"readwrite");await r.objectStore(Pr).delete(e),await r.done}async function Za(n,e){const t=Ja(n),i=(await Nu()).transaction(Pr,"readwrite"),s=i.objectStore(Pr),a=await s.get(t),c=e(a);return c===void 0?await s.delete(t):await s.put(c,t),await i.done,c&&(!a||a.fid!==c.fid)&&fg(n,c.fid),c}/**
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
 */async function Vu(n){let e;const t=await Za(n.appConfig,r=>{const i=iT(r),s=sT(n,i);return e=s.registrationPromise,s.installationEntry});return t.fid===wl?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function iT(n){const e=n||{fid:JI(),registrationStatus:0};return gg(e)}function sT(n,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(Sr.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=oT(n,t);return{installationEntry:t,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:aT(n)}:{installationEntry:e}}async function oT(n,e){try{const t=await QI(n,e);return ya(n.appConfig,t)}catch(t){throw sg(t)&&t.customData.serverCode===409?await mg(n.appConfig):await ya(n.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function aT(n){let e=await af(n.appConfig);for(;e.registrationStatus===1;)await hg(100),e=await af(n.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:r}=await Vu(n);return r||t}return e}function af(n){return Za(n,e=>{if(!e)throw Sr.create("installation-not-found");return gg(e)})}function gg(n){return cT(n)?{fid:n.fid,registrationStatus:0}:n}function cT(n){return n.registrationStatus===1&&n.registrationTime+ng<Date.now()}/**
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
 */async function lT({appConfig:n,heartbeatServiceProvider:e},t){const r=uT(n,t),i=KI(n,t),s=e.getImmediate({optional:!0});if(s){const h=await s.getHeartbeatsHeader();h&&i.append("x-firebase-client",h)}const a={installation:{sdkVersion:rg,appId:n.appId}},c={method:"POST",headers:i,body:JSON.stringify(a)},l=await ug(()=>fetch(r,c));if(l.ok){const h=await l.json();return ag(h)}else throw await cg("Generate Auth Token",l)}function uT(n,{fid:e}){return`${og(n)}/${e}/authTokens:generate`}/**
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
 */async function Ou(n,e=!1){let t;const r=await Za(n.appConfig,s=>{if(!_g(s))throw Sr.create("not-registered");const a=s.authToken;if(!e&&fT(a))return s;if(a.requestStatus===1)return t=hT(n,e),s;{if(!navigator.onLine)throw Sr.create("app-offline");const c=mT(s);return t=dT(n,c),c}});return t?await t:r.authToken}async function hT(n,e){let t=await cf(n.appConfig);for(;t.authToken.requestStatus===1;)await hg(100),t=await cf(n.appConfig);const r=t.authToken;return r.requestStatus===0?Ou(n,e):r}function cf(n){return Za(n,e=>{if(!_g(e))throw Sr.create("not-registered");const t=e.authToken;return gT(t)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function dT(n,e){try{const t=await lT(n,e),r=Object.assign(Object.assign({},e),{authToken:t});return await ya(n.appConfig,r),t}catch(t){if(sg(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await mg(n.appConfig);else{const r=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await ya(n.appConfig,r)}throw t}}function _g(n){return n!==void 0&&n.registrationStatus===2}function fT(n){return n.requestStatus===2&&!pT(n)}function pT(n){const e=Date.now();return e<n.creationTime||n.creationTime+n.expiresIn<e+qI}function mT(n){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},n),{authToken:e})}function gT(n){return n.requestStatus===1&&n.requestTime+ng<Date.now()}/**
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
 */async function _T(n){const e=n,{installationEntry:t,registrationPromise:r}=await Vu(e);return r?r.catch(console.error):Ou(e).catch(console.error),t.fid}/**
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
 */async function yT(n,e=!1){const t=n;return await vT(t),(await Ou(t,e)).token}async function vT(n){const{registrationPromise:e}=await Vu(n);e&&await e}/**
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
 */function wT(n){if(!n||!n.options)throw Lc("App Configuration");if(!n.name)throw Lc("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!n.options[t])throw Lc(t);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Lc(n){return Sr.create("missing-app-config-values",{valueName:n})}/**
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
 */const yg="installations",ET="installations-internal",AT=n=>{const e=n.getProvider("app").getImmediate(),t=wT(e),r=Vr(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},IT=n=>{const e=n.getProvider("app").getImmediate(),t=Vr(e,yg).getImmediate();return{getId:()=>_T(t),getToken:i=>yT(t,i)}};function TT(){rn(new jt(yg,AT,"PUBLIC")),rn(new jt(ET,IT,"PRIVATE"))}TT();Dt(tg,Du);Dt(tg,Du,"esm2017");/**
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
 */const va="analytics",bT="firebase_id",RT="origin",ST=60*1e3,PT="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",xu="https://www.googletagmanager.com/gtag/js";/**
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
 */const ut=new Sa("@firebase/analytics");/**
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
 */const CT={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},Rt=new Nr("analytics","Analytics",CT);/**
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
 */function kT(n){if(!n.startsWith(xu)){const e=Rt.create("invalid-gtag-resource",{gtagURL:n});return ut.warn(e.message),""}return n}function vg(n){return Promise.all(n.map(e=>e.catch(t=>t)))}function DT(n,e){let t;return window.trustedTypes&&(t=window.trustedTypes.createPolicy(n,e)),t}function NT(n,e){const t=DT("firebase-js-sdk-policy",{createScriptURL:kT}),r=document.createElement("script"),i=`${xu}?l=${n}&id=${e}`;r.src=t?t==null?void 0:t.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function VT(n){let e=[];return Array.isArray(window[n])?e=window[n]:window[n]=e,e}async function OT(n,e,t,r,i,s){const a=r[i];try{if(a)await e[a];else{const l=(await vg(t)).find(h=>h.measurementId===i);l&&await e[l.appId]}}catch(c){ut.error(c)}n("config",i,s)}async function xT(n,e,t,r,i){try{let s=[];if(i&&i.send_to){let a=i.send_to;Array.isArray(a)||(a=[a]);const c=await vg(t);for(const l of a){const h=c.find(m=>m.measurementId===l),f=h&&e[h.appId];if(f)s.push(f);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),n("event",r,i||{})}catch(s){ut.error(s)}}function MT(n,e,t,r){async function i(s,...a){try{if(s==="event"){const[c,l]=a;await xT(n,e,t,c,l)}else if(s==="config"){const[c,l]=a;await OT(n,e,t,r,c,l)}else if(s==="consent"){const[c,l]=a;n("consent",c,l)}else if(s==="get"){const[c,l,h]=a;n("get",c,l,h)}else if(s==="set"){const[c]=a;n("set",c)}else n(s,...a)}catch(c){ut.error(c)}}return i}function LT(n,e,t,r,i){let s=function(...a){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=MT(s,n,e,t),{gtagCore:s,wrappedGtag:window[i]}}function FT(n){const e=window.document.getElementsByTagName("script");for(const t of Object.values(e))if(t.src&&t.src.includes(xu)&&t.src.includes(n))return t;return null}/**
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
 */const UT=30,BT=1e3;class qT{constructor(e={},t=BT){this.throttleMetadata=e,this.intervalMillis=t}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,t){this.throttleMetadata[e]=t}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const wg=new qT;function jT(n){return new Headers({Accept:"application/json","x-goog-api-key":n})}async function zT(n){var e;const{appId:t,apiKey:r}=n,i={method:"GET",headers:jT(r)},s=PT.replace("{app-id}",t),a=await fetch(s,i);if(a.status!==200&&a.status!==304){let c="";try{const l=await a.json();!((e=l.error)===null||e===void 0)&&e.message&&(c=l.error.message)}catch{}throw Rt.create("config-fetch-failed",{httpStatus:a.status,responseMessage:c})}return a.json()}async function HT(n,e=wg,t){const{appId:r,apiKey:i,measurementId:s}=n.options;if(!r)throw Rt.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw Rt.create("no-api-key")}const a=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},c=new WT;return setTimeout(async()=>{c.abort()},ST),Eg({appId:r,apiKey:i,measurementId:s},a,c,e)}async function Eg(n,{throttleEndTimeMillis:e,backoffCount:t},r,i=wg){var s;const{appId:a,measurementId:c}=n;try{await KT(r,e)}catch(l){if(c)return ut.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${c} provided in the "measurementId" field in the local Firebase config. [${l==null?void 0:l.message}]`),{appId:a,measurementId:c};throw l}try{const l=await zT(n);return i.deleteThrottleMetadata(a),l}catch(l){const h=l;if(!GT(h)){if(i.deleteThrottleMetadata(a),c)return ut.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${c} provided in the "measurementId" field in the local Firebase config. [${h==null?void 0:h.message}]`),{appId:a,measurementId:c};throw l}const f=Number((s=h==null?void 0:h.customData)===null||s===void 0?void 0:s.httpStatus)===503?Sh(t,i.intervalMillis,UT):Sh(t,i.intervalMillis),m={throttleEndTimeMillis:Date.now()+f,backoffCount:t+1};return i.setThrottleMetadata(a,m),ut.debug(`Calling attemptFetch again in ${f} millis`),Eg(n,m,r,i)}}function KT(n,e){return new Promise((t,r)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(t,i);n.addEventListener(()=>{clearTimeout(s),r(Rt.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function GT(n){if(!(n instanceof Ht)||!n.customData)return!1;const e=Number(n.customData.httpStatus);return e===429||e===500||e===503||e===504}class WT{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function QT(n,e,t,r,i){if(i&&i.global){n("event",t,r);return}else{const s=await e,a=Object.assign(Object.assign({},r),{send_to:s});n("event",t,a)}}async function YT(n,e){const t=await n;window[`ga-disable-${t}`]=!e}/**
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
 */async function XT(){if(Rl())try{await Sl()}catch(n){return ut.warn(Rt.create("indexeddb-unavailable",{errorInfo:n==null?void 0:n.toString()}).message),!1}else return ut.warn(Rt.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function JT(n,e,t,r,i,s,a){var c;const l=HT(n);l.then(P=>{t[P.measurementId]=P.appId,n.options.measurementId&&P.measurementId!==n.options.measurementId&&ut.warn(`The measurement ID in the local Firebase config (${n.options.measurementId}) does not match the measurement ID fetched from the server (${P.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(P=>ut.error(P)),e.push(l);const h=XT().then(P=>{if(P)return r.getId()}),[f,m]=await Promise.all([l,h]);FT(s)||NT(s,f.measurementId),i("js",new Date);const g=(c=a==null?void 0:a.config)!==null&&c!==void 0?c:{};return g[RT]="firebase",g.update=!0,m!=null&&(g[bT]=m),i("config",f.measurementId,g),f.measurementId}/**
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
 */class ZT{constructor(e){this.app=e}_delete(){return delete oi[this.app.options.appId],Promise.resolve()}}let oi={},lf=[];const uf={};let Fc="dataLayer",$T="gtag",hf,Ag,df=!1;function eb(){const n=[];if(bl()&&n.push("This is a browser extension environment."),Ff()||n.push("Cookies are not available."),n.length>0){const e=n.map((r,i)=>`(${i+1}) ${r}`).join(" "),t=Rt.create("invalid-analytics-context",{errorInfo:e});ut.warn(t.message)}}function tb(n,e,t){eb();const r=n.options.appId;if(!r)throw Rt.create("no-app-id");if(!n.options.apiKey)if(n.options.measurementId)ut.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${n.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw Rt.create("no-api-key");if(oi[r]!=null)throw Rt.create("already-exists",{id:r});if(!df){VT(Fc);const{wrappedGtag:s,gtagCore:a}=LT(oi,lf,uf,Fc,$T);Ag=s,hf=a,df=!0}return oi[r]=JT(n,lf,uf,e,hf,Fc,t),new ZT(n)}function nb(n=Cl()){n=Ee(n);const e=Vr(n,va);return e.isInitialized()?e.getImmediate():rb(n)}function rb(n,e={}){const t=Vr(n,va);if(t.isInitialized()){const i=t.getImmediate();if(qn(e,t.getOptions()))return i;throw Rt.create("already-initialized")}return t.initialize({options:e})}async function ib(){if(bl()||!Ff()||!Rl())return!1;try{return await Sl()}catch{return!1}}function ff(n,e){n=Ee(n),YT(oi[n.app.options.appId],e).catch(t=>ut.error(t))}function Ig(n,e,t,r){n=Ee(n),QT(Ag,oi[n.app.options.appId],e,t,r).catch(i=>ut.error(i))}const pf="@firebase/analytics",mf="0.10.17";function sb(){rn(new jt(va,(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return tb(r,i,t)},"PUBLIC")),rn(new jt("analytics-internal",n,"PRIVATE")),Dt(pf,mf),Dt(pf,mf,"esm2017");function n(e){try{const t=e.getProvider(va).getImmediate();return{logEvent:(r,i,s)=>Ig(t,r,i,s)}}catch(t){throw Rt.create("interop-component-reg-failed",{reason:t})}}}sb();const ob={apiKey:"AIzaSyD-sM437iKLkppSH3LqoBIJk6sTsuTRWvI",authDomain:"tl-chess.firebaseapp.com",projectId:"tl-chess",storageBucket:"tl-chess.firebasestorage.app",messagingSenderId:"80372908391",appId:"1:80372908391:web:66d140e4d794abccfb6fc2",measurementId:"G-YEQMK3M8BT"},ss={bullet:{label:"Пуля · 1+0",base:6e4,increment:0},blitz:{label:"Блиц · 3+2",base:18e4,increment:2e3},rapid:{label:"Рапид · 10+0",base:6e5,increment:0},correspondence:{label:"Заочные · 1 день",base:864e5,increment:0}};function ab(n,e,t){const r=n-e,s=[500,640,760,849,909,949,969,983,990][Math.min(8,Math.floor((Math.abs(r)+50)/100))],a=r>=0?s:1e3-s,c=(n<700?60:30)*(t-a)/1e3,l=Math.sign(c)*Math.floor(Math.abs(c)+.5);return Math.max(0,Math.min(4e3,n+l))}const cb={"skin:classic":1,"skin:pixel":3,"skin:ornament":5,"skin:outline":2,"skin:graphite":4,"skin:amethyst":7,"trail:classic":1,"trail:soft":1,"trail:comet":4,"trail:spark":6,"trail:neon":8,"trail:ink":10,"win:glow":1,"win:stars":3,"win:royal":8,"loss:fade":1,"loss:rain":5,"loss:violet":9},wa={win:[{id:"glow",name:"Сияние"},{id:"stars",name:"Звёздный дождь"},{id:"royal",name:"Корона"}],loss:[{id:"fade",name:"Затухание"},{id:"rain",name:"Капли"},{id:"violet",name:"Фиолетовый свет"}]};function Tg(n=0){n=Number.isSafeInteger(n)&&n>0?n:0;const e=r=>12.5*r*(r+7);let t=Math.max(0,Math.floor((-7+Math.sqrt(49+4*n/12.5))/2));for(;e(t+1)<=n;)t++;for(;e(t)>n;)t--;return{level:t+1,within:n-e(t),needed:100+25*t,xp:n}}function El(n){return cb[n]||1}function _r(n,e){return Tg(e).level>=El(n)}function lb(n,e,t){return t===1e3?Math.max(0,e-n):0}function bg(n){const e=String(n||"").trim().replace(/^@/,"").toLowerCase();if(!/^[a-z0-9_]{3,20}$/.test(e))throw new Error("Юзернейм должен содержать 3–20 латинских букв, цифр или _.");return e}function $a(n){const e=String(n||"").trim();if(!e)return"";let t;try{t=new URL(e)}catch{throw new Error("Укажи прямую HTTPS-ссылку на изображение.")}if(e.length>1e3||t.protocol!=="https:"||t.username||t.password||t.port||!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(t.hostname)||/^(?:\d+\.)+\d+$/.test(t.hostname))throw new Error("Укажи прямую HTTPS-ссылку на изображение.");return t.href}function Rg(n){return n?new Promise((e,t)=>{const r=new Image;r.referrerPolicy="no-referrer";const i=a=>{clearTimeout(s),r.onload=null,r.onerror=null,a?e():t(new Error("По ссылке не удалось открыть изображение."))},s=setTimeout(()=>i(!1),1e4);r.onload=()=>i(r.naturalWidth>0&&r.naturalHeight>0),r.onerror=()=>i(!1),r.src=n}):Promise.resolve()}function gf(n){const e=new qt;for(const t of n)e.move({from:t.from,to:t.to,...t.promotion?{promotion:t.promotion}:{}});return Mu(e)}function Mu(n){return n.isCheckmate()?{outcome:n.turn()==="w"?"black":"white",reason:"checkmate"}:n.isDraw()?{outcome:"draw",reason:"draw"}:null}function ub(n){var e;return n.isCheck()&&((e=n.board().flat().find(t=>t&&t.type==="k"&&t.color===n.turn()))==null?void 0:e.square)||null}const mi="mCzn10QCDWcelEHGlqoIY5YnTcE2",Lu=jf(ob),Ct=T0(Lu),Wt=II(Lu),ft=(n,e)=>AI(Wt,n,e),st=()=>UI(),ei=n=>{var e;return Math.floor(((e=n==null?void 0:n.toMillis)==null?void 0:e.call(n))||0)},kt=n=>{throw Object.assign(new Error(n),{code:"app/error"})};function hb(){return[...crypto.getRandomValues(new Uint8Array(12))].map(n=>n.toString(16).padStart(2,"0")).join("")}function _f(n,e){const t=new qt,r=[];for(const c of e.moves){const l=t.move({from:c.from,to:c.to,...c.promotion?{promotion:c.promotion}:{}});r.push(l.san)}const i=Math.max(0,ei(e.turnAt)-ei(e.prevTurnAt)),s=e.moves.length?ss[e.mode].increment:0,a={white:e.whiteMs,black:e.blackMs};if(e.status==="active"&&e.moves.length){const c=e.turn==="w"?"black":"white";a[c]=Math.max(0,a[c]-i+s)}return{...e,id:n,fen:t.fen(),san:r,result:Mu(t),remaining:a,lastMoveAt:ei(e.turnAt),readyAtMs:ei(e.readyAt)}}function db(n){return{name:"Игрок "+n.slice(0,6),rating:n===mi?1500:700,games:0,wins:0,draws:0,losses:0,ratedAllowed:!0,lastRatedGame:"",xp:0}}function fb(){let n,e=!1;const t=new Promise(D=>{const b=Gh(Ct,B=>{b(),D(B)})});async function r(D){if(!D)return null;const b=ft("profiles",D.uid);return await xc(Wt,async B=>{(await B.get(b)).exists()||B.set(b,db(D.uid))}),{uid:D.uid,profile:(await Vo(b)).data()}}async function i(){return await t,Ct.currentUser||kt("Войди в профиль через Google или почту."),r(Ct.currentUser)}async function s(D,b,B){if(D==="logout")return await dw(Ct),null;let q;if(D==="google")try{q=await Nw(Ct,new Yt)}catch(K){if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes(K.code))return await Fw(Ct,new Yt),null;throw K}else D==="register"?q=await cw(Ct,b,B):q=await lw(Ct,b,B);return r(q.user)}async function a(D,b={}){const B=await i(),q=B.uid;if(D==="profile"){const W=bg(b.username),le=$a(b.avatarUrl);if(typeof b.name!="string"||b.name.length<3||b.name.length>20)throw new Error("Ник должен содержать 3–20 символов.");const z=ft("profiles",q),v=ft("handles",W);return await xc(Wt,async _=>{const y=await _.get(z);y.exists()||kt("Профиль не найден.");const E=y.data().username||"",I=await _.get(v),T=E&&E!==W?ft("handles",E):null,w=T?await _.get(T):null;if(I.exists()&&I.data().uid!==q)throw new Error("Этот юзернейм уже занят.");I.exists()||_.set(v,{uid:q}),T&&(w!=null&&w.exists())&&w.data().uid===q&&_.delete(T),_.update(z,{name:b.name,username:W,avatarUrl:le})}),(await Vo(z)).data()}if(D==="lobby")return(await Oc(ko(Co(Wt,"games"),Do("status","==","waiting"),Do("visibility","==","public"),No(50)))).docs.map(le=>({...le.data(),id:le.id})).filter(le=>le.white!==q);if(D==="create"){const W=hb(),le=b.mode||"blitz",z=b.rated!==!1;return ss[le]||kt("Неизвестный режим."),z&&!B.profile.ratedAllowed&&kt("Рейтинговые партии временно недоступны."),await OI(ft("games",W),{white:q,black:null,whiteName:B.profile.name,blackName:"",whiteRating:B.profile.rating,blackRating:0,status:"waiting",visibility:b.public?"public":"invite",mode:le,rated:z,moves:[],turn:"w",whiteMs:ss[le].base,blackMs:ss[le].base,turnAt:st(),prevTurnAt:st(),createdAt:st(),updatedAt:st(),readyAt:st(),readyWhite:!1,readyBlack:!1,drawOffer:"",claimBy:"",claimOutcome:"",outcome:"",reason:"",settled:!1}),{id:W}}const K=ft("games",b.id);if(D==="get"){const W=await Vo(K);return W.exists()||kt("Партия не найдена."),_f(W.id,W.data())}if(D==="report"){const W=of(Wt);W.update(K,{status:"review",updatedAt:st()}),W.set(ft("reports",b.id),{gameId:b.id,reporter:q,suspect:b.suspect,sampleCount:b.evidence.length,matchCount:b.evidence.length,evidence:b.evidence,createdAt:st(),status:"pending",kind:"engine-match"}),await W.commit();return}if(D.startsWith("admin_")){if(q!==mi&&kt("Нет доступа."),D==="admin_rating")return(!Number.isInteger(b.rating)||b.rating<0||b.rating>4e3)&&kt("Рейтинг должен быть от 0 до 4000."),rf(ft("profiles",b.uid),{rating:b.rating});if(D==="admin_restrict")return rf(ft("profiles",b.uid),{ratedAllowed:b.allowed});if(D==="admin_resolve"){const W=of(Wt);return W.update(K,b.void?{status:"cancelled",reason:"review-void",updatedAt:st()}:{status:"active",turnAt:st(),prevTurnAt:st(),updatedAt:st()}),W.update(ft("reports",b.id),{status:b.void?"void":"dismissed"}),W.commit()}}return xc(Wt,async W=>{const le=await W.get(K);le.exists()||kt("Партия не найдена.");const z=le.data(),v=z.white===q,_=I=>W.update(K,{...I,updatedAt:st()});if(D==="join"){(z.status!=="waiting"||v)&&kt("Комната уже занята."),_({black:q,blackName:B.profile.name,blackRating:B.profile.rating,status:"ready",readyAt:st()});return}if(D==="ready"){if(z.status!=="ready")return;const I=z.readyWhite||v,T=z.readyBlack||!v;_({readyWhite:I,readyBlack:T,status:I&&T?"active":"ready",...I&&T?{turnAt:st(),prevTurnAt:st()}:{}});return}if(D==="cancel"||D==="start_timeout"){_({status:"cancelled",reason:D==="cancel"?"cancelled":"start-timeout"});return}if(D==="move"){const I=new qt;for(const be of z.moves)I.move({from:be.from,to:be.to,...be.promotion?{promotion:be.promotion}:{}});const T=I.move(b.move);T||kt("Недопустимый ход.");const w=ei(z.turnAt)-ei(z.prevTurnAt),de=z.moves.length?ss[z.mode].increment:0;_({moves:[...z.moves,{from:T.from,to:T.to,promotion:T.promotion||""}],turn:z.turn==="w"?"b":"w",turnAt:st(),prevTurnAt:z.turnAt,drawOffer:"",...z.turn==="w"?{blackMs:z.blackMs-w+de}:{whiteMs:z.whiteMs-w+de}});return}if(D==="offer_draw"||D==="decline_draw"){_({drawOffer:D==="offer_draw"?q:""});return}if(D==="claim"){const I=gf(z.moves);if(z.status!=="active"||z.white!==q&&z.black!==q||!I||z.claimBy)return;_({claimBy:q,claimOutcome:I.outcome});return}let y,E;if(D==="resign")y=v?"black":"white",E="resignation";else if(D==="timeout")y=z.turn==="w"?"black":"white",E="timeout";else if(D==="accept_draw")y="draw",E="agreement";else if(D==="accept_claim"){const I=gf(z.moves);(!I||!z.claimBy||z.claimBy===q||I.outcome!==z.claimOutcome)&&kt("Результат партии не подтверждён."),y=I.outcome,E="claim"}else kt("Неизвестное действие.");if(z.rated){const I=ft("profiles",z.white),T=ft("profiles",z.black),[w,de]=await Promise.all([W.get(I),W.get(T)]),be=w.data(),Vt=de.data(),ye=y==="draw"?500:y==="white"?1e3:0;for(const[tt,Ae,wt,Ot]of[[I,be,ye,Vt.rating],[T,Vt,1e3-ye,be.rating]]){const Ue=ab(Ae.rating,Ot,wt);W.update(tt,{rating:Ue,xp:(Ae.xp||0)+lb(Ae.rating,Ue,wt),games:Ae.games+1,wins:Ae.wins+(wt===1e3?1:0),draws:Ae.draws+(wt===500?1:0),losses:Ae.losses+(wt===0?1:0),lastRatedGame:b.id})}}_({status:"finished",outcome:y,reason:E,settled:z.rated})})}async function c(D){if(!D)return null;const b=await Vo(ft("profiles",D));return b.exists()?b.data():null}function l(D,b,B){return sf(ft("games",D),{includeMetadataChanges:!0},q=>{if(!q.metadata.hasPendingWrites)try{q.exists()&&b(_f(D,q.data()))}catch(K){B==null||B(K)}},B)}function h(D,b){let B=()=>{},q=!1;return t.then(async()=>{if(!Ct.currentUser){b==null||b();return}q||(B=sf(ko(Co(Wt,"profiles"),DI("rating","desc"),No(50)),K=>D(K.docs.map(W=>W.data())),b))}).catch(b),()=>{q=!0,B()}}async function f(){return await i(),(await Oc(ko(Co(Wt,"games"),Do("status","==","active"),No(50)))).docs.map(b=>({...b.data(),id:b.id})).filter(b=>b.white!==Ct.currentUser.uid&&b.black!==Ct.currentUser.uid)}async function m(){return await i(),(await Oc(ko(Co(Wt,"reports"),Do("status","==","pending"),No(50)))).docs.map(b=>({...b.data(),id:b.id}))}function g(D){return Gh(Ct,async b=>{try{D(b?await r(b):null)}catch(B){D(null,B)}})}async function P(D){e=D,!D&&n&&ff(n,!1),D&&await ib()&&(n||(n=nb(Lu)),ff(n,e))}async function k(D){e&&n&&Ig(n,D)}return{signIn:i,login:s,onUser:g,request:a,publicProfile:c,watchGame:l,watchLeaderboard:h,reports:m,liveGames:f,analyticsConsent:P,metric:k}}function Sg(n,e=10,t){return new Promise((r,i)=>{if(t!=null&&t.aborted){i(new Error("Анализ остановлен."));return}const s=new Worker(new URL("./engine/stockfish-19-lite-single.js",document.baseURI));let a=!1,c=0;const l=(m,g)=>{a||(a=!0,clearTimeout(f),s.terminate(),t==null||t.removeEventListener("abort",h),m?i(m):r(g))},h=()=>l(new Error("Анализ остановлен.")),f=setTimeout(()=>l(new Error("Stockfish не ответил вовремя.")),45e3);t==null||t.addEventListener("abort",h,{once:!0}),s.onerror=()=>l(new Error("Не удалось загрузить Stockfish.")),s.onmessage=m=>{for(const g of String(m.data).split(`
`))c===0&&g==="uciok"?(c=1,s.postMessage("isready")):c===1&&g==="readyok"?(c=2,s.postMessage("position fen "+n),s.postMessage("go depth "+e)):c===2&&g.startsWith("bestmove ")&&l(null,g.split(" ")[1])},s.postMessage("uci")})}async function Pg(n,e,t=10,r){const i=new qt,s=[];for(let a=0;a<n.length&&s.length<t;a++){const c=n[a];if(i.turn()===e){const h=await Sg(i.fen(),8,r),f=c.from+c.to+(c.promotion||"");s.push({ply:a+1,played:f,best:h})}i.move({from:c.from,to:c.to,...c.promotion?{promotion:c.promotion}:{}})}return s}const gi=[{id:"brilliant",label:"Блестящий",symbol:"!!",color:"#1bbfae",image:null},{id:"great",label:"Отличный",symbol:"!",color:"#59b8e9",image:null},{id:"best",label:"Лучший",symbol:"★",color:"#78b84a",image:null},{id:"excellent",label:"Превосходный",symbol:"✦",color:"#84b957",image:null},{id:"good",label:"Хороший",symbol:"✓",color:"#81a969",image:null},{id:"book",label:"Теоретический",symbol:"▤",color:"#ad8861",image:null},{id:"inaccuracy",label:"Неточность",symbol:"?!",color:"#e5ae42",image:null},{id:"mistake",label:"Ошибка",symbol:"?",color:"#e88642",image:null},{id:"blunder",label:"Грубая ошибка",symbol:"??",color:"#dc5555",image:null},{id:"miss",label:"Упущенная возможность",symbol:"✕",color:"#dc5555",image:null},{id:"forced",label:"Вынужденный",symbol:"→",color:"#8d91a0",image:null},{id:"checkmate",label:"Мат",symbol:"#",color:"#dc5555",image:null},{id:"draw",label:"Ничья",symbol:"½",color:"#606171",image:null}],Uc={green:"#64bd54",orange:"#ed9c3c",red:"#e45d5d",blue:"#539ce5"};function Ea(n,e=!1){const t="abcdefgh".indexOf(n[0]),r=Number(n[1])-1;return{x:(e?7-t:t)*100+50,y:(e?r:7-r)*100+50}}function pb(n,e,t=!1){const r=Ea(n,t),i=Ea(e,t),s=i.x-r.x,a=i.y-r.y;if(!s&&!a)return"";const l=Math.abs(s)===200&&Math.abs(a)===100||Math.abs(s)===100&&Math.abs(a)===200?Math.abs(s)===200?{x:i.x,y:r.y}:{x:r.x,y:i.y}:null,h=l||r,f=Math.hypot(i.x-h.x,i.y-h.y),m={x:i.x-(i.x-h.x)/f*12,y:i.y-(i.y-h.y)/f*12};return"M "+r.x+" "+r.y+(l?" L "+l.x+" "+l.y:"")+" L "+m.x+" "+m.y}const mb="http://www.w3.org/2000/svg";function ln(n,e={}){const t=document.createElementNS(mb,n);for(const[r,i]of Object.entries(e))t.setAttribute(r,String(i));return t}function gb(n,e=!1){const t=Ea(n,e);return{x:t.x-29,y:t.y-29}}function _b({board:n,overlay:e,getContext:t,onChange:r}){let i=!1,s="green",a="arrow",c="best",l=null,h=null,f=null,m=!1;const g=new Map,P=new Map;function k(v){const _=n.getBoundingClientRect(),y=Math.floor((v.clientX-_.left)/_.width*8),E=Math.floor((v.clientY-_.top)/_.height*8);return y<0||y>7||E<0||E>7?null:t().flipped?"hgfedcba"[y]+String(E+1):"abcdefgh"[y]+String(8-E)}function D(v,_){const y=t().key;return v.has(y)||v.set(y,_()),v.get(y)}const b=()=>D(g,()=>[]),B=()=>D(P,()=>new Map);function q(v,_){if(!v||!_)return;const y=b(),E=y.findIndex(I=>I.from===v&&I.to===_&&I.color===s);E>=0?y.splice(E,1):y.push({from:v,to:_,color:s}),z()}function K(v){v&&(B().get(v)===c?B().delete(v):B().set(v,c),z())}function W(v,_,y=!1){const E=y?"#41d38a":Uc[v.color];if(v.from===v.to){const T=Ea(v.from,_);e.append(ln("rect",{x:T.x-47,y:T.y-47,width:94,height:94,rx:4,fill:E,opacity:.48}));return}const I=y?"arrow-engine":"arrow-"+v.color;e.append(ln("path",{d:pb(v.from,v.to,_),fill:"none",stroke:E,"stroke-width":y?14:18,"stroke-linecap":"round","stroke-linejoin":"round","marker-end":"url(#"+I+")",opacity:y?.95:.78}))}function le(v,_,y){const E=gi.find(de=>de.id===v);if(!E||!_)return;const{x:I,y:T}=gb(_,y),w=ln("g");if(E.image)w.append(ln("image",{href:E.image,x:I-22,y:T-22,width:44,height:44}));else{w.append(ln("circle",{cx:I,cy:T,r:18,fill:E.color,stroke:"#fff","stroke-width":2}));const de=ln("text",{x:I,y:T+6,"text-anchor":"middle",fill:"#fff","font-size":E.symbol.length>1?17:23,"font-weight":800,stroke:"none"});de.textContent=E.symbol,w.append(de)}e.append(w)}function z(){const v=t(),_=ln("defs");for(const[y,E]of[...Object.entries(Uc),["engine","#41d38a"]]){const I=ln("marker",{id:"arrow-"+y,viewBox:"0 0 12 12",refX:10,refY:6,markerWidth:3.2,markerHeight:3.2,orient:"auto",markerUnits:"strokeWidth"});I.append(ln("path",{d:"M 0 0 L 12 6 L 0 12 L 3 6 Z",fill:E})),_.append(I)}e.replaceChildren(_);for(const y of b())W(y,v.flipped);f&&W(f,v.flipped),v.hint&&/^[a-h][1-8][a-h][1-8]/.test(v.hint)&&W({from:v.hint.slice(0,2),to:v.hint.slice(2,4)},v.flipped,!0),v.mark&&v.last&&le(v.mark,v.last,v.flipped);for(const[y,E]of B())le(E,y,v.flipped)}return n.addEventListener("contextmenu",v=>v.preventDefault()),n.addEventListener("pointerdown",v=>{if(!i&&v.button!==2)return;const _=k(v);_&&(v.preventDefault(),h={sq:_,x:v.clientX,y:v.clientY,button:v.button},n.setPointerCapture(v.pointerId))}),n.addEventListener("pointermove",v=>{if(!h||a==="mark"&&h.button!==2)return;const _=k(v);_&&Math.hypot(v.clientX-h.x,v.clientY-h.y)>7&&(f={from:h.sq,to:_,color:s},z())}),n.addEventListener("pointerup",v=>{if(!h)return;const _=h,y=k(v);if(h=null,f=null,m=!0,setTimeout(()=>{m=!1},0),!y){z();return}if(a==="mark"&&_.button!==2){K(y),l=null;return}Math.hypot(v.clientX-_.x,v.clientY-_.y)>7||_.button===2?(q(_.sq,y),l=null):l?(q(l,y),l=null):(l=y,f={from:y,to:y,color:s},z())}),n.addEventListener("pointercancel",()=>{h=null,f=null,z()}),n.addEventListener("click",v=>{var _;if(m){v.preventDefault(),v.stopImmediatePropagation();return}if(i&&v.detail===0){const y=(_=v.target.closest("[data-square]"))==null?void 0:_.dataset.square;if(!y)return;if(v.preventDefault(),v.stopImmediatePropagation(),a==="mark"){K(y);return}l?(q(l,y),l=null,f=null,z()):(l=y,f={from:y,to:y,color:s},z())}},!0),{render:z,toggle(){return i=!i,l=null,f=null,n.classList.toggle("drawing",i),document.getElementById("draw-toggle").setAttribute("aria-pressed",String(i)),document.getElementById("draw-tools").hidden=!i,r==null||r(i),z(),i},color(v){Uc[v]&&(s=v,a="arrow",l=null,f=null,z())},mark(v){gi.some(_=>_.id===v)&&(c=v,a="mark",l=null,f=null,z())},clear(){g.delete(t().key),P.delete(t().key),l=null,f=null,z()}}}const yb="data:image/webp;base64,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",vb="data:image/webp;base64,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",wb="data:image/webp;base64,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",Eb="data:image/webp;base64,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",Ab="data:image/webp;base64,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",Ib="data:image/webp;base64,UklGRvINAABXRUJQVlA4WAoAAAAQAAAAXwAAXwAAQUxQSG8EAAABoEVtmyFJ+v74Y23btm3btm3btm3btq5s2za6eyr++L+Lyuqqyowz1xExARhZlKAxahARCRqjBimJaBT0UKJKEUQVAEafcfXdjr/45nsfeujeWy45frfVZxodAIJK04ICGGvZI+/5YpBdDn1571HLjw1AQ5NUgHE2vOYbVlorJTOzlFrGym+v3XhcQLQpQYAFzv2aJJNlZ5eeLZHkt+cvBEhoggRg5fuM9OTOHrunTNr9qwAh1E6BZR4hmZx99kTy0eUArVcImP460s1ZQzeSN8yIEGqkwC4/0o21NefPuwFaG8U095GJtU7kg9NB6yGKlb+kOWvuxq9Xg0oNJGBfY2IDE/1AiPRNBGfTMxuZnedDQp9E9Dqas6GeeGMU6YsEvZmJDU68LQbpgyiuYWKjE2+ASu8UZzCx4YnnQKVXit2YvGmeuBdijwKWHjJn491ayyH0RGSiz5lZwMyvJpHQC8UtTCyi8Q5oDxSb0lhI45bQroJM+K3nUmT/YRIJ3SjOpbGYxguhXQSZcyB7OTwPzSOhC9xCY0GNd2B4AfOOcC8JPS2AMBzFVTQW1Xg9dBgB0/xDL4vz3+kQOkUcSmNhjUdCO0HfZC5N5rsRUqVY3J3FdV8a2ulkpvIkntEJ4RVaeYxvKKQtYKYhenmcrdmqIrZhZoEzd0CsOp+pRImXQAGI4FlaiTJfErRhrB/oJXL+Mg4ECJi1Vao0FwKgWIWl4hrQtm2ZWWTjjohAxIFMZUo8FKO0Hc9WmVo8uepMpjIlnovYdm65LoS2nVOuC6pOY6tUZyG2HV2qFo+v2ptWpsT9qzallylzq7aApZ1eIqcvDwUEUw2Uamh6SNuon5Yp86vR2iC4n6lExochbREnlCnxFEQAUKxF9/K4c/2qgIn/ZIn492QIbRA8TCuP8QkIKiP2KdOBiFUBMwzQS+McmgWhCgEPu5XG/AkIOkZsxlyazK2hnQRjfsFclsyvx4Z0guJwWlmMR0MxzCCT/Oy5JNl/m0zCcKA4mlYS4/FQDDvIeN94Lkf27yaUMDwotqeVw7gzFF2Khmdppch8UVW6QcBc/2Uvg+eB+RDQvWJ/pjIkHgxFD0VxP1MJEh8WlV5AZOJPaM0zfjEpBL0NWOAvz03L/s8iUPRasU7KuVme8wZQ9D5iW+bcpJy5IyL6qdiFnpuTnbtD0V/FNi1aU4y2AxT9jljzd6ZmJP6xLiL6r5j/HZrXz43vLwhFHRUT3Upa3Yy8cxIo6qnArr8x5zrlzD/2ABR1lYDZHyAt1yUb+fCcCIIaK7DhW6TlOmQj39kYUNQ7CEbb4yPSk/fHk5Of7D0GJKD2Coy108skc8reG88pk3x1l7EBRRMlAmGVa34mSUvm7p3c3ZKR5C/XraZAFDRUIoAJN73yM2OlZzOz7Ky0z6/afCIAUdBg0QBgtPl3v/jZbwecHX3gu+cu2WOB0QEEFTRdVNE+xjSLr7P1rnvttdvW6ywx7ZhoVxWUUUJUdK0xCIoqIkFjpQYRwUgjAFZQOCBcCQAA8CsAnQEqYABgAD49HotEoiGhEcwGACADxLSAadrQEsAeQB1iHlAZqB/d+0T+n/i5+6vmJ+Z/sn4+fuDoDvsB99/Jzkz9S/qBfkH8h/wP5M/0X9wvbn2Ysx3qBesXyv/A/mj/lPRG1O+pD3AP47/JP85+aH9p9QDxN6AH8r/oX+a/xP7d/5j6U/4n/f/5z/Aftp7WfzT+1f7D/B/up9Af8Z/mH+K/sP7qf3v///+L7d/aB+xHse/qwvurEb7B5m/2D03CpUCLJ+3coTmYodTbN3esvHXqGyHjR8eprPNIgq21stXpe+OQKZvUGQnqAcbCggysg9TpDP8UiqoQB6+lGknt/JaQwUhIktEfKayEbv8UyjpVMV/ka2OOp3NMjxA8hcn/rupfZ1cFCcPJNkjf7XFdD/VEaC2vWuHmezHxp1H99OzOACGAuteugLw4virdDaShx1NjP/akqKvAF5qbLys2chn6fJ9AAP7/ycLn8b7F+efy03WT1GbhTgGZb7/TpNHoZVRapeF7U8zeP3/6SzrXelMxnuuuhTZ8LUGZXCvA+J7h+Pn25P/8J5WUlgYVJF7zPMmD/JHuTAbUbzBKvypjsZDykTNy3bBaeCQbk7K+SL3TrKbOrQfxNSEXNL4No5t3BQV/cU1JMZioboEpR1RvvYnUJRqIJ/03xwCT0ms6Dvbf743HHG7h+9OEX595JlmNSReyKgmwK9oxrhu9t1RtrB8uFPo0038SxrNye3OXuaZvQ8SmAW+fKFtSnVEGs6bOd743P4RgFWzp7CibwoxW//VD0I1EMki5VgWTMyng5YObi/mOWR9nUh9kokcqs3gZJe35+y6ICWQRGJruKpnpwUZjh9pV09h4k09RZC6Z2KqmVPzWrDN6MlYzvk32kcr7VMMy50UmLovfuskEzDuuym4FfQ6qzwGtf39y4kcRKaLn+baAoy5YifG4d93e0g8T0RedrPdtj1z32ZLrw2ticM+Rk85ju0NDxtSMhqNamEGea8YVWuO2Gu0zVrAxa4qw2Cew4PYcmrUkg+ou2wys8fxxLpnYcnjZ4ZhHpk2hsqCCRBqmtId49Aat1RM2j1VV/MGOzHSajJjBm3UE5Zpj+ODX9/bYF8S+Z5CVdq86y66f747S5CppYha0zJ1cOCZfPyfFGx/MmK93O6Ql/4HcxBxS9APWM4YOKdU4ejZsB//iAIPbr+XIGA4gYTqiGhgCPZQzm977xuuHeEt06MtS2oxxYf9alv0KgQwp13PraKfaz/v+fFT8bBuRHq+0eM5ih8HQJMT5vMXeW2S9w08TjOZAd1Nj5jiASeRSHn0F1t5BaAynaPAtHnQuZxgr43ALwTZ9/AIWLUIICzzngIlutxJ163wQiELJ7sQQmvzWckG7ySEoYPoXFCz8qWSE8FVUp6a/TZF1tKA1aky2UPJVVHqJzTU4WtSB3tWDXjyMk7G+Jp9TF6zs0P/2V5kYsH51NeeFH08rEH34XEydX3+0BVWfJ1kaVJBCAyCqDwJUX5kvJ15JEhNm2VwhXEYax7N0PzDvtfTwBlRMlrywf/k37r+UzR5YN0uZiWjejik+DTbZZEBa1WNlgXhVhoELP+a5z4XRl+hXgTdDGtuO75zDSqfNh+V+BdqoL5cj2mNvWO+9GR43bAcRI/FEPacAZTUxWY2CoQkuDkFcfuoWj4qRU79vvuV+1T2l8HqV1kQml4vqnSvxjSk5McGuIkVAnzqZTyy1w0PzrNyuzcs0SySkSLEc7XrbyPp2852MQorZESIh+cZkEEZ0z2l4fCjFv9qyP7x+oT4va71ssTMRUMtaiM1L5/zP7me0kk+z8H/Wqp5tJNxbUpI9IiljM6S8pQiDJ1/+nOoZG9im1+MR5uma4SD7I3h5SH/EiZOr/14Tw53JzCKh5bHAawmbwSvzmGi3g98olj+A0fKqNcFEVfDbh+p5+2f8gOu1beKL+/zsKuQG4BFVQVzXMKYmNDC2oft1mxSLyKvIL4kY172BqQ+6d0B3h6Y8c0xTiu6gSOyM4FaWCujuops5Mhhvwglgp/EDxmLoXS4LA9g8ej+OqfNyR8qqZNDSlc/3vLBSc3FVF/+FD9D4yow5YXOI/+l1W/uHEb1u0Da0rN/FvDRxU1h2n9Y733mFHUwQS5wfHTDTzdPYuvbGDia0pHP9fTne04OMt1OUorxP0LxB7I+59aTV1NgYqVUdmckm4ng50D2t+m3mWzlMxIyvw2k5/Rha9YkXvxoIdrP3ABvKsFeIIG+ny2Xmlgbu0X+HiI4KU8ZWRBXvf9BHWHpVr3P+MGfLsgUtzMjHlevAdPDdkLFxaifmCszYTU9r9uTx/98HvyjLurY+P6y94KuQcl8Ru+fNJe7sb0xCPliXVoOU7rIsCyOGP//B2yzUTGb+seeCmpyas1gEWBm7DMdkwZZ7WsWrzFv1VDTZWfIRGrRh7PhOdafhOUcvfWDaUKo1KNry/MmVZYnsASA/Xp3eRmECTxmWP7Jvg6aZjJdWIzxfzZ6U/sj6213lkYl8LTRda20U95XE/tgXcti9J4PjJB83BS/rdlxj7kpopBQQpfzDToBsRUtORdTYuk0J3GM3uZv37MK3fTo5nD6X/05vs2JHaswcl1QRo7pcpxp5QHELIz0HfdFj7Kz5ikvw2vFBopZ0v0LNCVhoYzF42B7heme+SY7WDC0Csi14SBB9J1lyT+BaCaZppg0vd+E23NS4dCGFJ3XCu3hhRy1G9NnbghbD3oLgCvKlDKtuQ/0OQfi/03BdVg3UosqAAdzGs1wVV3rXaUakSJnp9q1szV6tVvEZKVRxY48keD5+8fGXL4w/8tnHp9WrKlj2vDl5W/8vujaaTXNCJ1lk8Q7D1kxkEHsc2i3RfQoyP1y/ffbbNMHqKx//6bGZoQRii7To+aW0MFRgB1sFq8nCwtNxTrb5EIuwNS9S72Sl7tlQx0PUOwFjet25zt0Ct5A/CUhyd1tQLj+2NLhIkjirqAHfM5ItjKMvs5kCG7kyLNj0ADkon8FzLWchbmz22v+3kFkQH9+Je7nG/wFXwdkTSTjXUi7b10bR/D4lT7ykys5aD9kIEfKFzAV86sguRzdHTpTh1iQOxNY4L480N3eWk1nab/WYKoNyJnzUJ67UHF3Jtd/7832Cuy+QWl0Y61A3AJc/mtbKeaWIAAVD1tfwm9n3nt9AAAA=",Tb="data:image/webp;base64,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",bb="data:image/webp;base64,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",Rb="data:image/webp;base64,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",Sb="data:image/webp;base64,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",Pb="data:image/webp;base64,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",Cb=Object.assign({"../image/optimized/moves/Best_Default.webp":yb,"../image/optimized/moves/Blunder_Default.webp":vb,"../image/optimized/moves/Book_Default.webp":wb,"../image/optimized/moves/Brilliant_Default.webp":Eb,"../image/optimized/moves/Checkmate_Default.webp":Ab,"../image/optimized/moves/Draw_Default.webp":Ib,"../image/optimized/moves/Excellent_Default.webp":Tb,"../image/optimized/moves/Good_Default.webp":bb,"../image/optimized/moves/Great_Default.webp":Rb,"../image/optimized/moves/Inaccuracy_Default.webp":Sb,"../image/optimized/moves/Miss_Default.webp":Pb});for(const n of gi){const e=n.id[0].toUpperCase()+n.id.slice(1)+"_Default.webp";n.image=Cb["../image/optimized/moves/"+e]||null}const kb=""+new URL("Bishop_B_Skin_1-gFsZeJiu.webp",import.meta.url).href,Db=""+new URL("Bishop_B_default-CnYboUgS.webp",import.meta.url).href,Nb=""+new URL("Bishop_Skin_2-DlvUV2a-.webp",import.meta.url).href,Vb=""+new URL("Bishop_W_Skin_1-BBJQzXjs.webp",import.meta.url).href,Ob=""+new URL("Bishop_W_default-BEVxrcYc.webp",import.meta.url).href,xb=""+new URL("King_B_Skin_1-Zh29qY4E.webp",import.meta.url).href,Mb=""+new URL("King_B_default-B72hoTsQ.webp",import.meta.url).href,Lb=""+new URL("King_Skin_2-DB2Z0RJF.webp",import.meta.url).href,Fb=""+new URL("King_W_Skin_1-B0lN6lMl.webp",import.meta.url).href,Ub=""+new URL("King_W_default-C7tcoht0.webp",import.meta.url).href,Bb=""+new URL("Knight_B_Skin_1-2Oj5r1-D.webp",import.meta.url).href,qb=""+new URL("Knight_B_default-HhmG9X2Q.webp",import.meta.url).href,jb=""+new URL("Knight_Skin_2-DyvPOckU.webp",import.meta.url).href,zb=""+new URL("Knight_W_Skin_1-CShfmxz6.webp",import.meta.url).href,Hb=""+new URL("Knight_W_default-mQF2XDxD.webp",import.meta.url).href,Kb=""+new URL("Pawn_B_Skin_1-CbWKAlYd.webp",import.meta.url).href,Gb=""+new URL("Pawn_B_default-V-eA9vTX.webp",import.meta.url).href,Wb=""+new URL("Pawn_Skin_2-DjuVmaGK.webp",import.meta.url).href,Qb=""+new URL("Pawn_W_Skin_1-D1PaAEYg.webp",import.meta.url).href,Yb=""+new URL("Pawn_W_default-CZQvkNRh.webp",import.meta.url).href,Xb=""+new URL("Queen_B_Skin_1-d2Rc9bUN.webp",import.meta.url).href,Jb=""+new URL("Queen_B_default-BS1Sl_EH.webp",import.meta.url).href,Zb=""+new URL("Queen_Skin_2-Dp3-mWvk.webp",import.meta.url).href,$b=""+new URL("Queen_W_Skin_1-iuwVxPPZ.webp",import.meta.url).href,eR=""+new URL("Queen_W_default-hG9gQMIx.webp",import.meta.url).href,tR=""+new URL("Rook_B_Skin_1-CnBJnYnr.webp",import.meta.url).href,nR=""+new URL("Rook_B_default-DkzNlzfD.webp",import.meta.url).href,rR=""+new URL("Rook_Skin_2-BoiGMlGm.webp",import.meta.url).href,iR=""+new URL("Rook_W_Skin_1-DEDpw1QP.webp",import.meta.url).href,sR=""+new URL("Rook_W_default-DqLnaxdG.webp",import.meta.url).href;function oR(n,e,t){return n===t?e:"classic"}function aR(n,e,t=!1){return n?t||!e?null:n.white===e?"w":n.black===e?"b":null:"w"}const cR={k:"King",q:"Queen",r:"Rook",b:"Bishop",n:"Knight",p:"Pawn"},lR={w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}},Aa=[{id:"classic",name:"Классика"},{id:"pixel",name:"Пиксель"},{id:"ornament",name:"Орнамент"},{id:"outline",name:"Контур"},{id:"graphite",name:"Графит"},{id:"amethyst",name:"Аметист"}];function Cg(n){var e;return((e=Aa.find(t=>t.id===n))==null?void 0:e.name)||(n==="blue"?"Синий":n.replace(/[_-]/g," "))}const uR=Object.assign({"../image/optimized/pieces/Bishop_B_Skin_1.webp":kb,"../image/optimized/pieces/Bishop_B_default.webp":Db,"../image/optimized/pieces/Bishop_Skin_2.webp":Nb,"../image/optimized/pieces/Bishop_W_Skin_1.webp":Vb,"../image/optimized/pieces/Bishop_W_default.webp":Ob,"../image/optimized/pieces/King_B_Skin_1.webp":xb,"../image/optimized/pieces/King_B_default.webp":Mb,"../image/optimized/pieces/King_Skin_2.webp":Lb,"../image/optimized/pieces/King_W_Skin_1.webp":Fb,"../image/optimized/pieces/King_W_default.webp":Ub,"../image/optimized/pieces/Knight_B_Skin_1.webp":Bb,"../image/optimized/pieces/Knight_B_default.webp":qb,"../image/optimized/pieces/Knight_Skin_2.webp":jb,"../image/optimized/pieces/Knight_W_Skin_1.webp":zb,"../image/optimized/pieces/Knight_W_default.webp":Hb,"../image/optimized/pieces/Pawn_B_Skin_1.webp":Kb,"../image/optimized/pieces/Pawn_B_default.webp":Gb,"../image/optimized/pieces/Pawn_Skin_2.webp":Wb,"../image/optimized/pieces/Pawn_W_Skin_1.webp":Qb,"../image/optimized/pieces/Pawn_W_default.webp":Yb,"../image/optimized/pieces/Queen_B_Skin_1.webp":Xb,"../image/optimized/pieces/Queen_B_default.webp":Jb,"../image/optimized/pieces/Queen_Skin_2.webp":Zb,"../image/optimized/pieces/Queen_W_Skin_1.webp":$b,"../image/optimized/pieces/Queen_W_default.webp":eR,"../image/optimized/pieces/Rook_B_Skin_1.webp":tR,"../image/optimized/pieces/Rook_B_default.webp":nR,"../image/optimized/pieces/Rook_Skin_2.webp":rR,"../image/optimized/pieces/Rook_W_Skin_1.webp":iR,"../image/optimized/pieces/Rook_W_default.webp":sR}),kg=Object.assign({}),Al=Object.assign({});function hR(){const n=new Set(Aa.map(e=>e.id));for(const e of Object.keys(kg)){const t=e.split("/")[3];/^[a-z0-9_-]+$/.test(t)&&n.add(t)}return Object.keys(Al).some(e=>e.includes("_Skin_1."))&&n.add("blue"),[...n]}function yf(n,e,t){const r=cR[n],i=e==="w"?"white":"black",s="../image/optimized/pieces/"+r+"_",a=t==="classic"||["outline","graphite","amethyst"].includes(t)?(e==="w"?"W":"B")+"_default":t==="pixel"?(e==="w"?"W":"B")+"_Skin_1":t==="ornament"?"Skin_2":null,c=a&&uR[s+a+".webp"];if(c)return{url:c,blackFilter:!1,ornamentBlack:t==="ornament"&&e==="b"};for(const l of["png","webp","svg"]){const h=kg["../image/pieces/"+t+"/"+i+"/"+r+"."+l];if(h)return{url:h,blackFilter:!1}}if(t==="blue"&&e==="b")for(const l of["png","webp","svg"]){const h=Al["../image/"+r+"_Skin_1."+l];if(h)return{url:h,blackFilter:!1}}if(t==="classic")for(const l of["png","webp","svg"]){const h=Al["../image/"+r+"_default."+l];if(h)return{url:h,blackFilter:e==="b"}}return null}function ec(n,e="classic",t=null){const r=oR(n.color,e,t),i=Aa.some(c=>c.id===r),s=yf(n.type,n.color,r)||(r!=="classic"?yf(n.type,n.color,"classic"):null);if(s){const c=document.createElement("img");return c.src=s.url,c.alt="",c.draggable=!1,c.className="chess-piece"+(s.blackFilter?" classic-black":"")+(s.ornamentBlack?" ornament-black":"")+(i&&["outline","graphite","amethyst"].includes(r)?" art-style-"+r:""),c}const a=document.createElement("span");return a.className="chess-piece piece-glyph "+(n.color==="w"?"glyph-white":"glyph-black")+(r!=="classic"&&Aa.some(c=>c.id===r)?" glyph-style-"+r:""),a.textContent=lR[n.color][n.type]+"︎",a.setAttribute("aria-hidden","true"),a}const Il=[["lavender","Лаванда","#e0dced","#81799e"],["wood","Орех","#ead3ac","#99704c"],["forest","Лес","#e2e8c9","#648168"],["ocean","Океан","#d5e6ef","#527b99"],["sand","Песок","#f0dfbe","#b49164"],["slate","Сланец","#d9dfe4","#697887"],["rose","Роза","#eed9df","#a17589"],["mint","Мята","#d9eee3","#659889"],["cherry","Вишня","#efd5c8","#a35d59"],["ice","Лёд","#dbeaf0","#7499ad"],["olive","Олива","#e6e3bd","#818854"],["coffee","Кофе","#e4cdb5","#86634f"],["indigo","Индиго","#d9def2","#626eaa"],["pearl","Жемчуг","#ece8e0","#8a8581"],["plum","Слива","#e6d5e6","#916b96"],["copper","Медь","#f0d8bc","#ad7354"]].map(([n,e,t,r])=>({id:n,name:e,light:t,dark:r}));function Fu(n){return Il.find(e=>e.id===n)||Il[0]}function Uu(n,e){const t=Fu(e);return n.style.setProperty("--light",t.light),n.style.setProperty("--dark",t.dark),t}const Dg=[{id:"classic",name:"Классический",description:"Мягкое движение без следа"},{id:"soft",name:"Мягкий след",description:"Лёгкое свечение за фигурой"},{id:"comet",name:"Комета",description:"Яркий хвост с искрами"},{id:"spark",name:"Звёзды",description:"Рассыпающиеся звёздочки"},{id:"neon",name:"Неон",description:"Цветная световая полоса"},{id:"ink",name:"Чернила",description:"Тёмные плавные частицы"}];function Bu(n){return Dg.some(e=>e.id===n)?n:"soft"}function dR(n,e,t){return Array.from({length:t},(r,i)=>{const s=(i+1)/(t+1);return{x:n.x+(e.x-n.x)*s,y:n.y+(e.y-n.y)*s,t:s}})}function Ng(n,e,t,r,i=220){if(r=Bu(r),r==="classic"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!Element.prototype.animate)return;n.querySelectorAll(".move-trail").forEach(h=>h.remove());const s=document.createElement("div");s.className="move-trail trail-"+r,s.setAttribute("aria-hidden","true"),n.append(s);const a=Math.max(4,Math.min(18,n.getBoundingClientRect().width/48)),c=r==="neon"?12:r==="spark"?14:10,l=[];for(const[h,f]of dR(e,t,c).entries()){const m=document.createElement("i");m.className="trail-particle";const g=Math.sin(h*2.4)*a*(r==="spark"||r==="ink"?1.7:.45),P=t.x-e.x,k=t.y-e.y,D=Math.hypot(P,k)||1,b=f.x-k/D*g,B=f.y+P/D*g;m.style.left=b+"px",m.style.top=B+"px";const q=a*(.5+f.t*.7);m.style.width=q+"px",m.style.height=q+"px",r==="spark"&&(m.textContent="✦"),s.append(m);const K=m.animate([{opacity:0,transform:"translate(-50%,-50%) scale(.35)"},{opacity:.9,transform:"translate(-50%,-50%) scale(1)",offset:.22},{opacity:0,transform:"translate(-50%,-50%) scale(.15)"}],{duration:r==="ink"?430:330,delay:f.t*i,easing:"ease-out",fill:"both"});l.push(K.finished.catch(()=>{}))}Promise.all(l).then(()=>s.remove())}function vf(n,e){const t=n.getBoundingClientRect();return{x:e.left+e.width/2-t.left,y:e.top+e.height/2-t.top}}function Tl(n,e,t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!Element.prototype.animate)return;n.querySelectorAll(".result-fx").forEach(h=>h.remove());const r=document.createElement("div");r.className="result-fx result-"+t,r.setAttribute("aria-hidden","true"),n.append(r);const i=n.clientWidth,s=n.clientHeight,a=[],c=e==="win",l=t==="stars"||t==="rain"?28:t==="royal"?20:12;for(let h=0;h<l;h++){const f=document.createElement("i");f.className="result-particle",f.textContent=t==="royal"?"♛":t==="stars"?"✦":t==="rain"?"·":"";const m=h*73%101/100*i,g=h*37%71/100*s;f.style.left=m+"px",f.style.top=g+"px",r.append(f);const P=c?s*(.15+h%5*.045):s*.12,k=f.animate([{opacity:0,transform:"translateY(-15px) scale(.5)"},{opacity:.9,offset:.2},{opacity:0,transform:"translateY("+P+"px) rotate("+(h%2?1:-1)*80+"deg) scale(.4)"}],{duration:850+h%4*100,delay:h%6*45,easing:"ease-out",fill:"both"});a.push(k.finished.catch(()=>{}))}Promise.all(a).then(()=>r.remove())}function Wo(n,e=!0){if(!e)return;const t=window.AudioContext||window.webkitAudioContext;if(t)try{const r=Wo.context||(Wo.context=new t);r.state==="suspended"&&r.resume().catch(()=>{});const i=r.createOscillator(),s=r.createGain(),a=r.currentTime,c={move:[440,300],capture:[230,130],check:[650,420],end:[520,780]},[l,h]=c[n]||c.move;i.type="sine",i.frequency.setValueAtTime(l,a),i.frequency.exponentialRampToValueAtTime(h,a+.075),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(.045,a+.008),s.gain.exponentialRampToValueAtTime(1e-4,a+.1),i.connect(s),s.connect(r.destination),i.start(a),i.stop(a+.11)}catch{}}const A=n=>document.getElementById(n),ie=fb();let Yn=new qt,F=null,C=null,vt=null,ai,Je=null,gt=!1,Bc=!1,yr=localStorage.getItem("tl-server-metrics")==="yes",qc="",wf=-1,Ef="",jc="";const qu=hR();let nn=localStorage.getItem("tl-chess-my-skin")||localStorage.getItem("tl-chess-black-skin")||"classic";qu.includes(nn)||(nn="classic");const Vg=()=>aR(C,F==null?void 0:F.uid,!!C&&(se==null?void 0:se.id)===C.id);let Rs=Bu(localStorage.getItem("tl-chess-trail")),Ia=localStorage.getItem("tl-chess-win")||"glow",Ta=localStorage.getItem("tl-chess-loss")||"fade";const On=()=>{var n;return((n=F==null?void 0:F.profile)==null?void 0:n.xp)||0},fr={sound:localStorage.getItem("tl-chess-sound")!=="off",coords:localStorage.getItem("tl-chess-coords")!=="off",legal:localStorage.getItem("tl-chess-legal")!=="off"};let Af="play",ci=!1,Og,Ft,se=null;const os=new Map;let yt=null,zc="",If,Hc=!1;const _i=new Map;let Cr=!1,Dn,Er="",Tf=new Set,Kc=new Set;const bf=n=>n==="w"?"Белые":"Чёрные";function Mr(){return C?C.moves:Yn.history({verbose:!0})}function tc(){if(yt===null)return C?new qt(C.fen):Yn;const n=new qt;for(const e of Mr().slice(0,yt))n.move({from:e.from,to:e.to,...e.promotion?{promotion:e.promotion}:{}});return n}const xn=()=>(C==null?void 0:C.id)||"local";function dn(){return yt===null?Mr().length:yt}function Ss(){return(F==null?void 0:F.uid)===mi&&(!C||(se==null?void 0:se.id)===C.id&&C.white!==F.uid&&C.black!==F.uid)}const js=_b({board:A("board"),overlay:A("board-overlay"),getContext:()=>{const n=dn(),e=Mr()[n-1];return{key:xn()+":"+tc().fen(),flipped:gt,hint:Ss()?Er:"",mark:_i.get(xn()+":"+n),last:e==null?void 0:e.to}}}),fR=n=>{const e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS(e.namespaceURI,"use");return t.setAttribute("href","#i-"+n),e.append(t),e};function De(n=""){A("notice").textContent=n,A("notice").hidden=!n}function pR(n){const e=(n==null?void 0:n.code)||"";return e==="server/connection"?"Связь потеряна. Переподключаемся.":e==="server/unavailable"?"Сервер не подключён. Локальная тренировка доступна.":e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"Неверная почта или пароль.":e==="auth/email-already-in-use"?"Эта почта уже зарегистрирована.":e==="auth/unauthorized-domain"?"Вход через Google сейчас недоступен.":e==="auth/operation-not-allowed"?"Этот способ входа сейчас недоступен.":e==="auth/too-many-requests"?"Слишком много попыток. Попробуй позже.":e.includes("permission-denied")?"Нет доступа к партии. Проверь аккаунт и код.":e.includes("network")||e.includes("unavailable")||e.includes("internal")?"Сервер недоступен. Проверь подключение.":e.includes("not-found")?"Партия или серверная функция не найдена.":e.startsWith("server/")&&n.message?n.message:e.includes("/")?"Не удалось подключиться к онлайн сервису. Попробуй позже.":(n==null?void 0:n.message)||"Не удалось выполнить действие."}function Lr(n){De(pR(n))}async function Te(n){try{await n()}catch(e){Lr(e)}}function ju(n){yr&&ie.metric(n).catch(()=>{})}function er(n,e=!0){(!["play","leaders","profile","settings","admin"].includes(n)||n==="admin"&&(F==null?void 0:F.uid)!==mi)&&(n="play");const t=Af!==n;Af=n,t&&window.scrollTo(0,0),document.querySelectorAll(".view").forEach(r=>{r.hidden=r.id!==n+"-view"}),document.querySelectorAll("[data-view]").forEach(r=>{const i=r.dataset.view===n;r.classList.toggle("active",i),i?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}),n==="admin"&&Te(Wu),e&&location.hash!=="#"+n&&history.replaceState(null,"","#"+n)}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>er(n.dataset.view));document.querySelector(".brand").onclick=n=>{n.preventDefault(),er("play")};window.addEventListener("hashchange",()=>er(location.hash.slice(1),!1));let Ar=Fu(localStorage.getItem("tl-chess-board")).id;Uu(document.querySelector(".board-frame"),Ar);function Qo(){const n=A("appearance-board");Uu(n,Ar);const e=document.createDocumentFragment();for(const[t,r]of new qt().board().entries())for(const[i,s]of r.entries()){const a=document.createElement("div");a.className="preview-cell "+((t+i)%2?"preview-dark":"preview-light"),s&&a.append(ec(s,nn,"w")),e.append(a)}n.replaceChildren(e),A("preview-label").textContent=Fu(Ar).name+" · "+Cg(nn);for(const t of A("board-themes").children)t.setAttribute("aria-pressed",String(t.dataset.id===Ar));for(const t of A("piece-skins").children)t.setAttribute("aria-pressed",String(t.dataset.id===nn))}function Rf(n,e,t){const r=document.createElement("button");r.type="button",r.className="theme-choice",r.dataset.id=n;const i=document.createElement("span");i.className="choice-title",i.textContent=e;const s=document.createElement("span");return s.className="choice-tick",s.textContent="✓",s.setAttribute("aria-hidden","true"),r.append(t,i,s),r}function mR(){const n=A("board-themes"),e=A("piece-skins");for(const t of Il){const r=document.createElement("span");r.className="board-swatch",r.style.setProperty("--sw-light",t.light),r.style.setProperty("--sw-dark",t.dark),r.setAttribute("aria-hidden","true");const i=Rf(t.id,t.name,r);i.onclick=()=>{Ar=t.id,localStorage.setItem("tl-chess-board",Ar),Uu(document.querySelector(".board-frame"),Ar),Qo()},n.append(i)}for(const t of qu){const r=document.createElement("span");r.className="piece-swatch",r.setAttribute("aria-hidden","true");for(const s of["r","n","q"]){const a=document.createElement("span");a.className="sample-piece",a.append(ec({type:s,color:"w"},t,"w")),r.append(a)}const i=Rf(t,Cg(t),r);i.onclick=()=>{_r("skin:"+t,On())&&(nn=t,localStorage.setItem("tl-chess-my-skin",nn),Qo(),et())},e.append(i)}Qo()}function zu(){const n=localStorage.getItem("tl-chess-my-skin")||"classic";nn=qu.includes(n)&&_r("skin:"+n,On())?n:"classic";const e=Bu(localStorage.getItem("tl-chess-trail"));Rs=_r("trail:"+e,On())?e:"soft";const t=localStorage.getItem("tl-chess-win")||"glow",r=localStorage.getItem("tl-chess-loss")||"fade";Ia=wa.win.some(i=>i.id===t)&&_r("win:"+t,On())?t:"glow",Ta=wa.loss.some(i=>i.id===r)&&_r("loss:"+r,On())?r:"fade"}function xg(){const n=A("effect-demo"),e=A("demo-piece"),t=n.getBoundingClientRect(),r={x:t.width*.1,y:t.height/2},i={x:t.width*.9,y:t.height/2};e.getAnimations().forEach(s=>s.cancel()),!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(Ng(n,r,i,Rs,550),e.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(calc(-50% + "+(i.x-r.x)+"px),-50%)"}],{duration:550,easing:"linear"}))}function nc(){var e;for(const t of A("piece-skins").children){const r="skin:"+t.dataset.id,i=!_r(r,On());if(t.disabled=i,t.classList.toggle("locked",i),(e=t.querySelector(".reward-lock"))==null||e.remove(),i){const s=document.createElement("span");s.className="reward-lock",s.textContent="Уровень "+El(r),t.append(s)}}Qo();function n(t,r,i,s,a){const c=A(t);c.replaceChildren();for(const l of r){const h=i+":"+l.id,f=!_r(h,On()),m=document.createElement("button");m.className="effect-choice"+(f?" locked":""),m.disabled=f,m.setAttribute("aria-pressed",String(s===l.id));const g=document.createElement("strong");g.textContent=l.name,m.append(g);const P=document.createElement("small");P.textContent=f?"Уровень "+El(h):l.description||"Доступно",m.append(P),m.onclick=()=>{a(l.id),nc()},c.append(m)}}n("trail-options",Dg,"trail",Rs,t=>{Rs=t,localStorage.setItem("tl-chess-trail",t),xg()}),n("win-options",wa.win,"win",Ia,t=>{Ia=t,localStorage.setItem("tl-chess-win",t),Tl(A("effect-demo"),"win",t)}),n("loss-options",wa.loss,"loss",Ta,t=>{Ta=t,localStorage.setItem("tl-chess-loss",t),Tl(A("effect-demo"),"loss",t)})}function gR(){const n=A("move-tool-marks");for(const e of gi){const t=document.createElement("button");t.className="mark-tool",t.setAttribute("aria-pressed","false");const r=document.createElement("span");if(r.className="classification-badge",r.style.background=e.color,e.image){const s=document.createElement("img");s.src=e.image,s.alt="",r.append(s)}else r.textContent=e.symbol;const i=document.createElement("span");i.textContent=e.label,t.append(r,i),t.onclick=()=>{js.mark(e.id);for(const s of n.children)s.setAttribute("aria-pressed",String(s===t));document.querySelectorAll("[data-color]").forEach(s=>{s.classList.remove("active"),s.setAttribute("aria-pressed","false")})},n.append(t)}}A("replay-effect").onclick=xg;function _R(){for(const n of["sound","coords","legal"]){const e=A(n+"-setting");e.checked=fr[n],e.onchange=()=>{fr[n]=e.checked,localStorage.setItem("tl-chess-"+n,e.checked?"on":"off"),et()}}}A("pgn-open").onclick=()=>{A("pgn-message").textContent="",A("pgn-text").value="",A("pgn-import").disabled=!!C,A("pgn-dialog").showModal()};A("pgn-close").onclick=()=>A("pgn-dialog").close();A("pgn-export").onclick=()=>{const n=new qt;for(const e of Mr())n.move({from:e.from,to:e.to,...e.promotion?{promotion:e.promotion}:{}});n.header("White",(C==null?void 0:C.whiteName)||"Белые","Black",(C==null?void 0:C.blackName)||"Чёрные"),A("pgn-text").value=n.pgn(),A("pgn-message").textContent="PGN готов."};A("pgn-copy").onclick=async()=>{try{await navigator.clipboard.writeText(A("pgn-text").value),A("pgn-message").textContent="Скопировано."}catch{A("pgn-text").select(),A("pgn-message").textContent="Выделено. Скопируй текст вручную."}};A("pgn-import").onclick=()=>{if(!C)try{const n=new qt;if(n.loadPgn(A("pgn-text").value),!n.history().length)throw Error("empty");if(Yn.history().length&&!confirm("Заменить текущую тренировку?"))return;Yn=n,yt=null,Je=null,wn(),A("pgn-dialog").close(),et()}catch{A("pgn-message").textContent="Не удалось прочитать PGN."}};function Sf(n,e){const t=document.createElement("span");return t.className="coord "+e,t.textContent=n,t.setAttribute("aria-hidden","true"),t}function et(){var y,E,I,T;const n=tc(),e=A("board"),t=gt?"hgfedcba":"abcdefgh",r=gt?"12345678":"87654321",i=yt!==null||C&&C.result?!1:C?C.status==="active"&&C.id!==(se==null?void 0:se.id)&&C[n.turn()==="w"?"white":"black"]===(F==null?void 0:F.uid):!n.isGameOver(),s=ub(n),a=yt===null?C?C.result:Mu(n):null,c=Je&&i?n.moves({square:Je,verbose:!0}):[],l=s&&i&&!Je&&!a?n.moves({verbose:!0}):[],h=Mr()[dn()-1],f=(E=(y=document.activeElement)==null?void 0:y.dataset)==null?void 0:E.square,m=h&&((I=e.querySelector('[data-square="'+h.from+'"]'))==null?void 0:I.getBoundingClientRect()),g=n.fen(),P=qc&&qc!==g&&m&&Ef===xn()&&dn()===wf+1&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches,k=document.createDocumentFragment();for(const[w,de]of[...r].entries())for(const[be,Vt]of[...t].entries()){const ye=Vt+de,tt=n.get(ye),Ae=document.createElement("button"),wt=("abcdefgh".indexOf(Vt)+Number(de))%2===1,Ot=c.find(me=>me.to===ye),Ue=l.find(me=>me.to===ye);Ae.className="square "+(wt?"dark":"light")+(s===ye?" checked-king":"")+(l.some(me=>me.from===ye)?" escape-source":"")+(Ue?" escape-target":"")+(Ue!=null&&Ue.captured?" escape-capture":"")+(Je===ye?" selected":"")+(h&&(h.from===ye||h.to===ye)?" last":"")+(Er&&(Er.slice(0,2)===ye||Er.slice(2,4)===ye)?" hint-square":"")+(Ot&&fr.legal?" target":"")+(Ot!=null&&Ot.captured&&fr.legal?" capture":""),Ae.setAttribute("aria-label",ye+(tt?" "+bf(tt.color)+" "+tt.type:"")),Ae.setAttribute("aria-pressed",String(Je===ye)),Ae.dataset.square=ye,Ae.onkeydown=me=>{var Pt;const tr={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[me.key];if(!tr)return;me.preventDefault();const St=be+tr[0],nr=w+tr[1];St>=0&&St<8&&nr>=0&&nr<8&&((Pt=e.children[nr*8+St])==null||Pt.focus())},tt&&Ae.append(ec(tt,nn,Vg())),fr.coords&&be===0&&Ae.append(Sf(de,"rank")),fr.coords&&w===7&&Ae.append(Sf(Vt,"file")),Ae.onclick=()=>Te(()=>vR(ye,tt,Ot,i)),k.append(Ae)}if(e.replaceChildren(k),P){const w=e.querySelector('[data-square="'+h.to+'"] .chess-piece');if(w){const de=w.getBoundingClientRect(),be=document.querySelector(".board-stage");Wo(a?"end":s?"check":h!=null&&h.captured?"capture":"move",fr.sound),Ng(be,vf(be,m),vf(be,de),Rs,220),w.animate([{transform:"translate("+(m.left-de.left)+"px,"+(m.top-de.top)+"px)"},{transform:"translate(0,0)"}],{duration:220,easing:"cubic-bezier(.2,.75,.25,1)"})}}qc=g,wf=dn(),Ef=xn(),js.render(),f&&((T=e.querySelector('[data-square="'+f+'"]'))==null||T.focus({preventScroll:!0}));const D=n.turn(),b=!!a||(C==null?void 0:C.status)==="finished",B=(C==null?void 0:C.status)==="waiting";A("accept-claim").hidden=!0,A("mode-badge").lastChild.textContent=C?" Онлайн":" Тренировка";const q=w=>(C==null?void 0:C[w==="w"?"whiteName":"blackName"])||bf(w);A("top-name").textContent=q(gt?"w":"b"),A("bottom-name").textContent=q(gt?"b":"w"),Hu();const K=(a==null?void 0:a.outcome)||(C==null?void 0:C.outcome),W=K==="draw"?"Ничья":K==="white"?"Победили белые":K==="black"?"Победили чёрные":"Партия завершена";A("status").textContent=(C==null?void 0:C.status)==="review"?"На проверке":(C==null?void 0:C.status)==="ready"?"Ожидание готовности":(C==null?void 0:C.status)==="cancelled"?"Комната закрыта":B?"Ожидание соперника":b?W:s?"Шах":"Ход "+(D==="w"?"белых":"чёрных"),A("status-detail").textContent=b?(a==null?void 0:a.reason)==="checkmate"?"Мат":"Игра окончена":s?"Король под боем":B?"Отправь ссылку сопернику":(C==null?void 0:C.status)==="ready"?"Подтверди готовность":(C==null?void 0:C.status)==="review"?"Партия приостановлена":Je?"Выбери поле для хода":"",A("turn-indicator").classList.toggle("black",D==="b"),A("turn-indicator").classList.toggle("in-check",!!s&&!b);const le=b?(a==null?void 0:a.reason)==="checkmate"?"Мат · "+W:W:s&&(!C||C.status==="active")?"Шах":"",z=C&&F&&[C.white,C.black].includes(F.uid),v=b&&z&&K&&K!=="draw"?(C[K]===F.uid?"Победа":"Поражение")+((a==null?void 0:a.reason)==="checkmate"?" · Мат":""):le;if(AR(v,xn()+":"+n.fen()+":"+v,b),b&&yt===null&&K&&K!=="draw"&&(!C||z)){const w=C?C[K]===(F==null?void 0:F.uid):K==="white",de=xn()+":"+n.fen()+":"+K;de!==jc&&(!C||(se==null?void 0:se.id)!==C.id)&&(jc=de,Tl(document.querySelector(".board-stage"),w?"win":"loss",w?Ia:Ta))}else b||(jc="");A("resign").hidden=!C||C.status!=="active"||b||(se==null?void 0:se.id)===C.id,A("cancel-room").hidden=!(B&&C.white===(F==null?void 0:F.uid)),A("draw-controls").hidden=(C==null?void 0:C.status)!=="active"||b||(se==null?void 0:se.id)===(C==null?void 0:C.id);const _=!!(C!=null&&C.drawOffer)&&C.drawOffer!==(F==null?void 0:F.uid);A("offer-draw").hidden=_,A("offer-draw").disabled=!!(C!=null&&C.drawOffer),A("offer-draw").textContent=(C==null?void 0:C.drawOffer)===(F==null?void 0:F.uid)&&(C!=null&&C.drawOffer)?"Ничья предложена":"Предложить ничью",A("accept-draw").hidden=!_,A("decline-draw").hidden=!_,A("ready-box").hidden=(C==null?void 0:C.status)!=="ready",(C==null?void 0:C.status)==="ready"&&(A("actions-section").open=!0),A("ready-btn").disabled=!!C&&(C.white===(F==null?void 0:F.uid)?C.readyWhite:C.readyBlack),A("engine-box").hidden=!Ss(),A("online-open").hidden=!!C&&!ci&&C.status!=="waiting",A("search-shortcut").hidden=!ci,A("search-shortcut").onclick=()=>A("online-dialog").showModal(),A("reset").hidden=!!C,!Ss()&&Cr&&wn(),A("reset").hidden=!!C,A("local-mode").hidden=!C,A("resume").hidden=!!C||!localStorage.getItem("tl-chess-last-game"),Mg(),wR()}function Ps(n,e){if(n.dataset.avatarUrl===String(e||"")||(n.dataset.avatarUrl=String(e||""),n.replaceChildren(fR("user")),!e))return;let t;try{t=$a(e)}catch{return}const r=document.createElement("img");r.alt="",r.referrerPolicy="no-referrer",r.decoding="async",r.onload=()=>{n.dataset.avatarUrl===e&&n.replaceChildren(r)},r.onerror=()=>{},r.src=t}function Hu(){for(const[n,e]of[["top",gt?"w":"b"],["bottom",gt?"b":"w"]]){const t=C==null?void 0:C[e==="w"?"white":"black"],r=t&&t===(F==null?void 0:F.uid)?F.profile:os.get(t),i=!!t&&t===(F==null?void 0:F.uid);A(n+"-role").textContent=C?(r!=null&&r.username?"@"+r.username+" · ":"")+(i?"Ты":(se==null?void 0:se.id)===C.id?"Наблюдение":"Соперник"):"Локальная игра",A(n+"-time").hidden=!C,Ps(A(n+"-avatar"),r==null?void 0:r.avatarUrl)}}function Pf(n){for(const e of[n.white,n.black])!e||e===(F==null?void 0:F.uid)||os.has(e)||(os.set(e,null),ie.publicProfile(e).then(t=>{os.set(e,t),Hu()}).catch(()=>os.delete(e)))}function yR(n){const e=A("promotion"),t=A("promotion-options");return t.replaceChildren(),new Promise(r=>{let i=null;for(const s of["q","r","b","n"]){const a=document.createElement("button");a.setAttribute("aria-label",{q:"Ферзь",r:"Ладья",b:"Слон",n:"Конь"}[s]),a.append(ec({color:n,type:s},nn,Vg())),a.onclick=()=>{i=s,e.close()},t.append(a)}A("cancel-promotion").onclick=()=>e.close(),e.addEventListener("close",()=>r(i),{once:!0}),e.showModal()})}async function vR(n,e,t,r){if(!r||Bc)return;const i=tc();if(Je&&t){const s=Je;let a;if(t.promotion&&(a=await yR(i.turn()),!a))return;const c={from:s,to:n,...a?{promotion:a}:{}};if(Je=null,C){Bc=!0;try{await ie.request("move",{id:vt,move:c}),De()}finally{Bc=!1}}else Yn.move(c),et(),ic()}else Je=(e==null?void 0:e.color)===i.turn()?n:null,et()}function wR(){const n=C?C.san:Yn.history();A("move-count").textContent=n.length;const e=dn(),t=A("move-list");if(t.replaceChildren(),A("ply-label").textContent=e+" / "+n.length,A("prev-ply").disabled=e===0,A("next-ply").disabled=e>=n.length,A("live-ply").disabled=yt===null,A("classify-move").disabled=e===0,!n.length){const r=document.createElement("p");r.className="muted",r.textContent="Ходы появятся после первого хода.",t.append(r)}for(let r=0;r<n.length;r+=2){const i=document.createElement("div");i.className="move-row";const s=document.createElement("span");s.textContent=r/2+1+".",i.append(s);for(let a=r;a<Math.min(r+2,n.length);a++){const c=document.createElement("button");c.className="move-choice"+(e===a+1?" current":"");const l=gi.find(h=>h.id===_i.get(xn()+":"+(a+1)));c.textContent=n[a]+(l?" "+l.symbol:""),c.onclick=()=>rc(a+1),i.append(c)}t.append(i)}}function rc(n){const e=Mr().length;n=Math.max(0,Math.min(e,n)),yt=n===e?null:n,Je=null,Er="",et(),Cr&&ic()}A("prev-ply").onclick=()=>rc(dn()-1);A("next-ply").onclick=()=>rc(dn()+1);A("live-ply").onclick=()=>rc(Mr().length);A("classify-move").onclick=()=>{if(!dn())return;const n=A("classification-options");n.replaceChildren();const e=(t,r)=>{const i=document.createElement("button");i.className="classification-option";const s=document.createElement("span");if(s.className="classification-badge",r!=null&&r.image){const c=document.createElement("img");c.src=r.image,c.alt="",s.append(c)}else s.textContent=(r==null?void 0:r.symbol)||"×";s.style.background=(r==null?void 0:r.color)||"#55536b";const a=document.createElement("span");a.textContent=t,i.append(s,a),i.onclick=()=>{const c=xn()+":"+dn();r?_i.set(c,r.id):_i.delete(c),A("classify-dialog").close(),et()},n.append(i)};gi.forEach(t=>e(t.label,t)),e("Без отметки",null),A("classify-dialog").showModal()};A("close-classify").onclick=()=>A("classify-dialog").close();A("draw-toggle").onclick=()=>js.toggle();document.querySelectorAll("[data-color]").forEach(n=>n.onclick=()=>{js.color(n.dataset.color);for(const e of A("move-tool-marks").children)e.setAttribute("aria-pressed","false");document.querySelectorAll("[data-color]").forEach(e=>{e.classList.toggle("active",e===n),e.setAttribute("aria-pressed",String(e===n))})});A("clear-arrows").onclick=()=>js.clear();A("online-open").onclick=()=>A("online-dialog").showModal();A("close-online").onclick=()=>A("online-dialog").close();function Mg(){if(!C)return;const n={...C.remaining},e=C.turn==="w"?"white":"black";C.status==="active"&&(n[e]=Math.max(0,n[e]-Math.max(0,Date.now()-C.lastMoveAt)));const t=r=>{const i=Math.ceil(r/1e3);return i>=86400?Math.floor(i/86400)+"д "+Math.floor(i%86400/3600)+"ч":Math.floor(i/60)+":"+String(i%60).padStart(2,"0")};for(const[r,i]of[["top",gt?"white":"black"],["bottom",gt?"black":"white"]])A(r+"-time").textContent=t(n[i]),A(r+"-time").classList.toggle("running",C.status==="active"&&i===e)}setInterval(Mg,500);setInterval(()=>{if((C==null?void 0:C.status)==="ready"){const n=Math.max(0,Math.ceil((C.readyAtMs+1e4-Date.now())/1e3));A("ready-count").textContent="Осталось "+n+" с",!n&&(se==null?void 0:se.id)!==C.id&&ie.request("start_timeout",{id:vt}).catch(()=>{})}if((C==null?void 0:C.status)==="active"&&!C.result&&(se==null?void 0:se.id)!==C.id){const n=C.turn==="w"?"white":"black";Date.now()-C.lastMoveAt>=C.remaining[n]&&ie.request("timeout",{id:vt}).catch(()=>{})}},5e3);A("local-mode").onclick=()=>{ai&&ai(),se=null,yt=null,wn(),ai=null,C=null,vt=null,gt=!1,Je=null,A("invite").hidden=!0,De(),et()};A("resume").onclick=()=>kr(async()=>{const n=localStorage.getItem("tl-chess-last-game"),e=await ie.request("get",{id:n});Dr(n,e)});A("flip").onclick=()=>{gt=!gt,Je=null,et()};A("reset").onclick=()=>{if(!(Yn.history().length&&!confirm("Начать тренировку заново?"))){Yn=new qt,Je=null,yt=null;for(const n of _i.keys())n.startsWith("local:")&&_i.delete(n);wn(),De(),et()}};async function ER(){return F=await ie.signIn(),A("connection").textContent="В сети",A("connection-dot").classList.add("online"),F}async function kr(n){De();try{await ER(),await n()}catch(e){F||(A("online-dialog").open&&A("online-dialog").close(),er("profile")),Lr(e)}}function Dr(n,e=null){ai&&ai(),vt!==n&&(A("invite").hidden=!0),vt=n,C=e,Je=null,yt=null,A("online-dialog").open&&A("online-dialog").close(),gt=!!F&&(e==null?void 0:e.black)===F.uid,localStorage.setItem("tl-chess-last-game",n),A("game-id").value=n,C&&(Pf(C),et()),ai=ie.watchGame(n,t=>{if(!t){De("Партия не найдена.");return}const r=!C;C=t,Je=null,Pf(t),r&&(gt=!!F&&t.black===F.uid),et(),t.status==="finished"&&F&&[t.white,t.black].includes(F.uid)&&ie.signIn().then(i=>{(F==null?void 0:F.uid)===i.uid&&(F=i,zu(),nc(),Ku())}).catch(()=>{}),t.status==="active"&&(se==null?void 0:se.id)!==t.id&&(TR(t),t.result&&Te(()=>Ug(t))),Cr&&(se==null?void 0:se.id)===t.id&&ic()},Lr),er("play")}async function Lg(n){const{id:e}=await ie.request("create",{public:n,mode:A("mode").value,rated:A("rated").checked}),t=await ie.request("get",{id:e});Dr(e,t);const r=new URL(location.href);r.hash="",r.search="",r.searchParams.set("game",e);const i=document.createElement("a");i.href=r.href,i.textContent="Ссылка на партию",A("invite").replaceChildren(i,document.createTextNode(" · "+e)),A("invite").hidden=!1,A("actions-section").open=!0,ju("game_created")}A("create").onclick=()=>kr(()=>Lg(!1));A("public").onclick=()=>kr(()=>Lg(!0));async function Fg(n){await ie.request("join",{id:n});const e=await ie.request("get",{id:n});Dr(n,e),De(),ju("game_joined")}A("join-form").onsubmit=n=>{n.preventDefault(),kr(()=>Fg(A("game-id").value.trim()))};A("lobby").onclick=()=>kr(async()=>{const n=await ie.request("lobby");if(A("rooms").replaceChildren(),!n.length){const e=document.createElement("p");e.className="muted",e.textContent="Открытых комнат пока нет.",A("rooms").append(e)}for(const e of n){const t=document.createElement("button");t.className="secondary",t.textContent="Войти · "+e.id.slice(0,8),t.onclick=()=>kr(()=>Fg(e.id)),A("rooms").append(t)}});A("cancel-room").onclick=()=>Te(async()=>{vt&&confirm("Закрыть комнату?")&&await ie.request("cancel",{id:vt})});for(const[n,e]of[["offer-draw","offer_draw"],["accept-draw","accept_draw"],["decline-draw","decline_draw"]])A(n).onclick=()=>Te(()=>ie.request(e,{id:vt}));A("resign").onclick=()=>Te(async()=>{vt&&confirm("Сдаться в этой партии?")&&await ie.request("resign",{id:vt})});A("ready-btn").onclick=()=>Te(()=>ie.request("ready",{id:vt}));async function Ug(n){var e;if(!(Hc||!F||!n.result||![n.white,n.black].includes(F.uid))&&!(n.claimBy===F.uid||n.claimBy&&n.claimOutcome!==n.result.outcome)){Hc=!0;try{await ie.request(n.claimBy?"accept_claim":"claim",{id:n.id})}finally{Hc=!1,(C==null?void 0:C.id)===n.id&&C.status==="active"&&C.claimBy&&C.claimBy!==(F==null?void 0:F.uid)&&C.claimOutcome===((e=C.result)==null?void 0:e.outcome)&&!n.claimBy&&queueMicrotask(()=>Te(()=>Ug(C)))}}}function AR(n,e,t=!1){const r=A("board-event");if(!n||yt!==null){r.hidden=!0,zc="";return}e!==zc&&(zc=e,clearTimeout(If),r.textContent=n,r.hidden=!1,r.classList.toggle("result-event",t),r.classList.remove("play-event"),r.offsetWidth,r.classList.add("play-event"),If=setTimeout(()=>{r.hidden=!0},2200))}A("accept-claim").onclick=()=>Te(()=>ie.request("accept_claim",{id:vt}));function Ku(){if(A("admin-nav").hidden=(F==null?void 0:F.uid)!==mi,(F==null?void 0:F.uid)!==mi&&wn(),A("auth-state").textContent=F?"Выполнен вход · "+F.profile.name:"Войди, чтобы играть онлайн и сохранять рейтинг.",A("auth-form").hidden=!!F,A("google-login").hidden=!!F,A("logout").hidden=!F,A("identity-surface").hidden=!F,A("profile-display-name").textContent=F?F.profile.name:"Гость",A("profile-handle").textContent=F!=null&&F.profile.username?"@"+F.profile.username:"",Ps(A("profile-avatar"),F==null?void 0:F.profile.avatarUrl),A("profile-progress").hidden=!F,F){const n=Tg(On());A("level-name").textContent="Уровень "+n.level,A("xp-total").textContent=n.xp+" XP",A("xp-fill").style.width=100*n.within/n.needed+"%",A("xp-next").textContent=n.within+" / "+n.needed+" XP до следующего уровня"}A("stats").textContent=F?"Рейтинг "+F.profile.rating+" · партий "+F.profile.games+" · побед "+F.profile.wins+(F.profile.ratedAllowed?"":" · рейтинг ограничен"):"Войди в аккаунт для просмотра статистики.",F&&(A("name").value=F.profile.name,A("username").value=F.profile.username||"player_"+F.uid.slice(0,8).toLowerCase(),A("avatar-url").value=F.profile.avatarUrl||""),C&&Hu(),A("connection").textContent=F?"В сети":"Гость",A("connection-dot").classList.toggle("online",!!F)}function IR(){return ie.watchLeaderboard(n=>{A("leader-empty").hidden=n.length>0,A("leaders").replaceChildren(...n.map(e=>{const t=document.createElement("li"),r=document.createElement("span"),i=document.createElement("b"),s=document.createElement("span");if(s.className="leader-avatar",Ps(s,e.avatarUrl),r.textContent=e.name,e.username){const a=document.createElement("small");a.textContent="@"+e.username,r.append(a)}return i.textContent=e.rating,t.append(s,r,i),t}))},()=>{A("leader-empty").textContent="Войди в аккаунт, чтобы увидеть рейтинг."})}let Oo;ie.onUser((n,e)=>{F=n,zu(),nc(),Ku(),et(),Oo==null||Oo(),n?Oo=IR():(A("leaders").replaceChildren(),A("leader-empty").hidden=!1,A("leader-empty").textContent="Войди в аккаунт, чтобы увидеть рейтинг."),e&&Lr(e)});async function Gu(n){await ie.login(n,A("email").value.trim(),A("password").value),A("password").value="",De()}A("google-login").onclick=()=>Te(()=>Gu("google"));A("auth-form").onsubmit=n=>{n.preventDefault(),Te(()=>Gu("email"))};A("register").onclick=()=>{A("auth-form").reportValidity()&&Te(()=>Gu("register"))};A("logout").onclick=()=>Te(async()=>{C&&A("local-mode").click(),await ie.login("logout"),er("play")});function ti(n,e=!1){const t=A("profile-message");t.textContent=n,t.hidden=!n,t.classList.toggle("error-text",e)}A("avatar-url").oninput=()=>ti("");A("profile-form").onsubmit=async n=>{n.preventDefault();const e=A("save-profile");e.disabled=!0,ti("Проверяем данные…");try{const t=A("name").value.trim(),r=bg(A("username").value),i=$a(A("avatar-url").value);if(t.length<3||t.length>20)throw new Error("Ник должен содержать 3–20 символов.");await Rg(i),ti("Сохраняем…");const s=await ie.request("profile",{name:t,username:r,avatarUrl:i});F.profile=s,Ku(),ti("Профиль сохранён.")}catch(t){ti(t.code?"Не удалось сохранить профиль. Проверь подключение и попробуй снова.":t.message||"Не удалось сохранить профиль.",!0)}finally{e.disabled=!1}};A("avatar-url").onblur=async()=>{const n=A("avatar-url").value.trim();if(!n){Ps(A("profile-avatar"),"");return}try{const e=$a(n);await Rg(e),A("avatar-url").value.trim()===n&&Ps(A("profile-avatar"),e)}catch{ti("По ссылке должно открываться изображение по HTTPS.",!0)}};A("analytics").checked=yr;ie.analyticsConsent(yr).catch(()=>{});A("analytics").onchange=()=>{yr=A("analytics").checked,localStorage.setItem("tl-server-metrics",yr?"yes":"no"),ie.analyticsConsent(yr).then(()=>{yr&&ju("interface_open")}).catch(Lr)};function wn(){Cr=!1,Dn==null||Dn.abort(),Er="",A("engine-result").hidden=!0,A("engine-toggle").textContent="Подсказка Stockfish"}async function ic(){if(!Cr||!Ss())return;Dn==null||Dn.abort(),Dn=new AbortController;const n=Dn.signal,e=tc().fen();A("engine-result").hidden=!1,A("engine-result").textContent="Stockfish анализирует…";try{const t=await Sg(e,10,n);if(n.aborted)return;Er=t,A("engine-result").textContent="Лучший ход · "+t,et()}catch(t){n.aborted||(wn(),Lr(t),et())}}A("engine-toggle").onclick=()=>{if(Ss()){if(Cr){wn(),et();return}Cr=!0,A("engine-toggle").textContent="Скрыть Stockfish",ic()}};async function TR(n){if(!F||Kc.has(n.id)||Tf.has(n.id)||n.moves.length<20||n.white!==F.uid&&n.black!==F.uid)return;const e=n.white===F.uid?"b":"w";Kc.add(n.id);try{const t=await Pg(n.moves,e,10);Tf.add(n.id),t.length===10&&t.every(r=>r.played===r.best)&&vt===n.id&&(C==null?void 0:C.status)==="active"&&(await ie.request("report",{id:n.id,suspect:e==="w"?n.white:n.black,evidence:t}),De("Партия отправлена на проверку."))}catch{}finally{Kc.delete(n.id)}}function Yo(){ci=!1,clearTimeout(Og),A("stop-search").hidden=!0,A("search").hidden=!1,A("search-shortcut").hidden=!0}A("stop-search").onclick=()=>Te(async()=>{if(Yo(),Ft)try{await ie.request("cancel",{id:Ft})}finally{Ft=null}A("local-mode").click(),De("Поиск остановлен.")});A("search").onclick=()=>kr(async()=>{if(ci)return;ci=!0,A("actions-section").open=!0,A("search").hidden=!0,A("stop-search").hidden=!1;const n=A("mode").value,e=A("rated").checked,t=Date.now();async function r(){if(ci)try{const i=await ie.request("lobby"),s=Math.min(600,150+Math.floor((Date.now()-t)/1e4)*100),a=i.filter(c=>c.mode===n&&c.rated===e&&Math.abs(c.whiteRating-F.profile.rating)<=s).sort((c,l)=>Math.abs(c.whiteRating-F.profile.rating)-Math.abs(l.whiteRating-F.profile.rating))[0];if(a)try{await ie.request("join",{id:a.id}),Ft&&await ie.request("cancel",{id:Ft}).catch(()=>{}),Ft=null,Yo(),Dr(a.id,await ie.request("get",{id:a.id})),De();return}catch(c){if(!Ft)throw c}if(Ft){if((await ie.request("get",{id:Ft})).status!=="waiting"){Ft=null,Yo();return}}else{const c=await ie.request("create",{public:!0,mode:n,rated:e});Ft=c.id,Dr(c.id,await ie.request("get",{id:c.id})),De("Ищем соперника по рейтингу…")}Og=setTimeout(r,5e3)}catch(i){Yo(),Lr(i)}}await r()});async function Wu(){const n=await ie.reports(),e=A("report-list");if(e.replaceChildren(),!n.length){const t=document.createElement("p");t.className="muted",t.textContent="Нет ожидающих проверок.",e.append(t)}for(const t of n){const r=document.createElement("button");r.className="secondary",r.textContent="Проверить "+t.id.slice(0,8)+" · "+t.matchCount+"/"+t.sampleCount,r.onclick=()=>Te(async()=>{const i=await ie.request("get",{id:t.gameId});se=t,wn(),Dr(i.id,i),A("review-controls").hidden=!1,A("verify-result").textContent="",A("review-info").textContent="Партия "+i.id+" · UID "+t.suspect,De("Открыта проверка. Можно включить Stockfish.")}),e.append(r)}}A("refresh-reports").onclick=()=>Te(Wu);A("refresh-live").onclick=()=>Te(async()=>{const n=await ie.liveGames(),e=A("live-list");if(e.replaceChildren(),!n.length){const t=document.createElement("p");t.className="muted",t.textContent="Нет активных партий.",e.append(t)}for(const t of n){const r=document.createElement("button");r.className="secondary",r.textContent=t.whiteName+" · "+t.blackName+" · Смотреть",r.onclick=()=>Te(async()=>{const i=await ie.request("get",{id:t.id});se={id:t.id,live:!0},wn(),A("review-controls").hidden=!0,Dr(t.id,i),De("Режим наблюдения.")}),e.append(r)}});A("verify-report").onclick=()=>Te(async()=>{if(!se||se.live||!C)return;const n=se,e=C;A("verify-result").textContent="Stockfish проверяет…";const t=await Pg(e.moves,e.white===n.suspect?"w":"b",n.sampleCount),r=t.filter(i=>i.played===i.best).length;A("verify-result").textContent="Повторный анализ · "+r+"/"+t.length+" совпадений"});A("restrict-form").onsubmit=n=>{n.preventDefault(),Te(async()=>{confirm("Отключить рейтинговые партии для этого UID?")&&(await ie.request("admin_restrict",{uid:A("restrict-uid").value.trim(),allowed:!1}),De("Рейтинг ограничен."))})};A("rating-form").onsubmit=n=>{n.preventDefault(),Te(async()=>{const e=A("restrict-uid").value.trim();if(!e)return De("Укажи UID.");confirm("Изменить рейтинг этого игрока?")&&(await ie.request("admin_rating",{uid:e,rating:Number(A("admin-rating").value)}),De("Рейтинг изменён."))})};A("restore-rated").onclick=()=>Te(async()=>{const n=A("restrict-uid").value.trim();if(!n)return De("Укажи UID.");await ie.request("admin_restrict",{uid:n,allowed:!0}),De("Доступ восстановлен.")});for(const[n,e]of[["void-game",!0],["resume-game",!1]])A(n).onclick=()=>Te(async()=>{!se||!confirm(e?"Отменить партию?":"Продолжить партию?")||(await ie.request("admin_resolve",{id:se.id,void:e}),se=null,A("review-controls").hidden=!0,er("admin"),await Wu())});A("restrict-suspect").onclick=()=>Te(async()=>{se&&confirm("Ограничить рейтинговые партии игрока?")&&(await ie.request("admin_restrict",{uid:se.suspect,allowed:!1}),De("Доступ к рейтингу ограничен."))});const Gc=new URL(location.href).searchParams.get("game");Gc&&/^[a-f0-9]{24}$/.test(Gc)&&(A("game-id").value=Gc,De("Код приглашения заполнен. Войди в аккаунт и подключись."));mR();zu();nc();gR();_R();er(location.hash.slice(1)||"play",!1);et();
