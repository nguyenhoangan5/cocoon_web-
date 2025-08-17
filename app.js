
const PRODUCTS = [
  {id:1,name:'Bitter Melon Sunscreen',price:199000, img:'assets/KCN_KhoQua.jpg', desc:'Sunscreen nhẹ, không gây nhờn.'},
  {id:2,name:'Rose Serum',price:249000, img:'assets/Serum.jpg', desc:'Tinh chất hoa hồng làm sáng da.'},
  {id:3,name:'Turmeric Face Mask',price:99000, img:'assets/Matnanghe.jpg', desc:'Mặt nạ nghệ giúp làm dịu.'},
  {id:4,name:'Lotus Mist',price:89000, img:'assets/dgBuoi.jpg', desc:'Xịt khoáng làm dịu, cấp ẩm.'},
  {id:5,name:'Grapefruit Hair Spray',price:129000, img:'assets/XitToc.jpg', desc:'Tạo phồng tóc mềm mại.'},
  {id:6,name:'Lip Balm',price:59000, img:'assets/ttbc.jpg', desc:'Dưỡng môi nhẹ nhàng.'}
];

function $(s){ return document.querySelector(s); }
function $all(s){ return document.querySelectorAll(s); }

function renderProducts(targetId){
  const target = document.getElementById(targetId);
  if(!target) return;
  target.innerHTML = '';
  PRODUCTS.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p class="price">${p.price.toLocaleString('vi-VN')} VND</p>
      <p style="color:var(--muted)">${p.desc}</p>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn primary add" data-id="${p.id}">Thêm vào giỏ</button>
        <a class="btn ghost" href="product.html?id=${p.id}">Xem chi tiết</a>
      </div>
    `;
    target.appendChild(card);
  });
}

function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  document.getElementById('cartCount').innerText = cart.length;
}

document.addEventListener('click', e=>{
  if(e.target.matches('.add')){
    const id = +e.target.dataset.id;
    const p = PRODUCTS.find(x=>x.id===id);
    if(!p) return;
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    cart.push(p);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Đã thêm: '+p.name);
  }
});

window.addEventListener('DOMContentLoaded', ()=>{
  updateCartCount();
  // if product list container exists, render
  renderProducts('productList');
  renderProducts('featuredList');
  // search
  const s = document.getElementById('searchInput');
  if(s){
    s.addEventListener('keypress', ev=>{
      if(ev.key==='Enter'){
        const q = s.value.toLowerCase();
        const found = PRODUCTS.filter(p=>p.name.toLowerCase().includes(q));
        const target = document.getElementById('productList');
        if(target){
          target.innerHTML='';
          found.forEach(p=>{
            const el = document.createElement('div');
            el.className='card product-card';
            el.innerHTML = `<img src="${p.img}" alt="${p.name}"/><h3>${p.name}</h3><p class="price">${p.price.toLocaleString('vi-VN')} VND</p>`;
            target.appendChild(el);
          });
        }
      }
    });
  }
});
