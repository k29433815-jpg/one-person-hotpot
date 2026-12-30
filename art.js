let artSerial=0;
function potArt(style,hero=false){
  const id='pot'+(++artSerial);
  const colors={kombu:['#d5a950','#f1cf81'],spicy:['#a83119','#e5682d'],tomato:['#c84a27','#f38446'],beef:['#d4a65e','#edc981'],pork:['#d1a45e','#f0c77d'],chicken:['#d8b36f','#f4d490'],balls:['#d2a25a','#efc67a'],tofu:['#cfa95e','#eed088'],dumpling:['#d5ae68','#f2cf84']};
  const [dark,light]=colors[style]||colors.kombu;
  const leaf=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 29 Q-36 1 -14 -27 Q-5 -34 0 -19 Q15 -38 24 -22 Q40 2 0 29" fill="#4d7541" stroke="#385a32" stroke-width="2"/><path d="M0 27 Q-5 0 -14 -23 M0 27 Q12 -2 20 -22 M-3 8 L-20 -4 M4 8 L22 -5" fill="none" stroke="#a5b46d" stroke-width="2"/></g>`;
  const mushroom=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9 0 L-7 22 Q0 29 8 20 L10 0" fill="#f1d6a3" stroke="#ad7944" stroke-width="2"/><ellipse cy="-3" rx="24" ry="17" fill="#845333" stroke="#593922" stroke-width="2"/><path d="M-13 -13 L12 6 M12 -15 L-12 6 M0 -19 L0 10" stroke="#e4bb79" stroke-width="3" stroke-linecap="round"/></g>`;
  const corn=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="27" ry="22" fill="#e8a72a" stroke="#b97517" stroke-width="2"/>${Array.from({length:5},(_,j)=>Array.from({length:6},(_,i)=>{let a=(i-2.5)*8,b=(j-2)*8;return a*a/620+b*b/390<.94?`<ellipse cx="${a}" cy="${b}" rx="4.3" ry="4" fill="#ffda62" stroke="#e7aa2c" stroke-width=".7"/>`:''}).join('')).join('')}</g>`;
  const tofu=(x,y,r=0,toast=false)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 -12 L7 -20 L24 -8 L-4 2 Z" fill="${toast?'#e9b75e':'#fff0c8'}" stroke="#b68b50" stroke-width="1.5"/><path d="M-20 -12 L-4 2 L-4 21 L-20 7Z" fill="${toast?'#b67933':'#d9b67b'}"/><path d="M-4 2 L24 -8 L24 10 L-4 21Z" fill="${toast?'#ce9243':'#ebce97'}"/>${toast?'<path d="M-11 -9 l8 -3 m4 4 l8 -3" stroke="#b77c32" stroke-width="2"/>':''}</g>`;
  const ball=(x,y,c)=>`<g transform="translate(${x} ${y})"><circle r="16" fill="${c}" stroke="#a77c47" stroke-width="1.5"/><ellipse cx="-5" cy="-6" rx="6" ry="3.5" fill="#fff4ce" opacity=".5"/><path d="M4 7 l4 -2 m-13 3 l2 2" stroke="#93693f" opacity=".5" stroke-width="1.6"/></g>`;
  const slice=(x,y,r=0,c='#c85045')=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 -10 Q-18 -25 2 -15 Q22 -24 31 -7 Q37 10 18 17 Q0 24 -15 14 Q-34 12 -30 -10Z" fill="${c}" stroke="#a74b40" stroke-width="1.6"/><path d="M-25 -7 Q-5 3 9 -9 T26 -5 M-22 4 Q-4 14 12 1 T27 5 M-9 -14 Q0 -4 18 -13" fill="none" stroke="#ffd5ba" stroke-width="3.3" stroke-linecap="round"/></g>`;
  const tomato=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><circle r="21" fill="#cb4933" stroke="#973b25" stroke-width="2"/><circle r="16" fill="#f4774b"/><path d="M0 -14 L0 14 M-12 -7 L12 7 M-12 8 L12 -8" stroke="#ffb36d" stroke-width="3"/><circle r="4" fill="#ffc781"/></g>`;
  const dumpling=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-27 1 Q-13 -27 10 -16 Q26 -8 28 4 Q13 24 -9 19 Q-24 14 -27 1Z" fill="#f4d7a4" stroke="#b68850" stroke-width="2"/><path d="M-22 0 Q-2 -12 23 1 M-16 -4 l3 12 m6 -17 l4 14 m5 -16 l5 13 m3 -12 l7 11" fill="none" stroke="#c49b65" stroke-width="2"/></g>`;
  const shrimp=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M18 -14 Q-9 -28 -22 -5 Q-29 17 -5 22 Q13 23 17 9 Q1 17 -4 5 Q-9 -7 18 -14Z" fill="#f29267" stroke="#b75c3b" stroke-width="2"/><path d="M15 -15 l12 -8 -3 13 -9 2 M-16 -10 l10 7 m-16 3 l15 5 m-12 7 l13 2" fill="#dd6948" stroke="#bd633f" stroke-width="2"/></g>`;
  let ingredients=leaf(148,128,-35)+leaf(171,112,15)+leaf(133,151,-75);
  if(style==='beef'||style==='pork'||style==='chicken'){
    const c=style==='beef'?'#bc5146':style==='pork'?'#de8170':'#edaf87';
    ingredients+=slice(277,99,15,c)+slice(291,116,10,c)+slice(306,135,22,c)+slice(308,155,30,c)+slice(284,174,5,c);
  } else if(style==='balls') ingredients+=ball(273,103,'#ddb57c')+ball(302,116,'#e9cc94')+ball(315,144,'#ce9b67')+ball(281,147,'#dfc395')+ball(292,178,'#e8c99a');
  else if(style==='tofu') ingredients+=tofu(274,104,10)+tofu(304,123,-9,true)+tofu(280,145,12,true)+tofu(309,161,-8)+tofu(275,180,3);
  else if(style==='dumpling') ingredients+=dumpling(277,104,15)+shrimp(311,130,20)+dumpling(289,151,-22)+shrimp(305,177,120);
  else if(style==='tomato') ingredients+=tomato(271,99,15)+tomato(302,119,10)+tomato(316,151,30)+tomato(284,169,8);
  else if(style==='spicy') ingredients+=slice(277,105,20)+slice(307,126,32)+tofu(286,150,-15,true)+ball(307,174,'#d8a06a')+`<g fill="#b62918" stroke="#812417" stroke-width="1.5"><path d="M203 87 Q238 85 256 100 Q223 100 203 87Z"/><path d="M242 182 Q269 185 278 200 Q250 196 242 182Z"/></g>`;
  else ingredients+=tofu(273,103,8)+slice(303,126,24,'#d57865')+tofu(310,155,-12)+slice(282,176,-8,'#d57865');
  ingredients+=corn(181,194,-17)+mushroom(220,104,-17)+mushroom(238,188,20);
  if(style==='tomato') ingredients+=tomato(217,151,10);
  else ingredients+=tofu(210,149,-12);
  const flecks=Array.from({length:36},(_,i)=>{let a=i*2.39996,rad=40+(i%6)*13;return `<circle cx="${240+Math.cos(a)*rad}" cy="${148+Math.sin(a)*rad*.59}" r="${1+i%3*.45}" fill="${style==='spicy'?'#ffd069':'#fff1ab'}" opacity=".48"/>`}).join('');
  return `<svg class="pot-art ${hero?'hero-art':''}" viewBox="0 0 480 340" role="img" aria-label="手繪個人火鍋插畫" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${id}metal" x2=".2" y2="1"><stop stop-color="#a44732"/><stop offset=".45" stop-color="#803321"/><stop offset="1" stop-color="#552417"/></linearGradient>
    <linearGradient id="${id}rim" x2=".7" y2="1"><stop stop-color="#f5d9a2"/><stop offset=".45" stop-color="#b88b50"/><stop offset="1" stop-color="#8d653a"/></linearGradient>
    <radialGradient id="${id}soup"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
    <clipPath id="${id}clip"><ellipse cx="240" cy="148" rx="120" ry="77"/></clipPath>
    <radialGradient id="${id}shadow"><stop stop-color="#59301f" stop-opacity=".28"/><stop offset="1" stop-color="#59301f" stop-opacity="0"/></radialGradient>
  </defs>
  ${hero?`<g fill="none" stroke="#a95e43" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M193 62 C172 42 208 36 192 16"/><path d="M232 55 C213 35 248 24 235 5"/><path d="M271 61 C254 44 285 32 276 17"/></g><g fill="#aa5d3b"><path d="M73 91 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4Z"/><path d="M408 177 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z"/></g>`:''}
  <ellipse cx="240" cy="289" rx="172" ry="31" fill="url(#${id}shadow)"/>
  <g fill="#743321" stroke="#542719" stroke-width="3"><path d="M115 123 Q73 101 64 129 Q53 155 107 176 L121 159 Q80 147 83 135 Q87 125 110 142Z"/><path d="M365 123 Q407 101 416 129 Q427 155 373 176 L359 159 Q400 147 397 135 Q393 125 370 142Z"/></g>
  <path d="M100 148 Q105 228 139 256 Q172 284 240 286 Q310 284 341 256 Q373 225 380 148Z" fill="url(#${id}metal)" stroke="#582719" stroke-width="3"/>
  <path d="M117 200 Q139 260 225 272 M329 244 Q355 223 362 202" fill="none" stroke="#c16a4c" stroke-width="3" opacity=".6"/>
  <path d="M209 281 Q240 295 271 281" fill="none" stroke="#4c261b" stroke-width="4"/>
  <ellipse cx="240" cy="148" rx="143" ry="96" fill="url(#${id}rim)" stroke="#68442d" stroke-width="3"/>
  <ellipse cx="240" cy="148" rx="133" ry="86" fill="#623c25" stroke="#f4d49a" stroke-width="2"/>
  <ellipse cx="240" cy="148" rx="120" ry="77" fill="url(#${id}soup)"/>
  <g clip-path="url(#${id}clip)">${flecks}${ingredients}</g>
  <path d="M109 154 Q116 228 240 237 Q364 228 372 154" fill="none" stroke="#f5d29a" stroke-width="3" opacity=".7"/>
  <g fill="#d6ac70"><circle cx="115" cy="160" r="3"/><circle cx="365" cy="160" r="3"/></g>
  </svg>`;
}
const logoArt=`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#813825"/><g fill="none" stroke="#ffe5bd" stroke-width="2.1" stroke-linecap="round"><path d="M15 17 q-4 -4 0 -8 m9 8 q-4 -4 0 -9 m9 9 q-4 -4 0 -8"/><path d="M10 24 h28 q-2 13 -14 14 q-12 -1 -14 -14Z M8 24 h32 M19 40 h10"/></g></svg>`;
