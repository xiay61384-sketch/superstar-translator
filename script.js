const REPO = 'xiay61384-sketch/superstar-translator';
const API = `https://api.github.com/repos/${REPO}/releases/latest`;
const FALLBACK = `https://github.com/${REPO}/releases/latest`;

const btn = document.querySelector('#downloadBtn');
const versionEl = document.querySelector('#version');
const sizeEl = document.querySelector('#size');

const formatSize = bytes => {
  const units = ['B','KB','MB','GB'];
  let n = bytes, i = 0;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(i > 1 ? 1 : 0)} ${units[i]}`;
};

fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
  .then(r => { if (!r.ok) throw new Error(`GitHub API ${r.status}`); return r.json(); })
  .then(release => {
    const dmg = release.assets.find(a => a.name.toLowerCase().endsWith('.dmg'));
    versionEl.textContent = `版本：${release.tag_name || release.name || '最新'}`;
    if (!dmg) throw new Error('Latest release has no DMG asset');
    sizeEl.textContent = `安装包：${formatSize(dmg.size)}`;
    btn.href = dmg.browser_download_url;
    btn.querySelector('span').textContent = `立即下载 ${release.tag_name || ''}`;
    btn.classList.remove('disabled');
    btn.removeAttribute('aria-disabled');
  })
  .catch(err => {
    console.warn(err);
    btn.href = FALLBACK;
    btn.querySelector('span').textContent = '前往 GitHub 下载';
    btn.classList.remove('disabled');
    btn.removeAttribute('aria-disabled');
    versionEl.textContent = '版本：请在 Release 页面查看';
    sizeEl.textContent = '安装包：DMG';
  });

// lightweight star field
const canvas = document.querySelector('#stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:Math.min(180,Math.floor(innerWidth/7))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.2,a:Math.random()*.7+.15,s:Math.random()*.12+.03}));}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const s of stars){s.y+=s.s;if(s.y>innerHeight){s.y=0;s.x=Math.random()*innerWidth}ctx.beginPath();ctx.fillStyle=`rgba(190,225,255,${s.a})`;ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}requestAnimationFrame(draw)}
addEventListener('resize',resize);resize();draw();

// mouse-following 3D card
const card=document.querySelector('.tilt');
card?.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateY(${x*12}deg) rotateX(${-y*12}deg) translateZ(8px)`});
card?.addEventListener('mouseleave',()=>card.style.transform='rotateY(0) rotateX(0)');
