const app = document.querySelector('#app');
const ink = '#244d40', green = '#54845a', leaf = '#8fb66d', lime = '#c1d684', cream = '#f6f1df', wood = '#b37b4b';
const wrap = (body, box = '0 0 120 100', cls = '') => `<svg class="${cls}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const line = (d, color = ink, w = 2) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellipse = (x,y,rx,ry,c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const path = (d,c) => `<path d="${d}" fill="${c}"/>`;
const tree = (x,y,s=1, variant=0) => {
  const a = [green,'#678f5b','#739e61'][variant%3], b = [leaf,'#9dbb75','#a9c77c'][variant%3];
  return `<g transform="translate(${x} ${y}) scale(${s})">
  ${ellipse(5,2,26,6,'#456d4938')}
  ${path('M-4 1 L-3 -48 L4 -49 L5 1 Q0 5 -4 1',wood)}
  ${line('M0 -24 L-13 -41 M1 -31 L15 -48','#865d39',2.6)}
  ${path('M-30 -39 C-43 -46 -39 -63 -29 -69 C-30 -84 -17 -94 -4 -91 C7 -105 25 -96 28 -83 C45 -78 47 -60 38 -51 C40 -39 22 -29 8 -34 C-4 -26 -21 -30 -30 -39Z',a)}
  ${path('M-29 -58 C-38 -67 -25 -83 -16 -83 C-9 -97 10 -96 18 -86 C31 -85 39 -74 35 -64 C26 -70 20 -62 12 -59 C2 -53 -9 -63 -17 -55 C-23 -50 -28 -52 -29 -58Z',b)}
  ${line('M-20 -70 Q-13 -78 -6 -77 M13 -80 Q21 -79 24 -73','#c4d995',2)}
  </g>`;
};
const tuft = (x,y,s=1,c='#527e50') => `<g transform="translate(${x} ${y}) scale(${s})">${line('M-6 0 L-10 -7 M0 0 L-2 -10 M4 0 L9 -7',c,1.7)}</g>`;
const bush = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${ellipse(0,2,21,4,'#416b4830')}${path('M-22 0 Q-27 -11 -16 -15 Q-13 -26 -3 -21 Q7 -30 15 -17 Q28 -15 23 0Z',green)}${path('M-20 -7 Q-18 -17 -11 -16 Q-6 -24 3 -19 Q12 -23 16 -13 Q6 -16 1 -10 Q-10 -14 -20 -7Z',leaf)}</g>`;
function landscape(id, clean=true) {
  const trees = [[125,300,1.1,1],[178,278,.8,0],[492,275,.85,2],[554,316,1.15,0],[590,359,.8,1],[89,380,.8,2],[444,251,.6,0]];
  let ground = clean ? ` 
    ${path('M70 380 Q160 330 254 303 Q370 266 467 290 Q555 308 620 374 L583 410 Q492 348 413 337 Q322 323 229 360 Q157 385 111 416Z','#c3d48a')}
    ${path('M145 442 Q216 382 301 360 Q377 339 454 353 L512 390 Q418 370 337 393 Q252 414 195 464Z','#a5c374')}
    ${path('M268 488 Q332 436 405 420 Q479 404 531 417 L569 441 Q508 434 443 450 Q372 466 323 511Z','#b9d183')}
    ${path('M124 421 Q221 379 295 352 Q380 319 420 288 L449 299 Q400 350 316 380 Q223 413 150 450Z','#e5d6ad')}
    ${line('M145 432 Q231 392 304 366 Q389 335 432 295','#c7b88e',1.5)}
  ` : `
    ${path('M69 382 Q156 337 252 302 Q362 265 466 289 Q554 309 620 374 L564 435 L329 521 Q194 488 69 402Z','#a8ad69')}
    ${Array.from({length:27},(_,i)=>{let x=95+(i*71)%485,y=322+(i*47)%141;return tuft(x,y,1.2+(i%3)*.3,'#73834d')}).join('')}
  `;
  return `<defs>
    <linearGradient id="sky${id}" x2="0.8" y2="1"><stop stop-color="#e1e9cd"/><stop offset="1" stop-color="#b6d2b0"/></linearGradient>
    <linearGradient id="land${id}" x2=".7" y2="1"><stop stop-color="#b9ce80"/><stop offset="1" stop-color="#789d58"/></linearGradient>
    <pattern id="dots${id}" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#365b40" opacity=".13"/></pattern>
  </defs>
  <rect width="680" height="620" fill="url(#sky${id})"/>
  <circle cx="522" cy="119" r="57" fill="#f8e9ab"/>
  ${line('M40 123 Q132 63 230 91 T420 72 M15 139 Q123 79 226 108 T433 84 M5 160 Q119 96 225 124 T432 99','#91b592',1.3)}
  ${path('M0 279 Q87 192 174 235 Q273 137 393 211 Q490 154 680 247 L680 398 L0 398Z','#a3c39c')}
  ${path('M0 303 Q94 242 198 269 Q310 194 421 247 Q542 207 680 283 L680 403 L0 403Z','#88ae87')}
  ${line('M22 252 Q85 212 145 238 M253 221 Q320 180 382 213 M475 236 Q564 208 640 249','#bfd3aa',2)}
  ${path('M48 393 L312 542 Q326 550 342 545 L633 438 Q644 434 644 421 L644 387 L48 365Z','#55714a')}
  ${path('M48 376 Q117 324 253 289 Q365 252 463 278 Q558 299 631 367 Q653 386 635 401 L343 510 Q328 517 312 509 L54 398 Q40 390 48 376Z',`url(#land${id})`)}
  ${ground}
  ${path('M48 376 Q117 324 253 289 Q365 252 463 278 Q558 299 631 367 Q653 386 635 401 L343 510 Q328 517 312 509 L54 398 Q40 390 48 376Z',`url(#dots${id})`)}
  ${trees.map(t=>tree(...t)).join('')}
  ${bush(208,315,.8)}${bush(470,301,.7)}${bush(572,391,.9)}${bush(101,402,.8)}
  ${Array.from({length:16},(_,i)=>tuft(130+(i*53)%433,320+(i*37)%133,.65)).join('')}
  ${clean ? `
    <g transform="translate(398 402)">
      ${ellipse(0,6,24,6,'#54754455')}
      ${path('M-20 -2 L-12 -12 L12 -11 L21 -3 L15 4 L-18 4Z','#d5a348')}
      ${path('M-10 -12 L-5 -19 L9 -18 L14 -10Z','#e9bd60')}
      ${line('M-10 -10 L-26 -37 L-37 -40',ink,3)}
      ${ellipse(-13,3,5,6,ink)}${ellipse(13,2,5,6,ink)}
      ${ellipse(-13,3,2,3,'#a6b18b')}${ellipse(13,2,2,3,'#a6b18b')}
    </g>
  ` : ''}
  ${line('M82 524 Q179 556 267 572 M400 568 Q515 539 607 503','#93b394',1.5)}
  ${Array.from({length:9},(_,i)=>ellipse(65+i*12,555+i*2,1.5,1.5,'#86a883')).join('')}`;
}
// Layered landscape drawing with fine contour lines.
function terrain(id, clean = true) {
  const field = 'M0 401 C125 335 205 348 325 300 C448 251 566 268 680 313 L680 620 L0 620Z';
  const ridge = 'M0 288 C75 246 116 253 188 216 C270 173 306 215 381 190 C479 158 529 179 680 133 L680 380 L0 380Z';
  const contours = Array.from({length:29},(_,i) => {
    const y = 280 + i*13;
    return line('M-35 '+y+' C100 '+(y-65)+' 195 '+(y+17)+' 330 '+(y-57)+' S550 '+(y-91)+' 715 '+(y-63), '#d0d6c5', .85);
  }).join('');
  const ridgeLines = Array.from({length:15},(_,i) => {
    const y = 176 + i*8;
    return line('M-20 '+(y+103)+' C76 '+(y+43)+' 129 '+(y+73)+' 208 '+(y+22)+' S327 '+(y+35)+' 410 '+y+' S564 '+(y+11)+' 700 '+(y-43), '#84988a', .7);
  }).join('');
  const grove = (x,y,s,kind=0) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${ellipse(3,1,15,3,'#243c3036')}
    ${path('M-2 0 L-1 -31 L2 -31 L3 0Z','#445144')}
    ${kind ? path('M0 -61 C-8 -54 -8 -47 -12 -42 L-9 -42 L-17 -27 L-13 -27 L-21 -16 Q0 -9 20 -16 L13 -28 L16 -28 L8 -43 L10 -43Z','#354f41') :
      path('M-15 -19 C-27 -28 -19 -38 -14 -40 C-16 -52 -7 -59 0 -57 C12 -61 19 -50 17 -44 C29 -37 23 -23 15 -20 C6 -14 -8 -13 -15 -19Z','#425b46')}
    ${line('M0 -4 L0 -39 M0 -24 L-10 -35 M0 -30 L10 -42','#83927b',1)}
  </g>`;
  const trees = [[13,393,.8,1],[40,384,.65,1],[63,378,.84,0],[93,368,.65,1],[117,365,.9,0],[150,356,.66,1],[183,347,.68,0],[219,337,.57,1],[475,283,.55,1],[500,284,.7,0],[532,287,.62,1],[558,292,.79,0],[590,297,.8,1],[625,306,.96,0],[662,318,.9,1]];
  return `<defs>
    <linearGradient id="air${id}" x2="0.2" y2="1"><stop stop-color="#dbe1d5"/><stop offset="1" stop-color="#b8c9b9"/></linearGradient>
    <linearGradient id="field${id}" x2=".7" y2="1"><stop stop-color="${clean?'#87997a':'#777e62'}"/><stop offset="1" stop-color="#465f4e"/></linearGradient>
    <clipPath id="ridge${id}"><path d="${ridge}"/></clipPath>
    <clipPath id="fieldclip${id}"><path d="${field}"/></clipPath>
  </defs>
  <rect width="680" height="620" fill="url(#air${id})"/>
  ${ellipse(525,98,47,47,'#e9e5d3')}
  ${line('M-15 111 Q90 81 182 99 T380 81 M-10 123 Q89 94 184 111 T385 92 M-10 135 Q94 106 183 123 T389 103','#aebeb0',.9)}
  ${path(ridge,'#a4b4a4')}
  <g clip-path="url(#ridge${id})" opacity=".65">${ridgeLines}</g>
  ${path('M0 335 C90 289 139 312 236 266 S387 246 476 226 S596 216 680 188 L680 418 L0 418Z','#829784')}
  ${line('M-10 347 C90 299 147 325 239 279 S392 259 480 239 S599 227 690 198 M-10 358 C90 310 150 337 244 290 S392 271 480 251 S599 239 690 211','#a6b5a2',1)}
  ${path(field,`url(#field${id})`)}
  ${clean ? `
    ${path('M0 478 C136 397 231 423 365 350 S553 292 680 330 L680 363 C554 326 482 342 374 395 S138 454 0 527Z','#9baa88')}
    ${path('M0 581 C133 505 244 513 381 439 S559 370 680 408 L680 449 C562 418 499 444 397 495 S145 557 27 620 L0 620Z','#718765')}
    ${path('M168 620 C261 556 354 550 455 501 S608 456 680 475 L680 517 C583 494 538 526 462 562 S353 604 329 620Z','#91a17a')}
    ${path('M0 546 C139 458 252 462 383 389 C452 352 493 315 517 284 L531 286 C497 335 459 373 393 411 C263 484 151 481 0 575Z','#c7c3a8')}
    ${line('M0 560 C146 471 257 472 389 400 C458 360 492 327 524 286','#a29f89',1)}
  ` : path('M0 460 C130 378 254 404 370 338 S566 285 680 322 L680 620 L0 620Z','#7e8968')}
  <g clip-path="url(#fieldclip${id})" opacity="${clean?'.32':'.5'}">${contours}</g>
  ${trees.map(t=>grove(...t)).join('')}
  ${!clean ? Array.from({length:65},(_,i)=>tuft(12+(i*83)%660,400+(i*47)%215,.7+(i%3)*.25,'#536447')).join('') : ''}
  `;
}
const iconPaths = {
  arrow: line('M4 12 H20 M14 6 L20 12 L14 18','currentColor',1.8),
  phone: line('M7 3 L10 8 L7.5 10 Q9 15 14 17 L17 14 L22 17 Q21 22 17 21 Q5 18 3 7 Q3 3 7 3Z','currentColor',1.7),
  check: line('M5 12 L10 17 L20 6','currentColor',2),
  calendar: line('M4 6 H20 V21 H4 Z M8 3 V9 M16 3 V9 M4 11 H20','currentColor',1.7),
  shield: line('M12 2 L21 6 V12 Q20 18 12 22 Q4 18 3 12 V6 Z M8 12 L11 15 L16 9','currentColor',1.7),
  tools: line('M4 20 L15 9 M13 5 Q17 1 21 4 L17 8 L20 11 Q24 7 20 3 M4 4 L8 5 L10 9 L6 10 L3 6 Z M9 12 L20 21','currentColor',1.7),
  list: line('M9 6 H21 M9 12 H21 M9 18 H21 M3 6 L4 7 L6 4 M3 12 L4 13 L6 10 M3 18 L4 19 L6 16','currentColor',1.7),
  pin: line('M20 10 Q20 16 12 22 Q4 16 4 10 A8 8 0 1 1 20 10Z M15 10 A3 3 0 1 1 9 10 A3 3 0 1 1 15 10','currentColor',1.7),
  menu: line('M3 6 H21 M3 12 H21 M3 18 H21','currentColor',2),
  close: line('M5 5 L19 19 M19 5 L5 19','currentColor',2)
};
const icon = name => wrap(iconPaths[name] || '', '0 0 24 24', 'icon');
const logo = () => `<span class="brand-mark"><img src="emblem.jpg" alt="" width="48" height="58"></span><span class="brand-name">КП БЛАГО<small>Благоустрій територій</small></span>`;
function serviceArt(type) {
  let art = '';
  if(type===0) art = `
    ${path('M12 76 Q58 60 108 75 L92 88 Q50 92 12 82Z','#a9c879')}
    ${path('M30 64 L43 51 L76 53 L93 66 L86 75 L31 75Z','#d5a348')}
    ${path('M45 52 L51 43 L73 45 L80 55Z','#e8bd61')}
    ${line('M41 59 L23 30 L13 28',ink,3)}
    ${ellipse(40,73,8,9,ink)}${ellipse(78,73,8,9,ink)}${ellipse(40,73,3,4,'#aab88d')}${ellipse(78,73,3,4,'#aab88d')}
    ${tuft(100,74,.8)}${tuft(20,78,.7)}`;
  if(type===1) art = `
    ${ellipse(61,82,38,7,'#90ad7045')}
    ${path('M47 77 L49 39 L59 35 L67 77 Q57 84 47 77Z',wood)}
    ${ellipse(54,37,11,5,'#dec08b')}${line('M49 36 Q54 33 60 36 M51 44 L53 67','#8c613d',1.4)}
    <g transform="translate(65 40) rotate(-25)">
    ${path('M0 3 L34 3 L38 11 L32 14 L0 12Z','#c9d4c0')}
    ${path('M-13 -1 L1 0 L4 13 L-10 16 L-17 8Z','#d7a449')}
    ${line('M-10 2 L-12 8 L-5 10 L-3 4Z',ink,2.5)}
    ${line('M5 13 L8 16 L11 13 L14 16 L17 13 L20 16 L23 13 L26 16 L30 13',ink,1.5)}</g>`;
  if(type===2) art = `${tree(51,80,.72,1)}
    <g transform="translate(78 53) rotate(22)">
    ${line('M0 0 L-9 -22 M0 0 L10 -23','#849a89',4)}
    ${line('M0 0 L-10 20 M0 0 L11 20','#b88443',6)}
    ${ellipse(-12,23,5,7,ink)}${ellipse(13,23,5,7,ink)}${ellipse(0,0,4,4,ink)}</g>`;
  if(type===3) art = `
    ${path('M15 80 Q50 65 104 79 L92 88 L25 88Z','#b2c98b')}
    <g transform="translate(54 58) rotate(-25)">
    ${line('M0 -37 L0 3',wood,5)}
    ${path('M-12 1 L12 1 L17 19 Q0 24 -17 19Z','#d5a348')}
    ${line('M-8 5 L-10 18 M0 5 V20 M8 5 L10 18','#aa793a',1.5)}</g>
    ${path('M68 80 Q74 67 82 76 Q87 68 95 80Z',green)}${tuft(30,79,.8)}`;
  if(type===4) art = `
    ${ellipse(60,82,40,6,'#91ad7044')}
    ${path('M25 42 L78 42 L88 76 L35 76Z','#bd8b55')}
    ${path('M21 39 L81 39 L83 45 L24 46Z','#d8aa6c')}
    ${line('M31 55 H82 M33 65 H85 M39 45 L45 74 M69 45 L76 74',ink,1.6)}
    ${line('M81 43 L102 31 H110',ink,3)}
    ${ellipse(45,77,8,8,ink)}${ellipse(45,77,3,3,'#a5b98a')}
    ${path('M29 39 Q26 28 38 29 Q45 17 55 29 Q67 20 77 37Z',green)}
    ${line('M40 35 L49 26 M57 36 L66 28',leaf,2)}`;
  if(type===5) art = `
    ${path('M13 66 L64 42 L109 63 L59 89Z','#9fbc72')}
    ${path('M13 66 L59 89 L109 63 L109 69 L59 96 L13 72Z','#648858')}
    ${path('M34 72 L77 50 L85 53 L43 76Z','#e5d6ad')}
    ${tree(40,60,.47,0)}${tree(83,64,.42,2)}${bush(64,77,.45)}`;
  return wrap(`<circle cx="60" cy="51" r="43" fill="#e2ebd2"/><circle cx="60" cy="51" r="36" fill="none" stroke="#ceddbd" stroke-dasharray="2 4"/>${art}`, '0 0 120 100');
}
const services = [
  ['Косіння трави','Покіс газонів, приватних ділянок, узбіч та великих територій.'],
  ['Спил дерев','Видалення сухих, аварійних та небажаних дерев з урахуванням необхідних дозволів.'],
  ['Обрізка дерев і кущів','Формування крони, видалення сухих і зайвих гілок.'],
  ['Прибирання територій','Очищення дворів, ділянок і громадських просторів.'],
  ['Вивезення відходів','Збір та вивезення гілля, листя і скошеної трави.'],
  ['Комплексний благоустрій','Комплекс робіт для приведення території до охайного стану.']
];
const audiences = [
  ['Приватні домоволодіння','Будинки, дачі та присадибні ділянки.','⌂'],
  ['Підприємства','Офіси, комерційні та виробничі території.','▥'],
  ['ОСББ','Двори та прибудинкові території.','▤'],
  ['Установи','Громадські простори та території закладів.','▦']
];
function buildingArt(i) {
  const bodies = [
    path('M31 52 L60 29 L90 52 V77 H31Z','#d8b477')+path('M24 52 L59 23 L97 52 L87 55 L59 34 L34 56Z','#62885c')+path('M53 59 H66 V78 H53Z','#738d64')+path('M37 57 H48 V67 H37Z','#eff0d9'),
    path('M33 31 H83 V80 H33Z','#b2c8a4')+path('M83 31 L94 38 V80 H83Z','#76976c')+path('M30 28 H85 V35 H30Z','#698d61')+Array.from({length:6},(_,k)=>path('M'+(40+k%3*13)+' '+(40+Math.floor(k/3)*14)+' h8 v9 h-8Z','#f3ebcf')).join(''),
    path('M25 41 H53 V80 H25Z','#9dbb94')+path('M55 28 H91 V80 H55Z','#d1b981')+Array.from({length:6},(_,k)=>path('M'+(61+k%2*14)+' '+(35+Math.floor(k/2)*12)+' h8 v7 h-8Z','#f4edd5')).join('')+path('M32 48 H44 V58 H32Z','#e9ebce'),
    path('M26 46 L60 26 L95 46Z','#719263')+path('M32 48 H89 V76 H32Z','#d3bb83')+Array.from({length:4},(_,k)=>path('M'+(37+k*13)+' 49 h6 v26 h-6Z','#f1e8cd')).join('')+path('M27 75 H94 V81 H27Z','#769265')
  ];
  return wrap(ellipse(60,82,43,6,'#9bb67a55')+bodies[i]+tree(20,79,.34,i)+bush(97,80,.4),'0 0 120 100');
}
const label = (n, t) => `<div class="eyebrow"><span class="eyebrow-line"></span><span>${n} / ${t}</span></div>`;
const action = (txt, target, style='primary', symbol='arrow') => `<a class="button ${style}" href="#${target}">${txt}${icon(symbol)}</a>`;
const comparisonArt = (id, clean) => wrap(terrain(id,clean),'0 90 680 480','landscape').replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ');
const nav = `<a href="#services">Послуги</a><a href="#audience">Для кого</a><a href="#advantages">Переваги</a><a href="results.html">Результати</a><a href="#contacts">Контакти</a>`;
app.innerHTML = `
<header class="header">
  <div class="header-inner container">
    <a class="brand" href="#home" aria-label="КП БЛАГО, на головну">${logo()}</a>
    <nav class="desktop-nav" aria-label="Головне меню">${nav}</nav>
    ${action('Залишити заявку','contact','primary header-action')}
    <button class="menu-toggle" aria-label="Відкрити меню" aria-expanded="false">${icon('menu')}</button>
  </div>
  <nav class="mobile-nav" aria-label="Мобільне меню" hidden>${nav}<a href="#contact">Залишити заявку</a></nav>
</header>
<main>
  <section class="hero section" id="home">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="pill"><span class="status-dot"></span> Послуги з благоустрою</div>
        <h1>Благоустрій територій <span>якісно, швидко, відповідально.</span></h1>
        <p class="hero-description">Косимо траву, спилюємо дерева, обрізаємо гілля та прибираємо території. Допоможемо привести вашу ділянку до ладу.</p>
        <div class="hero-actions">${action('Замовити послугу','contact')}${action('Переглянути послуги','services','secondary')}</div>
        <div class="hero-note">${icon('pin')} Для приватних і громадських територій</div>
      </div>
      <div class="hero-art" role="img" aria-label="Векторна ілюстрація доглянутого парку з деревами та газоном">
         ${wrap(landscape('hero'), '0 0 680 620','landscape')}
        <div class="art-caption"><span class="caption-dot"></span> Зелений простір</div>
        <span class="art-index">01 / 07</span>
      </div>
    </div>
  </section>
  <section class="section services-section" id="services">
    <div class="container">
      ${label('02','Послуги')}
      <div class="section-heading"><h2>Усе для доглянутої території</h2><p>Оберіть потрібну послугу або замовте комплекс робіт.</p></div>
      <div class="service-grid">${services.map(([name,desc],i)=>`
        <article class="service-card">
          <div class="card-top"><div class="service-art">${serviceArt(i)}</div><span class="card-number">0${i+1}</span></div>
          <h3>${name}</h3><p>${desc}</p>
          <button class="text-action" data-service="${i}">Замовити ${icon('arrow')}</button>
        </article>`).join('')}
      </div>
    </div>
  </section>
  <section class="section audience-section" id="audience">
    <div class="container">
      ${label('03','Для кого')}
      <div class="section-heading"><h2>Послуги для кожного,<br>хто цінує порядок</h2><p>Працюємо з територіями різного масштабу — від невеликого подвір’я до великих земельних ділянок.</p></div>
      <div class="audience-grid">${audiences.map(([name,desc],i)=>`<article class="audience-card"><div class="audience-art">${buildingArt(i)}</div><h3>${name}</h3><p>${desc}</p></article>`).join('')}</div>
    </div>
  </section>
  <section class="section advantages-section" id="advantages">
    <div class="container">
      ${label('04','Переваги')}
      <div class="section-heading"><h2>Вашою територією<br>займаються фахівці</h2><p>Від першого звернення до завершення робіт — зрозумілий і відповідальний підхід.</p></div>
      <div class="advantage-grid">${[
        ['tools','Професійне обладнання','Використовуємо техніку й інструменти для різних видів робіт.'],
        ['shield','Відповідальний підхід','Дбайливо ставимося до території та особливостей ділянки.'],
        ['list','Узгоджена вартість','Обговорюємо обсяг робіт і ціну заздалегідь.'],
        ['calendar','Зручна дата','Погоджуємо час виконання робіт і залишаємо після себе порядок.']
      ].map(([ic,name,desc])=>`<article class="advantage-card"><span class="adv-icon">${icon(ic)}</span><h3>${name}</h3><p>${desc}</p></article>`).join('')}</div>
    </div>
  </section>
  <section class="section works-section" id="works">
    <div class="container">
      ${label('05','Результат')}
      <div class="section-heading"><h2>Результат, який видно</h2><p>Порівняйте територію до та після догляду. Перетягніть роздільник або відкрийте фото окремо.</p></div>
      <div class="photo-compare" style="--split:50%">
        <img class="compare-image image-after" src="results-images/after.jpg" alt="Територія після догляду" width="1452" height="1089">
        <img class="compare-image image-before" src="results-images/before.jpg" alt="Територія до догляду" width="1452" height="1089">
        <span class="compare-tag tag-before">До</span><span class="compare-tag tag-after">Після</span>
        <div class="photo-divider" aria-hidden="true"><span>‹ ›</span></div>
        <input class="photo-split" type="range" min="0" max="100" value="50" aria-label="Порівняння фото до та після">
      </div>
      <div class="compare-controls">
        <p class="figure-note">Демонстраційне порівняння до та після догляду</p>
        <div><button type="button" data-compare-photo="before">Збільшити «До»</button><button type="button" data-compare-photo="after">Збільшити «Після»</button></div>
      </div>
      <dialog class="compare-dialog" aria-label="Перегляд фотографії">
        <button type="button" class="compare-close" aria-label="Закрити">×</button>
        <img alt="">
        <p></p>
      </dialog>
    </div>
  </section>
  <section class="section process-section" id="process">
    <div class="container">
      ${label('06','Як замовити')}
      <div class="section-heading"><h2>Три кроки до чистої території</h2><p>Простий шлях від заявки до готового результату.</p></div>
      <div class="steps-grid">${[
        ['Залиште заявку','Вкажіть контакти та коротко опишіть завдання.'],
        ['Узгодимо деталі','Обговоримо обсяг робіт, вартість і дату.'],
        ['Отримайте результат','Виконаємо роботи та передамо територію.']
      ].map(([name,desc],i)=>`<article class="step"><span class="step-number">0${i+1}</span><h3>${name}</h3><p>${desc}</p></article>`).join('')}</div>
      ${action('Залишити заявку','contact')}
    </div>
  </section>
  <section class="section contact-section" id="contact">
    <div class="container contact-grid">
      <div class="contact-copy">
        ${label('07','Заявка')}
        <h2>Потрібна допомога з благоустроєм?</h2>
        <p>Залиште свої контакти та опишіть завдання, щоб підготувати заявку на послугу.</p>
        <div class="contact-art">${serviceArt(5)}</div>
      </div>
      <form class="request-form">
        <h3>Заявка на послугу</h3>
        <div class="form-row">
          <label>Ім’я <input name="name" autocomplete="name" placeholder="Ваше ім’я" required></label>
          <label>Номер телефону <input name="phone" type="tel" autocomplete="tel" placeholder="+380" required></label>
        </div>
        <label>Вид послуги <select name="service" required><option value="">Оберіть послугу</option>${services.map(([name])=>`<option>${name}</option>`).join('')}</select></label>
        <label>Адреса або населений пункт <input name="address" autocomplete="street-address" placeholder="Де потрібно виконати роботи?" required></label>
        <label>Коментар <textarea name="comment" rows="3" placeholder="Опишіть обсяг або особливості робіт"></textarea></label>
        <button class="button primary" type="submit">Підготувати заявку ${icon('arrow')}</button>
        <p class="form-status" role="status">Заявку можна завантажити та передати підприємству.</p>
      </form>
    </div>
  </section>
</main>
<footer class="footer">
  <div class="container">
    <div class="footer-main"><a class="brand" href="#home">${logo()}</a><nav aria-label="Навігація у футері">${nav}</nav></div>
    <div class="organization" id="contacts">
      <div class="organization-title">
        <div class="footer-label">Контакти та реквізити</div>
        <h2>КП «БЛАГО» Терешківської сільської ради</h2>
        <p>Полтавського району Полтавської області</p>
        <p class="registry">ЄДРПОУ: 39249775</p>
      </div>
      <div class="organization-details">
        <div><h3>Юридична та поштова адреса</h3><p>вул. Шевченка, 4, с. Микільське, 38760,<br>Полтавський район, Полтавська область</p></div>
        <div><h3>Телефони та електронна пошта</h3><p><a href="tel:+380993450314">+38 (099) 345-03-14</a><br><a href="tel:+380952092924">+38 (095) 209-29-24</a><br><a href="mailto:kpblago6@gmail.com">kpblago6@gmail.com</a></p></div>
        <div class="bank-details"><h3>Банківські реквізити</h3><p>р/р: <span class="iban">UA953052990000026005041204506</span><br>в АТ КБ «ПРИВАТБАНК»<br>МФО 305299</p></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© КП «БЛАГО» · Благоустрій територій</span><a href="#home">На початок ↑</a></div>
  </div>
</footer>`;

const menu = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu() {
  mobileNav.hidden = true;
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Відкрити меню');
  menu.innerHTML = icon('menu');
}
menu.addEventListener('click',()=>{
  if(!mobileNav.hidden) return closeMenu();
  mobileNav.hidden = false;
  menu.setAttribute('aria-expanded','true');
  menu.setAttribute('aria-label','Закрити меню');
  menu.innerHTML = icon('close');
});
mobileNav.addEventListener('click',e=>{if(e.target.closest('a')) closeMenu();});
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('[name="service"]').value = services[Number(button.dataset.service)][0];
  document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
}));
const compare = document.querySelector('.photo-compare');
document.querySelector('.photo-split').addEventListener('input',e=>{
  compare.style.setProperty('--split',e.target.value+'%');
});
const compareDialog = document.querySelector('.compare-dialog');
document.querySelectorAll('[data-compare-photo]').forEach(button=>button.addEventListener('click',()=>{
  const side = button.dataset.comparePhoto;
  const title = side === 'before' ? 'До догляду' : 'Після догляду';
  const image = compareDialog.querySelector('img');
  image.src = 'results-images/'+side+'.jpg';
  image.alt = title;
  compareDialog.querySelector('p').textContent = title;
  compareDialog.showModal();
}));
compareDialog.querySelector('.compare-close').addEventListener('click',()=>compareDialog.close());
compareDialog.addEventListener('click',e=>{if(e.target===compareDialog) compareDialog.close();});
document.querySelector('.request-form').addEventListener('submit',e=>{
  e.preventDefault();
  const form = e.currentTarget, data = new FormData(form);
  const phone = String(data.get('phone')).replace(/\D/g,'');
  const status = form.querySelector('.form-status');
  if(phone.length < 9 || phone.length > 15) {
    status.textContent = 'Перевірте номер телефону. Він має містити від 9 до 15 цифр.';
    form.elements.phone.focus();
    return;
  }
  const body = ['Заявка на послугу КП БЛАГО','Ім’я: '+data.get('name'),'Телефон: '+data.get('phone'),'Послуга: '+data.get('service'),'Адреса: '+data.get('address'),'Коментар: '+(data.get('comment')||'—')].join('\n');
  const url = URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url; link.download = 'Заявка-КП-БЛАГО.txt'; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status.textContent = 'Файл заявки підготовлено для завантаження. Передайте його підприємству.';
});
