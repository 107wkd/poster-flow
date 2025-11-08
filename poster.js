// 解析查询参数中的 id
function getPosterId() {
  const params = new URLSearchParams(location.search);
  const id = Number(params.get('id') || '0');
  return Number.isFinite(id) && id >= 1 && id <= 13 ? id : 1;
}

const POSTERS = Array.from({ length: 13 }, (_, i) => {
  const id = i + 1;
  return {
    id,
    title: `海报 ${id}`,
    subtitle: `活动海报第 ${id} 页`,
    desc: `这是海报 ${id} 的说明示例，可替换为真实文案。`,
    image: 'h5.png',
  };
});

function renderPoster(id) {
  const item = POSTERS.find(p => p.id === id);
  if (!item) return;
  const img = document.getElementById('posterImage');
  const title = document.getElementById('posterTitle');
  const sub = document.getElementById('posterSubtitle');
  const desc = document.getElementById('posterDesc');

  img.src = item.image;
  img.alt = `${item.title} 预览图`;
  title.textContent = item.title;
  sub.textContent = item.subtitle;
  desc.textContent = item.desc;
}

const backBtn = document.getElementById('backHome');
if (backBtn) backBtn.addEventListener('click', () => { location.href = './index.html'; });

const shareBtn = document.getElementById('shareBtn');
if (shareBtn) shareBtn.addEventListener('click', async () => {
  const url = location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert('链接已复制，可手动分享');
    }
  } catch (_) {}
});

// 切换逻辑：左右箭头与滑动手势
let currentId = getPosterId();
function updateUrl() { history.replaceState(null, '', `?id=${currentId}`); }
function prevPoster(){ currentId = currentId === 1 ? 13 : currentId - 1; renderPoster(currentId); updateUrl(); }
function nextPoster(){ currentId = currentId === 13 ? 1 : currentId + 1; renderPoster(currentId); updateUrl(); }

const prevArrow = document.getElementById('prevArrow');
if (prevArrow) prevArrow.addEventListener('click', prevPoster);
const nextArrow = document.getElementById('nextArrow');
if (nextArrow) nextArrow.addEventListener('click', nextPoster);

const contentEl = document.querySelector('.poster-content');
let startX = 0;
if (contentEl) {
  contentEl.addEventListener('touchstart', (e)=>{ startX = e.touches[0].clientX; }, {passive:true});
  contentEl.addEventListener('touchend', (e)=>{
    const endX = e.changedTouches[0].clientX;
    const delta = endX - startX;
    if (delta > 50) { prevPoster(); }
    else if (delta < -50) { nextPoster(); }
  }, {passive:true});
}

renderPoster(currentId);