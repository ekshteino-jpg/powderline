// ---------- the eight parks: each one is a layout plus a look. Distances are metres down the hill ----------
// kickers: jumps {d, x, len, h, w}. rollers: snow bumps. rails: anything you grind
//   rails: {x, d0, d1, h, w, kind} or, for bends, {x, w, kind, pts:[[d, height, x?], ...]}
// mood: which light and sky the park stands under (see MOODS in index.html)
//   kinds: rail, box, log, pipe, ledge, bench, neon, wall (a wallride: side +1 = right edge, -1 = left edge)
// drops: the hill itself falls away (short = cliff, long = a landing). stairs: stair sets. pits: crevasses
// solids: things you cannot ride through (containers, a train, rocks). pipes: halfpipe / quarter pipe walls
'use strict';
{
  const arc = (x, d0, len, h, rise, extra) => ({x, ...extra,                       // a rainbow rail
    pts:Array.from({length:17}, (_, i) => [d0 + len * i / 16, h + rise * Math.sin(Math.PI * i / 16)])});
  const rock = (x, d, w = 1.8, h = 1.4) => ({x, w, d0:d, d1:d + w * 0.9, h, kind:'rock'});
  const wall = (side, half, d0, d1, extra) => ({kind:'wall', side, x:side * (half - 0.05), d0, d1, h:1.35, w:0.3, ...extra});
  const handrail = (x, stair, before = 14, after = 6, h = 0.7) => {                // flat top, down the stairs, flat bottom
    const end = stair.d + stair.n * stair.run;
    return {x, pts:[[stair.d - before, h], [stair.d, h], [end, h], [end + after, h * 0.8]]};
  };

  const st = {a:{d:90, n:6, run:1.0, rise:0.3}, b:{d:330, n:9, run:1.0, rise:0.34}, c:{d:600, n:7, run:1.0, rise:0.32},
              big:{d:800, n:22, run:1.1, rise:0.4}, d:{d:1040, n:8, run:1.0, rise:0.34}};


  // ---------- Free Ride: one whole mountain. Wide open, with a line for everyone ----------
  const freeRide = () => {
    let seed = 90210; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const trailAt = d => 16 * Math.sin(d / 230) + 8 * Math.sin(d / 97 + 1);        // the groomed trail winds down the middle
    const jump = (d, x, len, h, w) => ({d, x, len, h, w});
    const kickers = [
      jump(110, -26, 8, 1.6, 10), jump(125, 0, 9, 2.0, 12), jump(110, 26, 8, 1.6, 10), jump(230, -12, 10, 2.4, 12), jump(250, 22, 10, 2.7, 14),
      // the terrain park, in three lines
      jump(380, -36, 9, 2.2, 9), jump(420, 0, 12, 3.0, 14), jump(470, 36, 10, 2.8, 10), jump(540, -36, 10, 2.6, 9), jump(590, 0, 14, 4.2, 16),
      jump(640, 36, 10, 3.0, 10), jump(700, -30, 12, 3.4, 10), jump(720, 48, 14, 4.6, 8), jump(780, 0, 16, 5.0, 18), jump(830, -34, 12, 3.6, 10),
      jump(860, 32, 12, 3.4, 12), jump(930, 0, 18, 6.0, 18),
      // natural hits in the trees
      jump(1090, -22, 12, 2.4, 6), jump(1170, 16, 12, 3.0, 6), jump(1275, -40, 10, 2.6, 6), jump(1330, 38, 14, 3.4, 8), jump(1450, -8, 14, 3.2, 7),
      jump(1510, 26, 12, 3.0, 6), jump(1620, -30, 14, 3.6, 7), jump(1680, 8, 14, 3.6, 9),
      // the big air
      jump(1790, -34, 24, 7.0, 20), jump(1800, 34, 18, 5.0, 14), jump(1990, 0, 28, 9.5, 24), jump(1995, -38, 16, 5.5, 12), jump(2170, 28, 30, 11.5, 22), jump(2175, -26, 20, 6.5, 14),
      jump(2480, 0, 10, 2.6, 8),                                                      // a hit in the middle of the pipe
      // the chutes
      jump(2790, -6, 14, 3.4, 8), jump(2930, 20, 14, 3.8, 8), jump(3060, -24, 16, 4.4, 9),
      // the finale
      jump(3190, 0, 30, 12, 30), jump(3195, -42, 18, 5.5, 12), jump(3330, 0, 20, 6, 30)
    ];
    const drops = [{d:1240, len:7, h:5}, {d:1420, len:6, h:6.5}, {d:1560, len:9, h:5.5},                     // cliffs in the forest
                   {d:1822, len:60, h:12}, {d:2024, len:70, h:15}, {d:2206, len:80, h:18},                      // long landings under the big jumps
                   {d:2720, len:60, h:14}, {d:2850, len:50, h:12}, {d:2990, len:70, h:16},                      // steep chutes
                   {d:3224, len:85, h:20}];
    const rails = [
      // left line
      {x:-36, d0:340, d1:372, h:0.35, w:1.0, kind:'box'}, {x:-36, d0:430, d1:462, h:0.55, w:0.3}, arc(-36, 490, 34, 0.45, 1.6), {x:-36, d0:585, d1:615, h:0.5, w:0.7, kind:'ledge'},
      {x:-36, d0:655, d1:685, h:0.6, w:0.55, kind:'log'},
      // middle line
      {x:0, d0:445, d1:480, h:0.5, w:0.3}, {x:0, d0:520, d1:552, h:0.35, w:1.1, kind:'box'}, {x:0, d0:612, d1:645, h:0.55, w:0.45, kind:'pipe'}, arc(0, 672, 44, 0.5, 2.2),
      // right line
      {x:36, d0:350, d1:385, h:0.55, w:0.45, kind:'pipe'}, {x:36, d0:440, d1:468, h:0.5, w:0.7, kind:'ledge'}, {x:36, d0:520, d1:545, h:0.55, w:0.45, kind:'bench'},
      {x:36, d0:600, d1:632, h:0.55, w:0.3},
      // walls, at the very edge of the mountain
      wall(-1, 55, 500, 620), wall(1, 55, 745, 865),
      // in the trees and on the big air
      {x:-14, d0:1150, d1:1182, h:0.6, w:0.55, kind:'log'}, {x:20, d0:1470, d1:1500, h:0.6, w:0.55, kind:'log'},
      {x:-34, pts:[[1855, 2.2], [1898, 1.6]]}, {x:34, d0:1865, d1:1895, h:2.0, w:0.3}, {x:0, d0:2124, d1:2162, h:1.3, w:1.0, kind:'box'}, arc(28, 2245, 36, 1.2, 2),
      {x:8, pts:[[2780, 1.3], [2812, 0.5]]}, {x:-20, d0:3100, d1:3140, h:0.6, w:0.3}
    ];
    const pipes = [{d0:2300, d1:2650, flat:13, wall:10, h:6.5, open:true}];
    // rocks in the forest and all through the chutes: out of the trail and away from the jumps
    const solids = [];
    const free = (x, d) => Math.abs(x - trailAt(d)) > 11 && !kickers.some(k => Math.abs(x - k.x) < k.w / 2 + 8 && d > k.d - 20 && d < k.d + k.len + 10) &&
      !rails.some(q => q.kind !== 'wall' && q.d0 !== undefined && d > q.d0 - 8 && d < q.d1 + 8 && Math.abs(x - q.x) < 8) && !(d > 2270 && d < 2690) && !drops.some(p => d > p.d - 6 && d < p.d + p.len + 4);
    for (const [from, to, count] of [[1060, 1400, 12], [1400, 1700, 12], [2700, 3150, 34]]) {
      for (let tries = 0, made = 0; made < count && tries < 400; tries++) {
        const d = from + r() * (to - from), x = (r() - 0.5) * 100, w = 1.8 + r() * 1.8;
        if (free(x, d)) { solids.push(rock(x, d, w, 1.4 + r() * 1.3)); made++; }
      }
    }
    return {id:'freeride', mood:'day', name:'Free Ride', level:'Open mountain',
      blurb:'A whole mountain, over three kilometres from top to bottom. The groomed trail winds down the middle: leave it for deep powder, forest, a terrain park, giant air, a halfpipe canyon, steep rocky chutes and a huge finish. Pick your own line. Trees hurt.',
      look:{sky:0x3f7fb8, haze:0xcfe0ea, snow:0xc4d6ee, kicker:0xb0c6e8, hemi:0.66, sun:0.58, sunColor:0xfff0d4, far:300,
            treeRows:0, treeGap:9, treeAway:20, treeSize:0.8, shade:0, dapple:0},
      scenery:'mountain', length:3400, half:55, slope:0.27, bestKey:'powderline-best-free', rollers:[], kickers, drops, rails, pipes, solids};
  };

  window.PARKS = [
    {id:'first', mood:'dawn', name:'First Tracks',   // sunrise: paler and pinker
     level:'Easy', blurb:'A sunny morning with rollers, wide boxes and one long practice rail.',
     look:{sky:0x3f8ad8, haze:0xd3e4f6, snow:0xbfd2f0, kicker:0xaac2ea, hemi:0.62, sun:0.58, sunColor:0xffe3b0, far:340,
           treeRows:2, treeGap:6.5, treeAway:3, treeSize:0.55, shade:0.3, dapple:0.14},
     length:900, half:24, bestKey:'powderline-best-first',
     rollers:[{d:55,len:11,h:0.85}, {d:68,len:11,h:0.95}, {d:81,len:11,h:0.85}, {d:468,len:12,h:0.95}, {d:482,len:12,h:0.95}, {d:826,len:11,h:0.85}, {d:839,len:11,h:0.85}],
     kickers:[{d:130,x:0,len:7,h:1.0,w:10}, {d:230,x:-9,len:7,h:1.2,w:9}, {d:230,x:9,len:6,h:0.8,w:8}, {d:380,x:0,len:8,h:1.5,w:12},
              {d:640,x:-9,len:8,h:1.4,w:9}, {d:760,x:2,len:10,h:1.9,w:12}],
     rails:[{x:7,d0:158,d1:178,h:0.3,w:1.1,kind:'box'}, {x:-6,d0:298,d1:322,h:0.34,w:0.9,kind:'box'}, {x:9,d0:300,d1:320,h:0.4,w:0.36},
            {x:-10,d0:420,d1:446,h:0.4,w:0.36}, {x:0,d0:515,d1:610,h:0.42,w:0.4}, {x:7,d0:688,d1:712,h:0.4,w:0.8,kind:'box'}]},

    {id:'pine', mood:'sunset', name:'Pine Run',
     level:'Easy to medium', blurb:'Deep forest: jumps, rails, log slides and the Fallen Giant.',
     look:{sky:0x6f8bab, haze:0xc3cedb, snow:0xc6d4e8, kicker:0xbfcfe6, hemi:0.66, sun:0.55, sunColor:0xfff2dd, far:250,
           treeRows:3, treeGap:3.4, treeAway:2.6, treeSize:0.72, shade:0.36, dapple:0.3},
     length:1500, half:20, bestKey:'powderline-scooter-best',
     rollers:[],
     kickers:[{d:70,x:0,len:9,h:2.0,w:9}, {d:200,x:-7,len:10,h:2.4,w:8}, {d:200,x:8,len:7,h:1.4,w:7}, {d:380,x:3,len:12,h:3.0,w:10},
              {d:520,x:-9,len:8,h:1.8,w:7}, {d:600,x:6,len:10,h:2.4,w:8}, {d:790,x:0,len:13,h:3.4,w:11}, {d:960,x:-6,len:10,h:2.4,w:8},
              {d:960,x:8,len:10,h:2.4,w:8}, {d:1090,x:0,len:14,h:3.8,w:12}, {d:1245,x:6,len:11,h:2.8,w:9}, {d:1420,x:0,len:14,h:3.8,w:12}],
     rails:[{x:6,d0:130,d1:160}, {x:-12,d0:240,d1:264,h:0.55,w:0.5,kind:'log'}, {x:-2,d0:290,d1:330}, {x:9,d0:460,d1:490},
            {x:11,d0:640,d1:668,h:0.6,w:0.55,kind:'log'}, {x:-3,d0:690,d1:730}, {x:5,d0:880,d1:915}, {x:-8,d0:1030,d1:1060},
            {x:9,d0:1160,d1:1186,h:0.55,w:0.5,kind:'log'}, {x:-3,d0:1295,d1:1362,h:0.8,w:1.15,kind:'log'}]},

    {id:'yard', mood:'grey', name:'Rail Yard', level:'Medium', blurb:'A grey freight yard: down rails, kinks, rainbows, containers and a rail across the roof of a train.',
     look:{sky:0x77818c, haze:0xb9bfc6, snow:0xc4cad4, kicker:0xb6bfce, hemi:0.78, sun:0.38, sunColor:0xe8edf5, far:230,
           treeRows:0, treeGap:9, treeAway:20, treeSize:0.6, shade:0, dapple:0},
     pano:'saturate(0.12) brightness(0.98) contrast(0.88)', scenery:'yard',
     length:1300, half:18, bestKey:'powderline-best-yard',
     rollers:[],
     kickers:[{d:60,x:4,len:7,h:1.0,w:8}, {d:310,x:0,len:9,h:1.8,w:9}, {d:404,x:-11,len:10,h:1.9,w:5}, {d:575,x:6,len:10,h:2.2,w:8},
              {d:575,x:-8,len:8,h:1.5,w:7}, {d:688,x:9,len:9,h:1.7,w:5}, {d:882,x:0,len:12,h:2.4,w:5}, {d:1075,x:0,len:11,h:2.8,w:10}, {d:1200,x:-6,len:10,h:2.4,w:8}],
     rails:[{x:-6,d0:80,d1:104,h:0.35,w:1,kind:'box'}, {x:5, pts:[[130,1.0],[158,0.35]]}, {x:-4, pts:[[190,0.9],[200,0.45],[214,0.45],[224,0.9]]},
            {x:8,d0:250,d1:285,h:0.55,w:0.45,kind:'pipe'}, arc(0, 355, 30, 0.45, 1.6), {x:-11, pts:[[421,2.0],[434,2.0],[450,0.45]]},
            {x:7, pts:[[480,1.0],[505,0.4]]}, {x:-7, pts:[[518,0.45],[533,1.1],[548,0.45]]}, {x:-3,d0:620,d1:665,h:0.6,w:0.45,kind:'pipe'},
            {x:9, pts:[[702,1.8],[712,1.8],[726,0.45]]}, arc(6, 745, 36, 0.5, 2.2), {x:-5, pts:[[800,0.9],[812,0.45],[822,0.9],[834,0.45],[848,0.45]]},
            {x:0, pts:[[903,2.6],[977,2.6],[992,0.7]]},                                   // the train roof
            {x:-8, pts:[[1020,1.0],[1050,0.4]]}, {x:7,d0:1130,d1:1172,h:0.6,w:0.45,kind:'pipe'}, arc(0, 1236, 34, 0.5, 1.8)],
     solids:[{x:-11,w:2.8,d0:420,d1:434,h:1.7,kind:'container'}, {x:9,w:2.8,d0:701,d1:712,h:1.5,kind:'container'},
             {x:0,w:3.2,d0:902,d1:978,h:2.3,kind:'train'}]},

    {id:'sunset', mood:'deep', name:'Sunset Boulevard',   // the deepest orange, with the buildings' shadows across the street
     level:'Medium', blurb:'A snowed-in street at golden hour: stair sets, handrails, ledges, benches and wallrides.',
     look:{sky:0x6a4a8c, haze:0xffa862, snow:0xcad7ee, kicker:0xb8c6e4, hemi:0.66, sun:0.6, sunColor:0xffe6d6, far:230,
           treeRows:0, treeGap:9, treeAway:20, treeSize:0.6, shade:0, dapple:0},
     scenery:'street', length:1260, half:13, bestKey:'powderline-best-sunset',
     rollers:[],
     kickers:[{d:60,x:0,len:7,h:1.0,w:9}, {d:222,x:9.5,len:8,h:1.3,w:6}, {d:420,x:0,len:8,h:1.7,w:9}, {d:522,x:-9.5,len:8,h:1.3,w:6},
              {d:690,x:4,len:9,h:2.0,w:8}, {d:930,x:-3,len:10,h:2.3,w:9}, {d:1160,x:0,len:11,h:2.6,w:10}],
     stairs:Object.values(st),
     rails:[handrail(-5, st.a), handrail(5, st.a), {x:-8,d0:130,d1:156,h:0.5,w:0.7,kind:'ledge'}, {x:6,d0:178,d1:190,h:0.55,w:0.45,kind:'bench'},
            {x:-2,d0:200,d1:212,h:0.55,w:0.45,kind:'bench'}, wall(1, 13, 238, 285), handrail(0, st.b), {x:-9,d0:380,d1:408,h:0.5,w:0.7,kind:'ledge'},
            {x:8,d0:450,d1:482,h:0.55,w:0.32}, wall(-1, 13, 538, 590), handrail(-6, st.c), handrail(6, st.c),
            {x:0,d0:650,d1:676,h:0.55,w:0.45,kind:'bench'}, handrail(0, st.big, 20, 12, 0.75),            // the long one
            {x:-7,d0:870,d1:900,h:0.5,w:0.7,kind:'ledge'}, wall(1, 13, 948, 1000), handrail(4, st.d), {x:-4,d0:1090,d1:1130,h:0.5,w:0.7,kind:'ledge'},
            {x:7,d0:1190,d1:1215,h:0.55,w:0.45,kind:'bench'}]},

    {id:'neon', mood:'night', name:'Neon Nights', level:'Medium to hard', blurb:'A night park under floodlights: glowing rails, lit jumps, long wallrides and the neon rainbow.',
     look:{sky:0x090b24, haze:0x2b2160, snow:0x8089ad, kicker:0x6a73a0, hemi:0.55, sun:0.28, sunColor:0x9fb4ff, far:210,
           treeRows:1, treeGap:9, treeAway:7, treeSize:0.6, shade:0, dapple:0},
     pano:'saturate(0.7) brightness(0.24) hue-rotate(228deg)', scenery:'neon', night:true,
     length:1300, half:18, bestKey:'powderline-best-neon',
     rollers:[{d:560,len:11,h:0.8}, {d:574,len:11,h:0.9}, {d:588,len:11,h:0.8}],
     kickers:[{d:80,x:0,len:9,h:1.9,w:10}, {d:230,x:-7,len:10,h:2.4,w:8}, {d:230,x:8,len:8,h:1.7,w:7}, {d:408,x:-14.5,len:9,h:1.5,w:6},
              {d:640,x:0,len:13,h:3.4,w:11}, {d:790,x:6,len:11,h:2.8,w:9}, {d:892,x:14.5,len:9,h:1.5,w:6}, {d:1150,x:0,len:14,h:3.8,w:12}],
     rails:[{x:5,d0:130,d1:166,h:0.55,w:0.26,kind:'neon'}, {x:-9,d0:170,d1:196,h:0.4,w:0.9,kind:'box'}, arc(-3, 285, 32, 0.45, 1.8, {kind:'neon', w:0.26}),
            {x:2, w:0.26, kind:'neon', pts:Array.from({length:21}, (_, i) => [335 + i * 3, 0.6, 2 + 2.2 * Math.sin(i / 20 * Math.PI * 2)])},   // S rail
            wall(-1, 18, 425, 525, {h:1.5}), {x:6, pts:[[470,1.0],[505,0.35]], w:0.26, kind:'neon'}, {x:-2,d0:690,d1:735,h:0.55,w:0.26,kind:'neon'},
            arc(-8, 740, 30, 0.45, 1.5, {kind:'neon', w:0.26}), {x:3, pts:[[840,0.9],[852,0.45],[866,0.45],[878,0.9]], w:0.26, kind:'neon'},
            wall(1, 18, 910, 975, {h:1.5}), arc(0, 1010, 62, 0.5, 4.2, {kind:'neon', w:0.3, rings:true}),      // the neon rainbow
            {x:-6,d0:1200,d1:1245,h:0.55,w:0.26,kind:'neon'}, {x:6,d0:1200,d1:1245,h:0.55,w:0.26,kind:'neon'}]},

    {id:'gulch', mood:'day', name:'The Gulch', level:'Hard', blurb:'A deep snow canyon. Carve up the walls of the long halfpipe, and hop near the top to air out.',
     look:{sky:0x3f7fb8, haze:0xcfe0ea, snow:0xc4d6ee, kicker:0xb0c6e8, hemi:0.66, sun:0.58, sunColor:0xfff0d4, far:260,
           treeRows:0, treeGap:9, treeAway:20, treeSize:0.6, shade:0, dapple:0},
     pano:'grayscale(1) brightness(1.12) sepia(1) hue-rotate(170deg) saturate(1.5)', scenery:'canyon',
     length:1300, half:14, bestKey:'powderline-best-gulch',
     boulders:[250, 620, 980],rollers:[],
     kickers:[{d:735,x:-8,len:9,h:1.8,w:8}, {d:920,x:6,len:10,h:2.2,w:8}, {d:1235,x:0,len:12,h:3.0,w:12}],
     pipes:[{d0:70,d1:700,flat:4.5,wall:6.5,h:3.6}, {d0:755,d1:835,flat:4,wall:6,h:3.2,side:1}, {d0:840,d1:915,flat:4,wall:6,h:3.2,side:-1},
            {d0:950,d1:1200,flat:5.5,wall:5.5,h:3.0}],
     rails:[{x:0,d0:200,d1:232,h:0.5,w:0.3}, {x:-1.5,d0:420,d1:455,h:0.5,w:0.3}, {x:1.5,d0:600,d1:632,h:0.6,w:0.55,kind:'log'},
            {x:0, pts:[[1040,0.9],[1075,0.4]]}]},

    {id:'summit', mood:'sunset', name:'Big Air Summit',
     level:'Hard', blurb:'Above the clouds: huge jumps with long steep landings, and one enormous final kicker. Built for triples.',
     look:{sky:0x1f4f9e, haze:0xe9f1fb, snow:0xcfdcf2, kicker:0xb4c8ea, hemi:0.66, sun:0.62, sunColor:0xfff0d4, far:420,
           treeRows:0, treeGap:9, treeAway:20, treeSize:0.6, shade:0, dapple:0},
     scenery:'summit',
     length:1650, half:22, slope:0.32, bestKey:'powderline-best-summit',
     rollers:[],
     kickers:[{d:140,x:0,len:14,h:3.6,w:14}, {d:380,x:0,len:16,h:4.4,w:14}, {d:640,x:-9,len:15,h:4.0,w:10}, {d:640,x:9,len:17,h:5.0,w:10},
              {d:900,x:0,len:19,h:5.6,w:15}, {d:1300,x:0,len:24,h:7.6,w:18}],
     drops:[{d:158,len:36,h:4}, {d:400,len:42,h:6}, {d:661,len:42,h:6}, {d:923,len:48,h:8}, {d:1330,len:70,h:14}],
     rails:[{x:12,d0:250,d1:285,h:0.55,w:0.3}, {x:-13,d0:520,d1:556,h:0.4,w:0.9,kind:'box'}, {x:0,d0:780,d1:820,h:0.55,w:0.3},
            arc(0, 1110, 40, 0.5, 2.0)]},

    {id:'avalanche', mood:'storm', name:'Avalanche Alley', level:'Expert', expert:true, avalanche:true,
     blurb:'Experts only. An avalanche is chasing you through crevasses, cliffs, rocks and thin rails. No landing help, tighter landings, no second chances for slow riders.',
     look:{sky:0x333d4c, haze:0x8d97a5, snow:0xaebbd0, kicker:0x9eadc8, hemi:0.7, sun:0.34, sunColor:0xdfe8ff, far:150,
           treeRows:2, treeGap:5.5, treeAway:2.2, treeSize:0.6, shade:0, dapple:0},
     pano:'grayscale(1) brightness(0.55) contrast(0.9)', scenery:'storm',
     length:1700, half:10, slope:0.4, bestKey:'powderline-best-avalanche',
     rollers:[],
     kickers:[{d:186,x:0,len:8,h:1.4,w:20}, {d:318,x:-6.5,len:9,h:2.2,w:5}, {d:688,x:0,len:9,h:1.4,w:20}, {d:928,x:-5,len:10,h:2.0,w:8},
              {d:1146,x:-6.5,len:10,h:2.4,w:5}, {d:1440,x:0,len:12,h:2.8,w:20}],
     pits:[{d:196,len:10,depth:9}, {d:330,len:22,depth:12}, {d:700,len:13,depth:10}, {d:940,len:15,depth:10}, {d:1159,len:24,depth:14},
           {d:1456,len:17,depth:12}],
     drops:[{d:262,len:0.8,h:3.2}, {d:520,len:0.8,h:3}, {d:562,len:0.8,h:3.5}, {d:1010,len:0.8,h:4}, {d:1300,len:0.8,h:3}, {d:1370,len:0.8,h:3.5}],
     rails:[{x:0, w:0.2, pts:[[315,0.55],[362,0.55]]},                                                // across the first great crevasse
            {x:3,d0:600,d1:626,h:0.6,w:0.45,kind:'log'}, {x:-3, w:0.2, pts:[[1060,0.9],[1102,0.35]]}, {x:4, w:0.2, d0:1070,d1:1098,h:0.6},
            {x:2, w:0.2, pts:[[1144,0.55],[1194,0.55]]}, {x:-4, w:0.2, d0:1390,d1:1420,h:0.6}],
     solids:[rock(-3,80), rock(4,100), rock(-5,118,2.2), rock(1,138), rock(7,156), rock(-7,156),
             rock(-5,408,2.4), rock(6,408,2.4), rock(0,428,2.6,1.8), rock(-7,446,3), rock(-2,446), rock(7,464,3), rock(2,464),
             rock(-4,484,2.2), rock(5,496), rock(-6,640), rock(2,656,2.4), rock(-2,672),
             rock(-6,765,2.4), rock(3,765), rock(-1,782,2.2), rock(7,782), rock(-5,800), rock(4,800,2.4), rock(0,818,2.6,1.8), rock(-7,834),
             rock(6,834), rock(-3,852,2.4), rock(3,868), rock(-1,986), rock(5,1032,2.2), rock(-6,1032,2.2), rock(0,1120),
             rock(-4,1230,2.4), rock(5,1246), rock(0,1264,2.2), rock(-7,1280), rock(4,1334), rock(-3,1350,2.4), rock(6,1400,2.2),
             rock(0,1422), rock(-5,1510), rock(3,1528,2.4), rock(-1,1548), rock(7,1566), rock(-6,1584,2.6,1.8), rock(2,1602), rock(-3,1630)]}
  ];
  window.PARKS.push(freeRide());       // the last one in the list
}
