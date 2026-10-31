(function(){
  var nav=document.querySelector('.nav'),menu=nav.querySelector('nav'),b=nav.querySelector('.burger');
  b.addEventListener('click',function(){var o=menu.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');b.setAttribute('aria-expanded',false)}});
  document.getElementById('yr').textContent=new Date().getFullYear();

  /* voidlabs graphics: geometry from the design system (36.5 degree tilt, 52.5:136 ring ratio) */
  var TILT=-36.5,RATIO=52.5/136,RAD=Math.PI/180;
  var C={ground:'var(--surface)',ink:'var(--ink)',line:'var(--line-strong)',grid:'var(--line)',orbit:'var(--orbit)'};
  function n(v){return Math.round(v*100)/100}
  function ell(cx,cy,rx,sw,col){return '<ellipse cx="'+n(cx)+'" cy="'+n(cy)+'" rx="'+n(rx)+'" ry="'+n(rx*RATIO)+'" transform="rotate('+TILT+' '+n(cx)+' '+n(cy)+')" style="fill:none;stroke:'+col+';stroke-width:'+n(sw)+'"/>'}
  function onEll(cx,cy,rx,deg){var t=deg*RAD,x=rx*Math.cos(t),y=rx*RATIO*Math.sin(t),th=TILT*RAD;return[cx+x*Math.cos(th)-y*Math.sin(th),cy+x*Math.sin(th)+y*Math.cos(th)]}
  function disc(x,y,r,col,id){return '<circle '+(id?'id="'+id+'" ':'')+'cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" style="fill:'+col+'"/>'}
  function line(x1,y1,x2,y2,col,sw){return '<path d="M'+n(x1)+' '+n(y1)+'L'+n(x2)+' '+n(y2)+'" style="fill:none;stroke:'+col+';stroke-width:'+n(sw)+'"/>'}
  function svg(vw,vh,body,par,cls){return '<svg class="'+(cls||'')+'" viewBox="0 0 '+vw+' '+vh+'" preserveAspectRatio="'+(par||'xMidYMid meet')+'" aria-hidden="true">'+body+'</svg>'}

  function orbitField(w,h,x0,y0){
    var px=w*x0,py=h*y0,R=h*.15,s=h/900,o=[],radii=[],i;
    for(i=0;i<7;i++)radii.push(R*1.9+i*R*1.05);
    radii.forEach(function(rx,i){o.push(i===1?ell(px,py,rx,rx*.028,C.orbit):ell(px,py,rx,1.6*s,C.line))});
    o.push(disc(px,py,R,C.ink));
    [[0,205,.13,'moon-b'],[3,320,.1],[5,150,.12],[6,25,.09]].forEach(function(m){var p=onEll(px,py,radii[m[0]],m[1]);o.push(disc(p[0],p[1],R*m[2],C.ink,m[3]))});
    var am=onEll(px,py,radii[1],-58);o.push(disc(am[0],am[1],R*.2,C.ink,'moon-a'));
    return o.join('')}
  function groundTrack(w,h,sat){
    var s=w/1600,o=[],P=w*.5,A=h*.32,mid=h/2,sx=w*sat,gx,gy;
    for(gx=1;gx<12;gx++)o.push(line(gx*w/12,0,gx*w/12,h,C.grid,s));
    for(gy=1;gy<6;gy++)o.push(line(0,gy*h/6,w,gy*h/6,gy===3?C.line:C.grid,(gy===3?1.5:1)*s));
    function track(ph,x0,x1){var d=[],k,x;for(k=0;k<=160;k++){x=x0+(x1-x0)*k/160;d.push((k?'L':'M')+n(x)+' '+n(mid-A*Math.sin(2*Math.PI*(x-ph)/P)))}return d.join('')}
    [.75,.5,.25].forEach(function(f){o.push('<path d="'+track(-P*f,0,w)+'" style="fill:none;stroke:'+C.line+';stroke-width:'+n(1.6*s)+'"/>')});
    o.push('<path d="'+track(0,0,sx)+'" style="fill:none;stroke:'+C.orbit+';stroke-width:'+n(4*s)+';stroke-linecap:round"/>');
    o.push('<path d="'+track(0,sx,w)+'" style="fill:none;stroke:'+C.orbit+';stroke-width:'+n(2*s)+';stroke-dasharray:'+n(2*s)+' '+n(10*s)+';stroke-linecap:round"/>');
    var sy=mid-A*Math.sin(2*Math.PI*sx/P);o.push(disc(sx,sy,18*s,C.ground),disc(sx,sy,11*s,C.ink));
    return o.join('')}
  function divider(){
    var cx=48,cy=24,o=[];o.push(ell(cx,cy,30,2,C.orbit),disc(cx-3,cy+1,7,C.ink));
    var m=onEll(cx,cy,30,-58);o.push(disc(m[0],m[1],3.5,C.ink));return o.join('')}

  var f=document.querySelector('[data-gfx=orbit-field]');
  if(f)f.innerHTML=svg(1600,900,orbitField(1600,900,.72,.58),'xMaxYMid slice','gfx-bg');
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* The brand's one ambient motion: moons travelling their orbits at constant speed */
  if(f&&!reduce){
    var R0=900*.15,PX=1600*.72,PY=900*.58,ra=R0*1.9+R0*1.05,rb=R0*1.9,ma=document.getElementById('moon-a'),mb=document.getElementById('moon-b');
    (function tick(t){
      var a=onEll(PX,PY,ra,-58+t/40000*360),b=onEll(PX,PY,rb,205-t/22000*360);
      ma.setAttribute('cx',a[0]);ma.setAttribute('cy',a[1]);mb.setAttribute('cx',b[0]);mb.setAttribute('cy',b[1]);
      requestAnimationFrame(tick)})(0);
  }
  var g=document.querySelector('[data-gfx=ground-track]');
  if(g)g.innerHTML=svg(1600,600,groundTrack(1600,600,.62),'xMidYMid slice','gfx-bg');
  document.querySelectorAll('[data-gfx=divider]').forEach(function(d){d.innerHTML='<span class="rule"></span>'+svg(96,48,divider())+'<span class="rule"></span>'});

  /* Launch chart: approximate trend from the deck; 2025 value is exact. One ink series, one orbit-red highlight. */
  var d=[[2005,60],[2006,80],[2007,95],[2008,110],[2009,125],[2010,125],[2011,120],[2012,140],[2013,200],[2014,240],[2015,215],[2016,215],[2017,460],[2018,450],[2019,580],[2020,1280],[2021,1830],[2022,2480],[2023,2900],[2024,2850],[2025,4510]];
  var W=1000,H=420,l=60,r=30,t=20,bt=50,x=function(v){return l+(v-2005)/20*(W-l-r)},y=function(v){return H-bt-v/5000*(H-bt-t)};
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Objects launched per year">',g2,k;
  for(g2=0;g2<=5000;g2+=1000)s+='<line x1="'+l+'" x2="'+(W-r)+'" y1="'+y(g2)+'" y2="'+y(g2)+'" stroke="var(--line)"/><text x="'+(l-10)+'" y="'+(y(g2)+4)+'" text-anchor="end" font-size="13" fill="var(--ink-muted)">'+g2.toLocaleString('en-US')+'</text>';
  for(k=2005;k<=2025;k+=5)s+='<text x="'+x(k)+'" y="'+(H-18)+'" text-anchor="middle" font-size="13" fill="var(--ink-muted)">'+k+'</text>';
  s+='<path d="'+d.map(function(q,i){return(i?'L':'M')+x(q[0])+','+y(q[1])}).join('')+'" fill="none" stroke="var(--viz-1)" stroke-width="3" stroke-linejoin="round"/>';
  s+='<circle cx="'+x(2025)+'" cy="'+y(4510)+'" r="8" fill="var(--viz-4)"/><text x="'+(x(2025)-18)+'" y="'+(y(4510)+5)+'" text-anchor="end" font-size="16" font-weight="500" fill="var(--ink)">4,510 in 2025</text></svg>';
  var c=document.getElementById('chart');c.innerHTML=s;
  if(!reduce){
    var ln=c.querySelector('path[stroke]'),dot=c.querySelector('circle'),lbl=c.querySelectorAll('text');lbl=lbl[lbl.length-1],L=ln.getTotalLength();
    ln.style.strokeDasharray=L;ln.style.strokeDashoffset=L;dot.style.opacity=0;lbl.style.opacity=0;
    var tm;
    new IntersectionObserver(function(e){
      clearTimeout(tm);
      if(e[0].isIntersecting){
        ln.style.transition='none';ln.style.strokeDashoffset=L;dot.style.transition=lbl.style.transition='none';dot.style.opacity=lbl.style.opacity=0;
        void ln.getBoundingClientRect();
        ln.style.transition='stroke-dashoffset 2s cubic-bezier(.2,0,0,1)';ln.style.strokeDashoffset=0;
        tm=setTimeout(function(){dot.style.transition=lbl.style.transition='opacity .24s cubic-bezier(.2,0,0,1)';dot.style.opacity=lbl.style.opacity=1},1900);
      }else{ln.style.transition='none';ln.style.strokeDashoffset=L;dot.style.transition=lbl.style.transition='none';dot.style.opacity=lbl.style.opacity=0}
    },{threshold:.4}).observe(c);
    /* scroll reveal: plays every time a block enters view, resets when it leaves */
    var els=document.querySelectorAll('.sec .wrap > *, .heavy .wrap > *, .contact .wrap > *');
    els.forEach(function(e){e.classList.add('reveal')});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('in-view',e.isIntersecting)})},{threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }
})();
