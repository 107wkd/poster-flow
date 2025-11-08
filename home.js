// 按钮名称按要求替换为 13 个自定义标题
const NAMES = [
  '流云诗意画',
  '空山新雨幕',
  '疏影留白间',
  '镜湖倒影谱',
  '墨韵山水卷',
  '浮光掠影诗',
  '微尘静物书',
  '长河落日圆',
  '夜阑星轨图',
  '寂巷灯影痕',
  '归鸟暮天薄',
  '残荷听雨声',
  '素雪覆千山',
];

const ITEMS = Array.from({length:13}, (_,i)=>({
  id:i+1,
  title:NAMES[i],
}));

const gridEl = document.getElementById('grid');

function renderGrid(){
  if(!gridEl) return;
  gridEl.innerHTML='';
  ITEMS.forEach(({id,title})=>{
    const btn=document.createElement('button');
    btn.className='tile';
    btn.setAttribute('role','gridcell');
    btn.setAttribute('aria-label',title);
    const label=document.createElement('span');
    label.className='tile-label';
    label.textContent=title;
    btn.append(label);
    btn.addEventListener('click',()=>{
      location.href=`poster.html?id=${id}`;
    });
    // ripple effect
    btn.addEventListener('pointerdown',(e)=>{
      const rect=btn.getBoundingClientRect();
      const size=Math.max(rect.width,rect.height);
      const ripple=document.createElement('span');
      ripple.className='ripple';
      ripple.style.width=ripple.style.height=size+'px';
      ripple.style.left=(e.clientX-rect.left-size/2)+'px';
      ripple.style.top=(e.clientY-rect.top-size/2)+'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend',()=>ripple.remove());
    });
    gridEl.appendChild(btn);
  });
}

renderGrid();
