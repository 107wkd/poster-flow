const ITEMS = Array.from({length:13}, (_,i)=>({
  id:i+1,
  title:`海报 ${i+1}`,
  subtitle:`活动海报第 ${i+1} 页`,
}));

const gridEl = document.getElementById('grid');

function renderGrid(){
  gridEl.innerHTML='';
  ITEMS.forEach(({id,title,subtitle})=>{
    const btn=document.createElement('button');
    btn.className='tile';
    btn.setAttribute('role','gridcell');
    btn.setAttribute('aria-label',`${title}，${subtitle}`);
    const label=document.createElement('span');
    label.className='tile-label';
    label.textContent=title;
    const sub=document.createElement('span');
    sub.className='tile-sub';
    sub.textContent=subtitle;
    btn.append(label,sub);
    btn.addEventListener('click',()=>{
      location.href=`poster.html?id=${id}`;
    });
    gridEl.appendChild(btn);
  });
}

renderGrid();