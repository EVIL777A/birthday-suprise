(() => {
  const screens = [...document.querySelectorAll('.screen')];
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  function showScreen(id) {
    screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id === 'tree-screen') startTree();
  }
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => showScreen(button.dataset.open)));
  document.querySelectorAll('.back-home').forEach(button => button.addEventListener('click', () => showScreen('home')));

  // Canvas tree: trunk and connected branches grow first, then heart-shaped blossoms appear.
  const canvas = document.getElementById('treeCanvas');
  const ctx = canvas.getContext('2d');
  const message = document.getElementById('treeMessage');
  let animationFrame = 0;
  let treeStart = 0;
  let blossoms = [];
  let canvasWidth = 0, canvasHeight = 0, pixelRatio = 1;
  const duration = 7600;
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = rect.width; canvasHeight = rect.height;
    canvas.width = Math.round(canvasWidth * pixelRatio);
    canvas.height = Math.round(canvasHeight * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    blossoms = createBlossoms();
  }
  function heartPath(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * .28);
    ctx.bezierCurveTo(x - size * .85, y - size * .28, x - size * .5, y - size * .85, x, y - size * .42);
    ctx.bezierCurveTo(x + size * .5, y - size * .85, x + size * .85, y - size * .28, x, y + size * .28);
    ctx.closePath();
  }
  function createBlossoms() {
    const list = [];
    const cx = canvasWidth / 2, cy = canvasHeight * .39;
    const rx = Math.min(canvasWidth * .39, 245), ry = Math.min(canvasHeight * .36, 145);
    // Heart silhouette, densely filled with a little organic variation.
    for (let i = 0; i < 390; i++) {
      const t = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * .98;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
      const x = cx + (hx / 17) * rx * r;
      const y = cy - (hy / 17) * ry * r;
      list.push({x, y, delay: 1800 + Math.random()*4000, size: 2.1 + Math.random()*3.5, color: ['#e98eae','#f6c5d4','#fff1f4','#c99acb','#d9b17e'][Math.floor(Math.random()*5)], phase: Math.random()*6.28});
    }
    return list;
  }
  function branch(x, y, length, angle, depth, growth, width) {
    if (depth <= 0 || growth <= 0) return;
    const segment = length * Math.min(growth, 1);
    const endX = x + Math.cos(angle) * segment;
    const endY = y + Math.sin(angle) * segment;
    ctx.beginPath(); ctx.moveTo(x, y);
    const bend = (depth % 2 ? -1 : 1) * length * .09;
    ctx.quadraticCurveTo((x+endX)/2 + bend, (y+endY)/2, endX, endY);
    ctx.strokeStyle = depth > 2 ? '#795443' : '#9b6a58';
    ctx.lineWidth = Math.max(.8, width); ctx.lineCap = 'round'; ctx.stroke();
    if (growth > .18) {
      const nextGrowth = Math.max(0, (growth - .13) * 1.24);
      branch(endX, endY, length*.73, angle-.48, depth-1, nextGrowth, width*.72);
      branch(endX, endY, length*.73, angle+.48, depth-1, nextGrowth, width*.72);
    }
  }
  function drawTree(progress, elapsed) {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    const baseX = canvasWidth/2, baseY = canvasHeight*.91;
    const trunkH = Math.min(canvasHeight*.42, 168);
    const trunkProgress = Math.min(1, progress*1.55);
    const topY = baseY - trunkH*trunkProgress;
    // Soft ground shadow.
    const glow = ctx.createRadialGradient(baseX,baseY,3,baseX,baseY,canvasWidth*.3);
    glow.addColorStop(0,'rgba(191,139,154,.18)'); glow.addColorStop(1,'rgba(191,139,154,0)');
    ctx.fillStyle=glow;ctx.fillRect(0,baseY-35,canvasWidth,70);
    // Continuous trunk with a subtle fork.
    ctx.beginPath();ctx.moveTo(baseX,baseY);ctx.bezierCurveTo(baseX-5,baseY-trunkH*.32,baseX+5,baseY-trunkH*.72,baseX,topY);
    ctx.strokeStyle='#805b4c';ctx.lineWidth=10;ctx.lineCap='round';ctx.stroke();
    ctx.beginPath();ctx.moveTo(baseX-2,baseY-4);ctx.bezierCurveTo(baseX-3,baseY-trunkH*.35,baseX+1,baseY-trunkH*.68,baseX-1,topY+5);ctx.strokeStyle='#b7836c';ctx.lineWidth=2.5;ctx.stroke();
    const branchProgress = Math.max(0, Math.min(1,(progress-.12)/.75));
    const anchorY = baseY-trunkH*.68;
    branch(baseX,anchorY,canvasWidth*.18,-2.55,5,branchProgress,6);
    branch(baseX,anchorY,canvasWidth*.18,-.59,5,branchProgress,6);
    branch(baseX,baseY-trunkH*.84,canvasWidth*.12,-1.95,4,branchProgress,4.5);
    branch(baseX,baseY-trunkH*.84,canvasWidth*.12,-1.19,4,branchProgress,4.5);
    // Blossom hearts arrive gradually and drift gently.
    const blossomProgress = Math.max(0,Math.min(1,(progress-.35)/.6));
    blossoms.forEach(b => {
      const appear = Math.max(0,Math.min(1,(elapsed-b.delay)/750));
      if (appear <= 0 || blossomProgress <= 0) return;
      const floatY = Math.sin(elapsed*.0015+b.phase)*2;
      ctx.globalAlpha = appear*blossomProgress*.95;
      heartPath(b.x,b.y+floatY,b.size);
      ctx.fillStyle=b.color;ctx.fill();
      ctx.globalAlpha=1;
    });
    // Floating petals around the canopy.
    for(let i=0;i<15;i++){
      const x=(canvasWidth*.12 + (i*73 + elapsed*.012)%(canvasWidth*.76));
      const y=canvasHeight*.18 + ((i*41 + elapsed*.025)%(canvasHeight*.67));
      ctx.globalAlpha=.28+.22*Math.sin(elapsed*.002+i);
      ctx.fillStyle=i%2?'#e9a6bd':'#f8d8df';ctx.beginPath();ctx.ellipse(x,y,2.2,4,Math.sin(i+elapsed*.001),0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function tick(now) {
    const elapsed = now-treeStart;
    const progress = Math.min(1,elapsed/duration);
    drawTree(progress,elapsed);
    if(progress>=1){message.classList.add('show');cancelAnimationFrame(animationFrame);animationFrame=0;return;}
    animationFrame=requestAnimationFrame(tick);
  }
  function startTree() {
    cancelAnimationFrame(animationFrame); animationFrame=0;
    message.classList.remove('show'); resizeCanvas(); treeStart=performance.now(); animationFrame=requestAnimationFrame(tick);
  }
  document.getElementById('replayTree').addEventListener('click', startTree);
  window.addEventListener('resize', () => { if(document.getElementById('tree-screen').classList.contains('active')) { resizeCanvas(); } });

  // Main and user-added memory images share the same lightbox.
  const lightbox=document.getElementById('lightbox');
  const lightboxImage=document.getElementById('lightboxImage');
  function openLightbox(src,alt){lightboxImage.src=src;lightboxImage.alt=alt||'Memory photograph';lightbox.hidden=false;document.body.style.overflow='hidden';}
  function closeLightbox(){lightbox.hidden=true;lightboxImage.removeAttribute('src');document.body.style.overflow='';}
  document.getElementById('mainMemory').addEventListener('click',()=>openLightbox('assets/ff-memory.png','Free Fire game lobby memory'));
  document.getElementById('closeLightbox').addEventListener('click',closeLightbox);
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!lightbox.hidden)closeLightbox();});
  const extraInput=document.getElementById('extraMemories');
  const extraGallery=document.getElementById('extraGallery');
  extraInput.addEventListener('change',()=>{
    const files=[...extraInput.files].filter(file=>file.type.startsWith('image/'));
    if(!files.length){showToast('Please choose image files.');return;}
    files.forEach(file=>{
      const url=URL.createObjectURL(file);
      const button=document.createElement('button');
      const img=document.createElement('img');
      img.src=url;img.alt=file.name||'Added memory';
      button.setAttribute('aria-label','Open added memory: '+(file.name||'photo'));
      button.appendChild(img);button.addEventListener('click',()=>openLightbox(url,img.alt));
      extraGallery.appendChild(button);
    });
    showToast(files.length===1?'Memory added to this gallery.':files.length+' memories added to this gallery.');
    extraInput.value='';
  });
})();
