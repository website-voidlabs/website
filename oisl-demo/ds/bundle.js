/* @ds-bundle: {"format":4,"namespace":"Voidlabs","components":[{"name":"Logo"},{"name":"OrbitLoader"},{"name":"Icon"},{"name":"Button"},{"name":"StatusPill"},{"name":"Notice"},{"name":"Telemetry"},{"name":"Countdown"},{"name":"TextField"},{"name":"NavBar"},{"name":"OrbitField"},{"name":"GroundTrack"},{"name":"MoonGrid"},{"name":"Eclipse"},{"name":"OrbitDivider"},{"name":"TransitStrip"},{"name":"ImageFrame"}]} */
(function () {
  var React = window.React, h = React.createElement;
  var GEO = {"wordmark":{"vb":[-4,-174.38,896.06,212.02],"letters":"M1.29 -100H39.58L64.42 -32.5L89.27 -100H127.39L85.43 0H43.49Z M372.14 2.92Q357.67 2.92 346.95 -4.14Q336.22 -11.21 330.28 -23.19Q324.34 -35.18 324.34 -49.94Q324.34 -64.7 330.28 -76.68Q336.22 -88.67 346.95 -95.8Q357.67 -102.92 372.14 -102.92Q381.86 -102.92 389.37 -99.88Q396.89 -96.84 401.53 -92.7Q406.16 -88.56 407.21 -85.1V-167.6H442.96V0H407.57V-16.48Q405.26 -11.98 400.02 -7.49Q394.79 -3.01 387.62 -0.04Q380.45 2.92 372.14 2.92ZM382.95 -25.25Q389.85 -25.25 395.33 -28.44Q400.82 -31.62 404.01 -37.23Q407.21 -42.84 407.21 -49.94Q407.21 -57.03 404.01 -62.64Q400.82 -68.25 395.33 -71.5Q389.85 -74.75 382.95 -74.75Q376.42 -74.75 371.08 -71.54Q365.74 -68.33 362.6 -62.72Q359.46 -57.11 359.46 -49.94Q359.46 -42.77 362.6 -37.16Q365.74 -31.55 371.08 -28.4Q376.42 -25.25 382.95 -25.25Z M499.73 0H463.85V-167.6H499.73Z M601.09 0V-16.48Q600.02 -13.92 595.59 -9.25Q591.17 -4.58 583.8 -0.83Q576.43 2.92 566.5 2.92Q552.03 2.92 541.03 -4.14Q530.03 -11.21 523.9 -23.19Q517.77 -35.18 517.77 -49.94Q517.77 -64.7 523.9 -76.68Q530.03 -88.67 541.03 -95.8Q552.03 -102.92 566.5 -102.92Q576.09 -102.92 583.18 -99.85Q590.27 -96.77 594.73 -92.63Q599.2 -88.48 600.75 -85.1V-100H636.32V0ZM552.9 -49.94Q552.9 -42.77 556.19 -37.16Q559.48 -31.55 564.94 -28.4Q570.4 -25.25 576.97 -25.25Q583.87 -25.25 589.19 -28.44Q594.5 -31.62 597.55 -37.23Q600.6 -42.84 600.6 -49.94Q600.6 -57.03 597.55 -62.64Q594.5 -68.25 589.19 -71.5Q583.87 -74.75 576.97 -74.75Q570.4 -74.75 564.94 -71.54Q559.48 -68.33 556.19 -62.72Q552.9 -57.11 552.9 -49.94Z M658.95 0V-167.6H694.7V-85.1Q695.78 -88.56 700.4 -92.7Q705.02 -96.84 712.58 -99.88Q720.14 -102.92 729.77 -102.92Q744.27 -102.92 755.02 -95.8Q765.77 -88.67 771.67 -76.68Q777.57 -64.7 777.57 -49.94Q777.57 -35.18 771.67 -23.19Q765.77 -11.21 755.02 -4.14Q744.27 2.92 729.77 2.92Q721.54 2.92 714.33 -0.04Q707.12 -3.01 701.93 -7.49Q696.74 -11.98 694.33 -16.48V0ZM742.45 -49.94Q742.45 -57.11 739.31 -62.72Q736.17 -68.33 730.85 -71.54Q725.53 -74.75 718.96 -74.75Q712.05 -74.75 706.57 -71.5Q701.09 -68.25 697.9 -62.64Q694.7 -57.03 694.7 -49.94Q694.7 -42.84 697.9 -37.23Q701.09 -31.62 706.57 -28.44Q712.05 -25.25 718.96 -25.25Q725.53 -25.25 730.85 -28.4Q736.17 -31.55 739.31 -37.16Q742.45 -42.77 742.45 -49.94Z M838.54 -102.92Q848.15 -102.92 856.21 -101.27Q864.27 -99.62 869.76 -97.54Q875.25 -95.46 876.92 -94.15L865.15 -72.96Q862.81 -74.75 856.56 -77.39Q850.31 -80.02 842.61 -80.02Q836.48 -80.02 832.3 -78.15Q828.13 -76.28 828.13 -72.3Q828.13 -68.39 832.73 -66.01Q837.33 -63.62 845.9 -61.9Q853.31 -60.35 860.82 -57.17Q868.33 -53.99 873.37 -47.89Q878.41 -41.8 878.41 -31.56Q878.41 -21.2 873.91 -14.47Q869.42 -7.74 862.12 -3.95Q854.82 -0.17 846.22 1.37Q837.61 2.92 829.48 2.92Q818.23 2.92 809.85 0.86Q801.46 -1.2 796.25 -3.85Q791.04 -6.49 788.95 -8.12L800.58 -31.78Q803.75 -29.05 810.93 -25.7Q818.11 -22.36 826.27 -22.36Q834.24 -22.36 838.67 -24.82Q843.09 -27.29 843.09 -31.39Q843.09 -34.5 840.98 -36.47Q838.86 -38.45 834.94 -39.8Q831.02 -41.15 825.65 -42.26Q820.68 -43.37 815.19 -45.43Q809.69 -47.49 804.88 -51.05Q800.06 -54.61 797.05 -60.09Q794.04 -65.57 794.04 -73.27Q794.04 -83.11 800.37 -89.69Q806.69 -96.26 816.86 -99.59Q827.04 -102.92 838.54 -102.92Z M268.05 0V-100H303.78V0Z","planet":"M192.53 2.92Q176.22 2.92 163.53 -3.84Q150.84 -10.61 143.62 -22.51Q136.4 -34.4 136.4 -49.7Q136.4 -64.99 143.62 -77.03Q150.84 -89.06 163.53 -95.99Q176.22 -102.92 192.53 -102.92Q208.84 -102.92 221.34 -95.99Q233.84 -89.06 240.91 -77.03Q247.99 -64.99 247.99 -49.7Q247.99 -34.4 240.91 -22.51Q233.84 -10.61 221.34 -3.84Q208.84 2.92 192.53 2.92Z","orbit":[229.9,-62.1],"moon":[285.98,-149.38]},"short":{"vb":[-4,-174.38,462.2,212.02],"letters":"M1.29 -100H39.58L64.42 -32.5L89.27 -100H127.39L85.43 0H43.49Z M372.14 2.92Q357.67 2.92 346.95 -4.14Q336.22 -11.21 330.28 -23.19Q324.34 -35.18 324.34 -49.94Q324.34 -64.7 330.28 -76.68Q336.22 -88.67 346.95 -95.8Q357.67 -102.92 372.14 -102.92Q381.86 -102.92 389.37 -99.88Q396.89 -96.84 401.53 -92.7Q406.16 -88.56 407.21 -85.1V-167.6H442.96V0H407.57V-16.48Q405.26 -11.98 400.02 -7.49Q394.79 -3.01 387.62 -0.04Q380.45 2.92 372.14 2.92ZM382.95 -25.25Q389.85 -25.25 395.33 -28.44Q400.82 -31.62 404.01 -37.23Q407.21 -42.84 407.21 -49.94Q407.21 -57.03 404.01 -62.64Q400.82 -68.25 395.33 -71.5Q389.85 -74.75 382.95 -74.75Q376.42 -74.75 371.08 -71.54Q365.74 -68.33 362.6 -62.72Q359.46 -57.11 359.46 -49.94Q359.46 -42.77 362.6 -37.16Q365.74 -31.55 371.08 -28.4Q376.42 -25.25 382.95 -25.25Z M268.05 0V-100H303.78V0Z","planet":"M192.53 2.92Q176.22 2.92 163.53 -3.84Q150.84 -10.61 143.62 -22.51Q136.4 -34.4 136.4 -49.7Q136.4 -64.99 143.62 -77.03Q150.84 -89.06 163.53 -95.99Q176.22 -102.92 192.53 -102.92Q208.84 -102.92 221.34 -95.99Q233.84 -89.06 240.91 -77.03Q247.99 -64.99 247.99 -49.7Q247.99 -34.4 240.91 -22.51Q233.84 -10.61 221.34 -3.84Q208.84 2.92 192.53 2.92Z","orbit":[229.9,-62.1],"moon":[285.98,-149.38]},"symbol":{"vb":[107.7,-174.38,244.39,212.02],"letters":"","planet":"M192.53 2.92Q176.22 2.92 163.53 -3.84Q150.84 -10.61 143.62 -22.51Q136.4 -34.4 136.4 -49.7Q136.4 -64.99 143.62 -77.03Q150.84 -89.06 163.53 -95.99Q176.22 -102.92 192.53 -102.92Q208.84 -102.92 221.34 -95.99Q233.84 -89.06 240.91 -77.03Q247.99 -64.99 247.99 -49.7Q247.99 -34.4 240.91 -22.51Q233.84 -10.61 221.34 -3.84Q208.84 2.92 192.53 2.92Z","orbit":[229.9,-62.1],"moon":[285.98,-149.38]},"stacked":{"vb":[-4,-174.38,462.2,403.38],"letters":"M1.29 -100H39.58L64.42 -32.5L89.27 -100H127.39L85.43 0H43.49Z M372.14 2.92Q357.67 2.92 346.95 -4.14Q336.22 -11.21 330.28 -23.19Q324.34 -35.18 324.34 -49.94Q324.34 -64.7 330.28 -76.68Q336.22 -88.67 346.95 -95.8Q357.67 -102.92 372.14 -102.92Q381.86 -102.92 389.37 -99.88Q396.89 -96.84 401.53 -92.7Q406.16 -88.56 407.21 -85.1V-167.6H442.96V0H407.57V-16.48Q405.26 -11.98 400.02 -7.49Q394.79 -3.01 387.62 -0.04Q380.45 2.92 372.14 2.92ZM382.95 -25.25Q389.85 -25.25 395.33 -28.44Q400.82 -31.62 404.01 -37.23Q407.21 -42.84 407.21 -49.94Q407.21 -57.03 404.01 -62.64Q400.82 -68.25 395.33 -71.5Q389.85 -74.75 382.95 -74.75Q376.42 -74.75 371.08 -71.54Q365.74 -68.33 362.6 -62.72Q359.46 -57.11 359.46 -49.94Q359.46 -42.77 362.6 -37.16Q365.74 -31.55 371.08 -28.4Q376.42 -25.25 382.95 -25.25Z M268.05 0V-100H303.78V0Z","planet":"M192.53 2.92Q176.22 2.92 163.53 -3.84Q150.84 -10.61 143.62 -22.51Q136.4 -34.4 136.4 -49.7Q136.4 -64.99 143.62 -77.03Q150.84 -89.06 163.53 -95.99Q176.22 -102.92 192.53 -102.92Q208.84 -102.92 221.34 -95.99Q233.84 -89.06 240.91 -77.03Q247.99 -64.99 247.99 -49.7Q247.99 -34.4 240.91 -22.51Q233.84 -10.61 221.34 -3.84Q208.84 2.92 192.53 2.92Z","orbit":[229.9,-62.1],"moon":[285.98,-149.38],"extra":"M46.26 0H10.38V-167.6H46.26Z M147.62 0V-16.48Q146.55 -13.92 142.12 -9.25Q137.7 -4.58 130.33 -0.83Q122.96 2.92 113.03 2.92Q98.56 2.92 87.56 -4.14Q76.56 -11.21 70.43 -23.19Q64.3 -35.18 64.3 -49.94Q64.3 -64.7 70.43 -76.68Q76.56 -88.67 87.56 -95.8Q98.56 -102.92 113.03 -102.92Q122.62 -102.92 129.71 -99.85Q136.8 -96.77 141.26 -92.63Q145.72 -88.48 147.28 -85.1V-100H182.84V0ZM99.43 -49.94Q99.43 -42.77 102.72 -37.16Q106 -31.55 111.47 -28.4Q116.93 -25.25 123.5 -25.25Q130.4 -25.25 135.72 -28.44Q141.03 -31.62 144.08 -37.23Q147.13 -42.84 147.13 -49.94Q147.13 -57.03 144.08 -62.64Q141.03 -68.25 135.72 -71.5Q130.4 -74.75 123.5 -74.75Q116.93 -74.75 111.47 -71.54Q106 -68.33 102.72 -62.72Q99.43 -57.11 99.43 -49.94Z M205.48 0V-167.6H241.23V-85.1Q242.31 -88.56 246.93 -92.7Q251.55 -96.84 259.11 -99.88Q266.67 -102.92 276.3 -102.92Q290.8 -102.92 301.55 -95.8Q312.3 -88.67 318.2 -76.68Q324.1 -64.7 324.1 -49.94Q324.1 -35.18 318.2 -23.19Q312.3 -11.21 301.55 -4.14Q290.8 2.92 276.3 2.92Q268.07 2.92 260.86 -0.04Q253.64 -3.01 248.45 -7.49Q243.27 -11.98 240.86 -16.48V0ZM288.98 -49.94Q288.98 -57.11 285.84 -62.72Q282.7 -68.33 277.38 -71.54Q272.06 -74.75 265.49 -74.75Q258.58 -74.75 253.1 -71.5Q247.62 -68.25 244.42 -62.64Q241.23 -57.03 241.23 -49.94Q241.23 -42.84 244.42 -37.23Q247.62 -31.62 253.1 -28.44Q258.58 -25.25 265.49 -25.25Q272.06 -25.25 277.38 -28.4Q282.7 -31.55 285.84 -37.16Q288.98 -42.77 288.98 -49.94Z M385.07 -102.92Q394.67 -102.92 402.74 -101.27Q410.8 -99.62 416.29 -97.54Q421.78 -95.46 423.45 -94.15L411.68 -72.96Q409.34 -74.75 403.09 -77.39Q396.84 -80.02 389.14 -80.02Q383.01 -80.02 378.83 -78.15Q374.66 -76.28 374.66 -72.3Q374.66 -68.39 379.26 -66.01Q383.86 -63.62 392.43 -61.9Q399.83 -60.35 407.35 -57.17Q414.86 -53.99 419.9 -47.89Q424.94 -41.8 424.94 -31.56Q424.94 -21.2 420.44 -14.47Q415.95 -7.74 408.65 -3.95Q401.35 -0.17 392.75 1.37Q384.14 2.92 376.01 2.92Q364.76 2.92 356.37 0.86Q347.99 -1.2 342.78 -3.85Q337.57 -6.49 335.48 -8.12L347.11 -31.78Q350.28 -29.05 357.46 -25.7Q364.64 -22.36 372.8 -22.36Q380.77 -22.36 385.2 -24.82Q389.62 -27.29 389.62 -31.39Q389.62 -34.5 387.51 -36.47Q385.39 -38.45 381.47 -39.8Q377.55 -41.15 372.17 -42.26Q367.21 -43.37 361.72 -45.43Q356.22 -47.49 351.41 -51.05Q346.59 -54.61 343.58 -60.09Q340.57 -65.57 340.57 -73.27Q340.57 -83.11 346.89 -89.69Q353.22 -96.26 363.39 -99.59Q373.57 -102.92 385.07 -102.92Z","extraY":222},"geo":{"a":136.0,"b":52.5,"rot":-36.5,"sw":9.0,"moonR":21.0}};
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  var uid = 0;
  function useId() { if (React.useId) return React.useId().replace(/:/g, ''); var r = React.useRef(null); if (!r.current) r.current = 'vl' + (++uid); return r.current; }

  /* ------------------------------------------------------------ Logo */
  function Logo(props) {
    var variant = props.variant || 'wordmark', tone = props.tone || 'color', size = props.size || 40;
    var title = props.title || 'voidlabs';
    var g = GEO[variant] || GEO.wordmark, k = GEO.geo, vb = g.vb, id = 'vlgap' + useId();
    var width = size * vb[2] / vb[3];
    var ringStroke = tone === 'mono' ? 'currentColor' : 'var(--orbit, #ff3131)';
    var ring = h('ellipse', { cx: g.orbit[0], cy: g.orbit[1], rx: k.a, ry: k.b, fill: 'none', stroke: ringStroke,
      strokeWidth: props.ringWeight || k.sw, transform: 'rotate(' + k.rot + ' ' + g.orbit[0] + ' ' + g.orbit[1] + ')' });
    var kids = [];
    if (tone === 'mono') {
      kids.push(h('defs', { key: 'd' }, h('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -600, y: -600, width: 2400, height: 1600 },
        h('rect', { x: -600, y: -600, width: 2400, height: 1600, fill: '#fff' }),
        h('path', { d: g.planet + ' ' + (variant === 'symbol' ? '' : g.letters), fill: '#000', stroke: '#000', strokeWidth: k.sw * 1.2, strokeLinejoin: 'round' }),
        h('circle', { cx: g.moon[0], cy: g.moon[1], r: k.moonR, fill: '#000', stroke: '#000', strokeWidth: k.sw * 1.2 }))));
      kids.push(h('g', { key: 'r', mask: 'url(#' + id + ')' }, ring));
    } else kids.push(h('g', { key: 'r' }, ring));
    kids.push(h('path', { key: 'l', d: (g.letters || '') + ' ' + g.planet, fill: 'currentColor' }));
    if (g.extra) kids.push(h('path', { key: 'x', d: g.extra, transform: 'translate(0 ' + g.extraY + ')', fill: 'currentColor' }));
    kids.push(h('circle', { key: 'm', cx: g.moon[0], cy: g.moon[1], r: k.moonR, fill: 'currentColor' }));
    return h('svg', { className: cx('vl-logo', props.className), viewBox: vb.join(' '), width: width, height: size,
      role: 'img', 'aria-label': title, style: props.style }, kids);
  }

  /* ------------------------------------------------------------ Icon */
  var ICONS = {
    orbit: [['ellipse', { cx: 12, cy: 12, rx: 10, ry: 4, transform: 'rotate(-36.5 12 12)' }], ['circle', { cx: 12, cy: 12, r: 3.2, fill: 'currentColor', stroke: 'none' }], ['circle', { cx: 18.6, cy: 6.6, r: 1.8, fill: 'currentColor', stroke: 'none' }]],
    satellite: [['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1, transform: 'rotate(45 12 12)' }], ['path', { d: 'M8.5 8.5 5 5M15.5 15.5 19 19' }], ['rect', { x: 1.6, y: 1.6, width: 5, height: 5, rx: .5, transform: 'rotate(45 4.1 4.1)' }], ['rect', { x: 17.4, y: 17.4, width: 5, height: 5, rx: .5, transform: 'rotate(45 19.9 19.9)' }]],
    launch: [['path', { d: 'M12 2.5c2.8 2.6 4 5.8 4 9.5v4.5H8V12c0-3.7 1.2-6.9 4-9.5Z' }], ['path', { d: 'M8 13.5 5 16.5v3l3-1.5M16 13.5l3 3v3l-3-1.5M10.5 20h3' }], ['circle', { cx: 12, cy: 9.5, r: 1.6 }]],
    'ground-station': [['path', { d: 'M4.5 6.5a9 9 0 0 0 13 13Z' }], ['path', { d: 'M11 13l5.5-5.5' }], ['circle', { cx: 18, cy: 6, r: 1.6, fill: 'currentColor', stroke: 'none' }], ['path', { d: 'M8 21.5h6' }]],
    signal: [['circle', { cx: 12, cy: 14, r: 1.8, fill: 'currentColor', stroke: 'none' }], ['path', { d: 'M8.2 10.2a5.4 5.4 0 0 1 7.6 0M5.3 7.3a9.5 9.5 0 0 1 13.4 0' }], ['path', { d: 'M12 16v5' }]],
    telemetry: [['path', { d: 'M3 3v18h18' }], ['path', { d: 'M6.5 15.5 10 11l3 2.5 5-7' }]],
    clock: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 7v5l3.5 2' }]],
    check: [['path', { d: 'M5 12.5 9.5 17 19 7.5' }]],
    close: [['path', { d: 'M6 6l12 12M18 6 6 18' }]],
    plus: [['path', { d: 'M12 5v14M5 12h14' }]],
    info: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 11v6' }], ['circle', { cx: 12, cy: 7.6, r: 1.2, fill: 'currentColor', stroke: 'none' }]],
    caution: [['path', { d: 'M12 3.5 21.5 20h-19Z' }], ['path', { d: 'M12 10v4.5' }], ['circle', { cx: 12, cy: 17.2, r: 1.2, fill: 'currentColor', stroke: 'none' }]],
    fault: [['path', { d: 'M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3Z' }], ['path', { d: 'M9 9l6 6M15 9l-6 6' }]],
    external: [['path', { d: 'M7 17 17 7M9 7h8v8' }]],
    search: [['circle', { cx: 10.5, cy: 10.5, r: 6.5 }], ['path', { d: 'm15.5 15.5 5 5' }]],
    menu: [['path', { d: 'M4 7h16M4 12h16M4 17h16' }]]
  };
  function Icon(props) {
    var size = props.size || 20, def = ICONS[props.name] || ICONS.orbit;
    return h('svg', { className: cx('vl-icon', props.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': props.label ? undefined : true, role: props.label ? 'img' : undefined, 'aria-label': props.label },
      def.map(function (d, i) { return h(d[0], Object.assign({ key: i }, d[1])); }));
  }
  Icon.names = Object.keys(ICONS);

  /* ------------------------------------------------------------ Button */
  function Button(props) {
    var p = Object.assign({}, props), variant = p.variant || 'secondary', size = p.size || 'md', icon = p.icon, children = p.children, iconEnd = p.iconEnd;
    delete p.variant; delete p.size; delete p.icon; delete p.iconEnd; delete p.children;
    p.className = cx('vl-btn', 'vl-btn-' + variant, 'vl-btn-' + size, props.className);
    if (!p.type) p.type = 'button';
    return h('button', p, icon ? h(Icon, { name: icon, size: size === 'sm' ? 16 : 18 }) : null, children ? h('span', null, children) : null, iconEnd ? h(Icon, { name: iconEnd, size: size === 'sm' ? 16 : 18 }) : null);
  }

  /* ------------------------------------------------------------ StatusPill */
  var STATUS_LABEL = { nominal: 'Nominal', caution: 'Caution', fault: 'Fault', offline: 'Offline' };
  function StatusPill(props) {
    var s = props.status || 'nominal';
    return h('span', { className: cx('vl-pill', 'vl-pill-' + s, props.className) }, h('span', { className: 'vl-pill-moon', 'aria-hidden': true }), props.children || STATUS_LABEL[s]);
  }

  /* ------------------------------------------------------------ Telemetry */
  function Telemetry(props) {
    return h('div', { className: cx('vl-tm', props.size === 'lg' && 'vl-tm-lg', props.className) },
      h('div', { className: 'vl-tm-label' }, props.label, props.status ? h(StatusPill, { status: props.status }) : null),
      h('div', { className: 'vl-tm-value' }, h('span', null, props.value), props.unit ? h('span', { className: 'vl-tm-unit' }, props.unit) : null),
      props.detail ? h('div', { className: 'vl-tm-detail' }, props.detail) : null);
  }

  /* ------------------------------------------------------------ Countdown */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(s) {
    var sign = s >= 0 ? 'T\u2212' : 'T+', a = Math.abs(Math.round(s));
    var d = Math.floor(a / 86400), hh = Math.floor(a % 86400 / 3600), mm = Math.floor(a % 3600 / 60), ss = a % 60;
    return sign + (d ? d + 'd ' : '') + pad(hh) + ':' + pad(mm) + ':' + pad(ss);
  }
  function Countdown(props) {
    var st = React.useState(props.seconds || 0), s = st[0], set = st[1];
    React.useEffect(function () { set(props.seconds || 0); }, [props.seconds]);
    React.useEffect(function () {
      if (!props.live) return;
      var t = setInterval(function () { set(function (v) { return v - 1; }); }, 1000);
      return function () { clearInterval(t); };
    }, [props.live]);
    return h('div', { className: cx('vl-count', props.className), role: 'timer', 'aria-live': 'off' },
      props.label ? h('div', { className: 'vl-count-label' }, props.label) : null,
      h('div', { className: 'vl-count-value' }, fmt(s)));
  }
  Countdown.format = fmt;

  /* ------------------------------------------------------------ TextField */
  function TextField(props) {
    var p = Object.assign({}, props), id = p.id || 'tf' + useId();
    var label = p.label, hint = p.hint, error = p.error, unit = p.unit;
    delete p.label; delete p.hint; delete p.error; delete p.unit;
    p.id = id; p.className = 'vl-input'; if (error) p['aria-invalid'] = true;
    p['aria-describedby'] = (hint || error) ? id + '-d' : undefined;
    return h('div', { className: cx('vl-field', error && 'vl-field-error') },
      h('label', { htmlFor: id, className: 'vl-field-label' }, label),
      h('div', { className: 'vl-input-wrap' }, h('input', p), unit ? h('span', { className: 'vl-input-unit' }, unit) : null),
      (error || hint) ? h('div', { id: id + '-d', className: 'vl-field-hint' }, error ? h(Icon, { name: 'fault', size: 16 }) : null, error || hint) : null);
  }

  /* ------------------------------------------------------------ Notice */
  var NOTICE_ICON = { info: 'info', caution: 'caution', fault: 'fault', nominal: 'check' };
  function Notice(props) {
    var tone = props.tone || 'info';
    return h('div', { className: cx('vl-notice', 'vl-notice-' + tone, props.className), role: tone === 'fault' ? 'alert' : 'status' },
      h(Icon, { name: NOTICE_ICON[tone], size: 20 }),
      h('div', null, props.title ? h('div', { className: 'vl-notice-title' }, props.title) : null, props.children ? h('div', { className: 'vl-notice-body' }, props.children) : null),
      props.action || null);
  }

  /* ------------------------------------------------------------ NavBar */
  function NavBar(props) {
    var links = props.links || [];
    return h('header', { className: cx('vl-nav', props.className) },
      h('a', { href: props.homeHref || '#', className: 'vl-nav-home', 'aria-label': 'voidlabs home' }, h(Logo, { size: 28 })),
      h('nav', { 'aria-label': 'Main' }, h('ul', null, links.map(function (l, i) {
        return h('li', { key: i }, h('a', { href: l.href || '#', 'aria-current': l.current ? 'page' : undefined }, l.label));
      }))),
      props.action ? h('div', { className: 'vl-nav-action' }, props.action) : null);
  }

  /* ------------------------------------------------------------ OrbitLoader */
  function OrbitLoader(props) {
    var size = props.size || 48, k = GEO.geo, g = GEO.symbol;
    var reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var th = k.rot * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
    var pts = []; for (var i = 0; i <= 72; i++) { var t = -Math.PI / 2 - 2 * Math.PI * i / 72 + 2.2; var x = k.a * Math.cos(t), y = k.b * Math.sin(t); pts.push((g.orbit[0] + x * c - y * s).toFixed(1) + ' ' + (g.orbit[1] + x * s + y * c).toFixed(1)); }
    var path = 'M' + pts.join('L');
    var mx = g.moon[0], my = g.moon[1];
    return h('span', { className: cx('vl-loader', props.className), role: 'status', 'aria-label': props.label || 'Loading' },
      h('svg', { viewBox: g.vb.join(' '), width: size * g.vb[2] / g.vb[3], height: size, 'aria-hidden': true },
        h('ellipse', { cx: g.orbit[0], cy: g.orbit[1], rx: k.a, ry: k.b, fill: 'none', stroke: 'var(--orbit)', strokeWidth: k.sw * 1.4, transform: 'rotate(' + k.rot + ' ' + g.orbit[0] + ' ' + g.orbit[1] + ')' }),
        reduce ? h('circle', { cx: mx, cy: my, r: k.moonR, fill: 'currentColor' })
          : h('circle', { r: k.moonR, fill: 'currentColor' }, h('animateMotion', { dur: '2.4s', repeatCount: 'indefinite', path: path, calcMode: 'linear' })),
        h('path', { d: g.planet, fill: 'currentColor' })),
      props.children ? h('span', { className: 'vl-loader-text' }, props.children) : null);
  }

  var C = window;
  C.Voidlabs = Object.assign(C.Voidlabs || {}, { Logo: Logo, Icon: Icon, Button: Button, StatusPill: StatusPill, Telemetry: Telemetry, Countdown: Countdown, TextField: TextField, Notice: Notice, NavBar: NavBar, OrbitLoader: OrbitLoader });
})();
/* ---- graphics ---- */
(function(){
/* voidlabs graphics core: pure functions returning SVG markup.
   c(name) maps a colour role to a value: a hex for static files, var(--token) for live components. */
var VLG = (function () {
  var TILT = -36.5, RATIO = 52.5 / 136, RAD = Math.PI / 180;
  function n(v) { return Math.round(v * 100) / 100; }
  function ell(cx, cy, rx, sw, col, extra) {
    return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(rx * RATIO) + '" transform="rotate(' + TILT + ' ' + n(cx) + ' ' + n(cy) + ')" style="fill:none;stroke:' + col + ';stroke-width:' + n(sw) + (extra || '') + '"/>';
  }
  function onEll(cx, cy, rx, deg) {
    var t = deg * RAD, x = rx * Math.cos(t), y = rx * RATIO * Math.sin(t), th = TILT * RAD;
    return [cx + x * Math.cos(th) - y * Math.sin(th), cy + x * Math.sin(th) + y * Math.cos(th), Math.sin(t)];
  }
  function disc(x, y, r, col) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" style="fill:' + col + '"/>'; }
  function rect(x, y, w, h, col) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" style="fill:' + col + '"/>'; }
  function line(x1, y1, x2, y2, col, sw, extra) { return '<path d="M' + n(x1) + ' ' + n(y1) + 'L' + n(x2) + ' ' + n(y2) + '" style="fill:none;stroke:' + col + ';stroke-width:' + n(sw) + (extra || '') + '"/>'; }

  /* Orbit field: a planet with nested orbits, one of them the brand's red orbit with its moon. */
  function orbitField(w, h, c, o) {
    o = o || {};
    var px = w * (o.x == null ? 0.72 : o.x), py = h * (o.y == null ? 0.58 : o.y), R = h * 0.15, s = h / 900, out = [];
    if (o.ground) out.push(rect(0, 0, w, h, c('ground')));
    var radii = [], accent = 1;
    for (var i = 0; i < 7; i++) radii.push(R * 1.9 + i * R * 1.05);
    radii.forEach(function (rx, i) {
      out.push(i === accent ? ell(px, py, rx, rx * 0.028, c('orbit')) : ell(px, py, rx, 1.6 * s, c('line')));
    });
    out.push(disc(px, py, R, c('ink')));
    [[0, 205, 0.13], [3, 320, 0.1], [5, 150, 0.12], [6, 25, 0.09]].forEach(function (m) {
      var p = onEll(px, py, radii[m[0]], m[1]); out.push(disc(p[0], p[1], R * m[2], c('ink')));
    });
    var am = onEll(px, py, radii[accent], -58); out.push(disc(am[0], am[1], R * 0.2, c('ink')));
    return out.join('');
  }

  /* Ground track: a satellite's path over a map graticule. Past passes in hairline, the live pass in red, the prediction dashed. */
  function groundTrack(w, h, c, o) {
    o = o || {};
    var s = w / 1600, out = [], P = w * 0.5, A = h * 0.32, mid = h / 2, sat = w * (o.sat == null ? 0.62 : o.sat);
    if (o.ground) out.push(rect(0, 0, w, h, c('ground')));
    for (var gx = 1; gx < 12; gx++) out.push(line(gx * w / 12, 0, gx * w / 12, h, c('grid'), 1 * s));
    for (var gy = 1; gy < 6; gy++) out.push(line(0, gy * h / 6, w, gy * h / 6, gy === 3 ? c('line') : c('grid'), (gy === 3 ? 1.5 : 1) * s));
    function track(phase, x0, x1) {
      var d = [], steps = 160;
      for (var k = 0; k <= steps; k++) { var x = x0 + (x1 - x0) * k / steps; d.push((k ? 'L' : 'M') + n(x) + ' ' + n(mid - A * Math.sin(2 * Math.PI * (x - phase) / P))); }
      return d.join('');
    }
    [0.75, 0.5, 0.25].forEach(function (f) { out.push('<path d="' + track(-P * f, 0, w) + '" style="fill:none;stroke:' + c('line') + ';stroke-width:' + n(1.6 * s) + '"/>'); });
    out.push('<path d="' + track(0, 0, sat) + '" style="fill:none;stroke:' + c('orbit') + ';stroke-width:' + n(4 * s) + ';stroke-linecap:round"/>');
    out.push('<path d="' + track(0, sat, w) + '" style="fill:none;stroke:' + c('orbit') + ';stroke-width:' + n(2 * s) + ';stroke-dasharray:' + n(2 * s) + ' ' + n(10 * s) + ';stroke-linecap:round"/>');
    var sy = mid - A * Math.sin(2 * Math.PI * sat / P);
    out.push(disc(sat, sy, 18 * s, c('ground')), disc(sat, sy, 11 * s, c('ink')));
    return out.join('');
  }

  /* Moon grid: a quiet dot field with the occasional moon, tiling every 8 dots. */
  function moonGridTile(p, c) {
    var out = [];
    for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) {
      var x = p / 2 + i * p, y = p / 2 + j * p;
      if (i === 5 && j === 2) out.push(disc(x, y, p * 0.17, c('orbit')));
      else if (i === 1 && j === 6) out.push(disc(x, y, p * 0.12, c('ink')));
      else out.push(disc(x, y, p * 0.065, c('line')));
    }
    return out.join('');
  }

  /* Eclipse: the void passing in front of a red disc, leaving a crescent where the moon sits in the logo. */
  function eclipse(size, c, o) {
    o = o || {};
    var cx = size / 2, cy = size / 2, R = size * 0.36, out = [];
    if (o.ground) out.push(rect(0, 0, size, size, c('ground')));
    var t = (180 + 53.5) * RAD, d = R * 0.12;   // offset down-left, along the orbit's normal
    out.push(disc(cx, cy, R, c('orbit')), disc(cx + d * Math.cos(t), cy - d * Math.sin(t), R * 1.005, c('void')));
    return out.join('');
  }

  /* Orbit divider: a hairline rule with a small planet, orbit and moon at its centre. */
  function orbitDivider(w, c) {
    var h = 48, cx = w / 2, cy = 24, gap = 46, out = [];
    out.push(line(0, cy, cx - gap, cy, c('line'), 1), line(cx + gap, cy, w, cy, c('line'), 1));
    out.push(ell(cx, cy, 30, 2, c('orbit')), disc(cx - 3, cy + 1, 7, c('ink')));
    var m = onEll(cx, cy, 30, -58); out.push(disc(m[0], m[1], 3.5, c('ink')));
    return out.join('');
  }

  /* Transit strip: the moon's lap around the planet, one frame per cell. */
  function transitStrip(count, cell, c) {
    var out = [], R = cell * 0.13, rx = cell * 0.36;
    for (var i = 0; i < count; i++) {
      var cx = cell * i + cell / 2, cy = cell / 2, m = onEll(cx, cy, rx, -58 + i * 360 / count);
      var behind = m[2] < 0 && Math.hypot(m[0] - cx, m[1] - cy) < R + cell * 0.06;
      out.push(ell(cx, cy, rx, cell * 0.012, c('line')));
      if (behind) out.push(disc(m[0], m[1], cell * 0.055, c('orbit')));
      out.push(disc(cx, cy, R, c('ink')));
      if (!behind) out.push(disc(m[0], m[1], cell * 0.055, c('orbit')));
    }
    return out.join('');
  }

  /* Reticle: camera-style corner marks and a centre cross for framing photography. */
  function reticle(w, h, c, o) {
    o = o || {};
    var L = Math.min(w, h) * (o.len || 0.06), m = Math.min(w, h) * (o.inset || 0.04), sw = Math.max(2, Math.min(w, h) * 0.004), k = c('mark'), out = [];
    [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].forEach(function (q) {
      out.push('<path d="M' + n(q[0]) + ' ' + n(q[1] + q[3] * L) + 'V' + n(q[1]) + 'H' + n(q[0] + q[2] * L) + '" style="fill:none;stroke:' + k + ';stroke-width:' + n(sw) + '"/>');
    });
    if (o.cross !== false) { var x = w / 2, y = h / 2, a = L * 0.35; out.push(line(x - a, y, x + a, y, k, sw), line(x, y - a, x, y + a, k, sw)); }
    return out.join('');
  }
  return { TILT: TILT, RATIO: RATIO, orbitField: orbitField, groundTrack: groundTrack, moonGridTile: moonGridTile, eclipse: eclipse, orbitDivider: orbitDivider, transitStrip: transitStrip, reticle: reticle };
})();
(function () {
  var React = window.React, h = React.createElement, G = VLG;
  var CSS = { ground: 'var(--surface)', ink: 'var(--ink)', void: 'var(--void)', line: 'var(--line-strong)', grid: 'var(--line)', orbit: 'var(--orbit)', mark: 'var(--vacuum)' };
  function c(k) { return CSS[k]; }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  var gid = 0;
  function useUid() { if (React.useId) return 'vg' + React.useId().replace(/:/g, ''); var r = React.useRef(null); if (!r.current) r.current = 'vg' + (++gid); return r.current; }
  function art(vw, vh, markup, par, cls, label) {
    return h('svg', { className: cls, viewBox: '0 0 ' + vw + ' ' + vh, preserveAspectRatio: par || 'xMidYMid meet', role: label ? 'img' : undefined, 'aria-label': label, 'aria-hidden': label ? undefined : true, dangerouslySetInnerHTML: { __html: markup } });
  }

  function OrbitField(props) {
    var x = props.x == null ? 0.72 : props.x, y = props.y == null ? 0.58 : props.y;
    var anchor = x > 0.6 ? 'xMaxYMid slice' : x < 0.4 ? 'xMinYMid slice' : 'xMidYMid slice';
    return h('div', { className: cx('vl-gfx-field', props.className), style: Object.assign({ minHeight: (props.height || 360) + 'px' }, props.style) },
      art(1600, 900, G.orbitField(1600, 900, c, { x: x, y: y }), anchor, 'vl-gfx-bg'),
      props.children ? h('div', { className: 'vl-gfx-content' }, props.children) : null);
  }

  function GroundTrack(props) {
    return h('div', { className: cx('vl-gfx-band', props.className), style: { height: (props.height || 240) + 'px' } },
      art(1600, 600, G.groundTrack(1600, 600, c, { sat: props.position }), 'xMidYMid slice', 'vl-gfx-bg', props.label));
  }

  function MoonGrid(props) {
    var id = useUid(), p = props.pitch || 24, t = p * 8;
    var markup = '<defs><pattern id="' + id + '" width="' + t + '" height="' + t + '" patternUnits="userSpaceOnUse">' + G.moonGridTile(p, c) + '</pattern></defs><rect width="100%" height="100%" style="fill:url(#' + id + ')"/>';
    return h('div', { className: cx('vl-gfx-field', props.className), style: Object.assign({ minHeight: (props.height || 200) + 'px' }, props.style) },
      h('svg', { className: 'vl-gfx-bg', 'aria-hidden': true, width: '100%', height: '100%', dangerouslySetInnerHTML: { __html: markup } }),
      props.children ? h('div', { className: 'vl-gfx-content' }, props.children) : null);
  }

  function Eclipse(props) {
    var s = props.size || 240;
    return h('span', { className: cx('vl-gfx-inline', props.className), style: { width: s + 'px', height: s + 'px' } }, art(1000, 1000, G.eclipse(1000, c), null, null, props.label));
  }

  function OrbitDivider(props) {
    return h('div', { className: cx('vl-gfx-divider', props.className), role: 'separator' },
      h('span', { className: 'vl-gfx-rule' }), art(96, 48, G.orbitDivider(96, c), null, 'vl-gfx-divider-mark'), h('span', { className: 'vl-gfx-rule' }));
  }

  function TransitStrip(props) {
    var n = props.count || 8, cell = props.cell || 64;
    return h('span', { className: cx('vl-gfx-inline', props.className), style: { width: n * cell + 'px', height: cell + 'px' } }, art(n * 200, 200, G.transitStrip(n, 200, c), null, null, props.label));
  }

  function ImageFrame(props) {
    return h('figure', { className: cx('vl-frame', props.className), style: props.style },
      h('div', { className: 'vl-frame-media', style: { height: props.height ? props.height + 'px' : undefined } }, props.children,
        h('span', { className: 'vl-frame-c tl' }), h('span', { className: 'vl-frame-c tr' }), h('span', { className: 'vl-frame-c bl' }), h('span', { className: 'vl-frame-c br' }),
        props.cross === false ? null : h('span', { className: 'vl-frame-x' }),
        props.caption ? h('figcaption', { className: 'vl-frame-cap' }, props.caption) : null));
  }

  window.Voidlabs = Object.assign(window.Voidlabs || {}, { OrbitField: OrbitField, GroundTrack: GroundTrack, MoonGrid: MoonGrid, Eclipse: Eclipse, OrbitDivider: OrbitDivider, TransitStrip: TransitStrip, ImageFrame: ImageFrame, graphics: G });
})();
})();
