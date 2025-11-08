// 解析查询参数中的 id
function getPosterId() {
  const params = new URLSearchParams(location.search);
  const id = Number(params.get('id') || '0');
  return Number.isFinite(id) && id >= 1 && id <= 13 ? id : 1;
}

// 使用 images 目录中的 13 张图片
const IMAGE_FILES = [
  'images/1d7ca88696cec756912495cab19de0e7.jpeg',
  'images/280200817b0e271b66a9757cd8991f6f.jpg',
  'images/42c190dee3c600d12fcdd74e95497eb1.jpeg',
  'images/4b042483b2f2d9f60b74f2821e9ff93c.jpeg',
  'images/5aa9578e62e1a7791dbb691f9d41ec38.jpeg',
  'images/6588198620aec07bac6cadc7804cf6d4.jpeg',
  'images/78ad6f4cd326b489200d15e67b24e57c.jpeg',
  'images/7c9f89880c3e0cc0926a678a341fe1b7.jpeg',
  'images/9ef35fcb7eb5418ecf5490f439dc5757.jpg',
  'images/a09d23cf61e17b278570c12ebeed4b6a.jpeg',
  'images/b04ed9c5b5668055dd84140860609f48.jpeg',
  'images/cbd8ee163089a2817eea5230bcc119c4.jpeg',
  'images/f689f4c1e09b7fcf008df5468cab1a58.jpeg',
];

const POSTERS = Array.from({ length: 13 }, (_, i) => ({
  id: i + 1,
  title: `海报 ${i + 1}`,
  subtitle: `活动海报第 ${i + 1} 页`,
  desc: `这是海报 ${i + 1} 的说明示例，可替换为真实文案。`,
  image: IMAGE_FILES[i],
}));

function renderPoster(id) {
  const item = POSTERS.find(p => p.id === id);
  if (!item) return;
  const img = document.getElementById('posterImage');
  const ghost = document.getElementById('posterImageGhost');
  if (img) { img.src = item.image; img.alt = `${item.title} 预览图`; }
  if (ghost) {
    ghost.src = '';
    ghost.style.transform = 'translateX(0)';
    ghost.style.transition = 'none';
    ghost.style.opacity = '0';
  }
  document.title = `海报详情`;
}

const backBtn = document.getElementById('backHome');
if (backBtn) backBtn.addEventListener('click', () => { location.href = './index.html'; });

// 分享按钮已移除

// 切换逻辑：左右箭头与滑动手势
let currentId = getPosterId();
function updateUrl() { history.replaceState(null, '', `?id=${currentId}`); }
// 防重入：动画进行中标记，避免快速反向点击导致状态错乱
let animating = false;

// 边界控制：不再循环，首尾不可越界
// 双图滑动：拖拽或点击时，当前图与预览图协同位移
function setupGhost(direction){
  const img = document.getElementById('posterImage');
  const ghost = document.getElementById('posterImageGhost');
  if (!img || !ghost) return false;
  const width = window.innerWidth;
  const targetId = direction === 'prev' ? (currentId > 1 ? currentId - 1 : null) : (currentId < POSTERS.length ? currentId + 1 : null);
  if (!targetId) return false;
  const target = POSTERS.find(p=>p.id===targetId);
  if (!target) return false;
  ghost.src = target.image;
  img.style.transition = 'none';
  ghost.style.transition = 'none';
  ghost.style.transform = `translateX(${direction === 'prev' ? -width : width}px)`;
  ghost.style.opacity = '1';
  return true;
}

function animateWithGhost(direction){
  if (animating) return; // 正在动画中，忽略新的请求
  const img = document.getElementById('posterImage');
  const ghost = document.getElementById('posterImageGhost');
  if (!img || !ghost) return;
  const width = window.innerWidth;
  if (!setupGhost(direction)) return; // 边界不动画
  animating = true;
  // 动画期间禁用左右箭头，完成后恢复真实状态
  if (prevArrow) prevArrow.disabled = true;
  if (nextArrow) nextArrow.disabled = true;
  // 当前图滑出，预览图滑入
  img.style.transition = 'transform 0.25s ease-out';
  ghost.style.transition = 'transform 0.25s ease-out';
  img.style.transform = `translateX(${direction === 'prev' ? width : -width}px)`;
  ghost.style.transform = 'translateX(0)';
  const onEnd = () => {
    ghost.removeEventListener('transitionend', onEnd);
    // 完成切换：用ghost的src覆盖当前，并重置位置
    const newId = direction === 'prev' ? currentId - 1 : currentId + 1;
    currentId = newId;
    renderPoster(currentId);
    updateUrl();
    animating = false;
    updateArrowState();
    img.style.transition = 'none';
    img.style.transform = 'translateX(0)';
    ghost.style.transition = 'none';
    ghost.style.transform = `translateX(${direction === 'prev' ? -width : width}px)`;
    ghost.style.opacity = '0';
  };
  ghost.addEventListener('transitionend', onEnd);
}

function prevPoster(){
  if (animating) return;
  if (currentId > 1) animateWithGhost('prev');
}
function nextPoster(){
  if (animating) return;
  if (currentId < POSTERS.length) animateWithGhost('next');
}

const prevArrow = document.getElementById('prevArrow');
const nextArrow = document.getElementById('nextArrow');
function updateArrowState(){
  if (prevArrow) prevArrow.disabled = currentId <= 1;
  if (nextArrow) nextArrow.disabled = currentId >= POSTERS.length;
}
if (prevArrow) prevArrow.addEventListener('click', prevPoster);
if (nextArrow) nextArrow.addEventListener('click', nextPoster);

const contentEl = document.querySelector('.poster-figure') || document.querySelector('.poster-content') || document.body;
let startX = 0, deltaX = 0, dragging = false, activeDir = null, ghostReady = false;
if (contentEl) {
  contentEl.addEventListener('touchstart', (e)=>{
    if (animating) return; // 动画期间不允许开始拖拽
    dragging = true;
    startX = e.touches[0].clientX;
    deltaX = 0;
    const img = document.getElementById('posterImage');
    const ghost = document.getElementById('posterImageGhost');
    activeDir = null; ghostReady = false;
    if (img) { img.style.transition = 'none'; img.style.transform = 'translateX(0)'; }
    if (ghost) { ghost.style.transition = 'none'; }
  }, {passive:false});
  contentEl.addEventListener('touchmove', (e)=>{
    if (animating) return; // 动画期间忽略拖拽更新
    if (!dragging) return;
    const img = document.getElementById('posterImage');
    const ghost = document.getElementById('posterImageGhost');
    if (!img || !ghost) return;
    const currentX = e.touches[0].clientX;
    deltaX = currentX - startX;
    const width = window.innerWidth;

    // 阻止浏览器默认滚动行为，确保横向拖拽顺畅
    if (Math.abs(deltaX) > 3) {
      e.preventDefault();
    }

    // 左滑预览下一张，右滑预览上一张
    if (deltaX < 0) activeDir = 'next';
    else if (deltaX > 0) activeDir = 'prev';

    // 边界橡皮筋限制
    if (activeDir === 'prev' && currentId <= 1) {
      deltaX *= 0.35;
      ghostReady = false;
    } else if (activeDir === 'next' && currentId >= POSTERS.length) {
      deltaX *= 0.35;
      ghostReady = false;
    } else {
      if (!ghostReady && activeDir) ghostReady = setupGhost(activeDir);
    }

    img.style.transform = `translateX(${deltaX}px)`;
    if (ghostReady) {
      const offset = activeDir === 'prev' ? -width : width;
      ghost.style.transform = `translateX(${offset + deltaX}px)`;
    }
  }, {passive:false});
  contentEl.addEventListener('touchend', (e)=>{
    if (animating) return; // 动画期间忽略释放事件
    if (!dragging) return; dragging = false;
    const img = document.getElementById('posterImage');
    const ghost = document.getElementById('posterImageGhost');
    if (!img || !ghost) return;
    const threshold = 60;
    if (Math.abs(deltaX) > threshold) {
      if (deltaX < 0 && currentId < POSTERS.length) {
        // 左滑下一张：当前滑出左侧、ghost(下一张)滑入
        const width = window.innerWidth;
        img.style.transition = 'transform 0.25s ease-out';
        ghost.style.transition = 'transform 0.25s ease-out';
        img.style.transform = `translateX(${-width}px)`;
        ghost.style.transform = 'translateX(0)';
        const onEnd = ()=>{
          ghost.removeEventListener('transitionend', onEnd);
          currentId += 1;
          renderPoster(currentId);
          updateUrl();
          updateArrowState();
          img.style.transition = 'none';
          img.style.transform = 'translateX(0)';
          ghost.style.transition = 'none';
          ghost.style.transform = `translateX(${width}px)`;
          ghost.style.opacity = '0';
        };
        ghost.addEventListener('transitionend', onEnd);
      } else if (deltaX > 0 && currentId > 1) {
        // 右滑上一张：当前滑出右侧、ghost(上一张)滑入
        const width = window.innerWidth;
        img.style.transition = 'transform 0.25s ease-out';
        ghost.style.transition = 'transform 0.25s ease-out';
        img.style.transform = `translateX(${width}px)`;
        ghost.style.transform = 'translateX(0)';
        const onEnd = ()=>{
          ghost.removeEventListener('transitionend', onEnd);
          currentId -= 1;
          renderPoster(currentId);
          updateUrl();
          updateArrowState();
          img.style.transition = 'none';
          img.style.transform = 'translateX(0)';
          ghost.style.transition = 'none';
          ghost.style.transform = `translateX(${-width}px)`;
          ghost.style.opacity = '0';
        };
        ghost.addEventListener('transitionend', onEnd);
      } else {
        // 边界非法方向：回弹
        img.style.transition = 'transform 0.2s ease-out';
        img.style.transform = 'translateX(0)';
      }
    } else {
      // 未达阈值：回弹
      img.style.transition = 'transform 0.2s ease-out';
      img.style.transform = 'translateX(0)';
      const width = window.innerWidth;
      if (ghostReady) {
        ghost.style.transition = 'transform 0.2s ease-out';
        ghost.style.transform = `translateX(${activeDir==='prev' ? -width : width}px)`;
        ghost.style.opacity = '0';
      }
    }
  }, {passive:false});
}

renderPoster(currentId);
updateArrowState();
