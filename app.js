const $=s=>document.querySelector(s);
const escapeHtml=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'NT$ '+n.toLocaleString('zh-TW');
const soups={'昆布':0,'麻辣':20,'番茄':10};
const meats={'標準':0,'加量':40,'雙倍':80};
const categories=['全部','湯底','肉品','火鍋料'];
const backgrounds=['#efdbc1','#ebcbb5','#efd2bb','#ecd4c4','#edddc8','#e8d6bf','#e9d8b8','#e7d8c1','#e8d9c8'];
const statuses=['待確認','製作中','可取餐','已完成'];
let menu=[],category='全部',selection=null,cart=[];
try{const saved=JSON.parse(localStorage.getItem('hotpot-cart')||'[]');if(Array.isArray(saved))cart=saved.filter(i=>Number.isInteger(i.id)&&i.soup in soups&&i.meat in meats&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=20)}catch{}
async function api(url,method='GET',data){
  if(url==='/api/menu')return menuData;
  if(url==='/api/login'){
    if(data.username!==demoAccount.username||data.password!==demoAccount.password)throw Error('帳號或密碼錯誤。');
    sessionStorage.setItem('hotpot-demo-login','yes');return {ok:true};
  }
  if(url==='/api/logout'){sessionStorage.removeItem('hotpot-demo-login');return {ok:true}}
  if(url.startsWith('/api/admin')&&sessionStorage.getItem('hotpot-demo-login')!=='yes'){
    const e=new Error('請先登入。');e.status=401;throw e;
  }
  if(url==='/api/orders'){
    if(!data.name.trim()||!/^09\d{8}$/.test(data.phone)||!data.pickup||new Date(data.pickup).getTime()<Date.now()||!data.items.length)throw Error('請確認姓名、手機、取餐時間與餐點。');
    const items=data.items.map(i=>{
      const m=menu.find(x=>x.id===i.id);
      if(!m||!(i.soup in soups)||!(i.meat in meats)||i.qty<1||i.qty>20)throw Error('餐點選項有誤。');
      return {id:m.id,name:m.name,soup:i.soup,meat:i.meat,qty:i.qty,unit:unit(i)};
    });
    const id='HP'+Date.now().toString(36).toUpperCase();
    const total=items.reduce((s,i)=>s+i.unit*i.qty,0);
    const order={id,name:data.name.trim(),phone:data.phone,pickup:data.pickup,items,total,status:'待確認',created:new Date().toISOString()};
    saveLocalOrders([order,...readLocalOrders()]);return {id,total};
  }
  if(url==='/api/admin/orders')return readLocalOrders();
  if(url==='/api/admin/status'){
    const orders=readLocalOrders(),o=orders.find(x=>x.id===data.id);
    if(!o||!statuses.includes(data.status))throw Error('訂單狀態有誤。');
    o.status=data.status;saveLocalOrders(orders);return {ok:true};
  }
  throw Error('找不到操作。');
}
function soupFee(id,soup){return soup==='麻辣'&&id!==2?20:soup==='番茄'&&id!==3?10:0}
function unit(i){return (menu.find(m=>m.id===i.id)?.price||0)+soupFee(i.id,i.soup)+(meats[i.meat]||0)}
function persist(){try{localStorage.setItem('hotpot-cart',JSON.stringify(cart))}catch{};$('#cartCount').textContent=cart.reduce((n,i)=>n+i.qty,0)}
let toastTimer;
function toast(msg){$('#toast').textContent=msg;$('#toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').style.display='none',2200)}
function artPanel(m){return `<div class="art-panel" style="--art-bg:${backgrounds[m.id-1]}"><span class="art-tag">${m.category}</span>${potArt(m.style)}</div>`}
function renderMenu(){
  $('#tabs').innerHTML=categories.map(c=>`<button class="tab ${category===c?'active':''}" data-category="${c}" aria-pressed="${category===c}">${c}<span>${c==='全部'?menu.length:menu.filter(m=>m.category===c).length}</span></button>`).join('');
  $('#menuGrid').innerHTML=menu.filter(m=>category==='全部'||m.category===category).map(m=>`
    <article class="food-card" data-product="${m.id}">
      ${artPanel(m)}
      <div class="card-body"><h3>${m.name}</h3><p>${m.desc}</p>
      <div class="card-bottom"><span class="price">${money(m.price)}</span><button class="add-button" data-open="${m.id}" aria-label="客製 ${m.name}">＋ 客製</button></div></div>
    </article>`).join('');
}
function quantity(q,kind,index=''){
  return `<div class="quantity"><button type="button" data-qty="${kind}" data-index="${index}" data-delta="-1" aria-label="減少數量">−</button><span>${q}</span><button type="button" data-qty="${kind}" data-index="${index}" data-delta="1" aria-label="增加數量">＋</button></div>`;
}
function choices(label,key,options){
  if(key==='soup')options=Object.fromEntries(Object.keys(soups).map(s=>[s,soupFee(selection.id,s)]));
  return `<fieldset class="option-group"><legend>${label}</legend><div class="choices">${Object.entries(options).map(([v,extra])=>`<button type="button" class="choice ${selection[key]===v?'selected':''}" data-option="${key}" data-value="${v}" aria-pressed="${selection[key]===v}">${v}${extra?' +'+extra:''}</button>`).join('')}</div></fieldset>`;
}
function renderProduct(){
  const m=menu.find(x=>x.id===selection.id);
  $('#productContent').innerHTML=`<button class="close modal-close" data-close="productDialog" aria-label="關閉">×</button>
    ${artPanel(m)}<div class="modal-body"><h2>${m.name}</h2><p class="muted">${m.desc}</p>
    ${choices('選擇湯頭','soup',soups)}${choices('選擇肉量','meat',meats)}
    <fieldset class="option-group"><legend>數量</legend>${quantity(selection.qty,'product')}</fieldset>
    <div class="modal-action"><button class="primary" id="addToCart">加入購物車 · ${money(unit(selection)*selection.qty)}</button></div></div>`;
}
function openProduct(id){
  const m=menu.find(x=>x.id===id);if(!m)return;
  selection={id,soup:m.style==='spicy'?'麻辣':m.style==='tomato'?'番茄':'昆布',meat:'標準',qty:1};
  // The advertised price includes the default broth for these two signature pots.
  renderProduct();$('#productDialog').showModal();
}
function addCart(){
  const found=cart.find(i=>i.id===selection.id&&i.soup===selection.soup&&i.meat===selection.meat);
  if(found&&found.qty+selection.qty>20){toast('同一品項最多 20 份');return}
  if(found)found.qty+=selection.qty;else cart.push({...selection});
  persist();$('#productDialog').close();toast('已加入購物車');
}
function localDate(d){const pad=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`}
function renderCart(){
  $('#cartItems').innerHTML=cart.length?cart.map((i,index)=>{const m=menu.find(x=>x.id===i.id);return m?`<div class="cart-item"><h3>${m.name}</h3><p>湯頭：${i.soup} · 肉量：${i.meat}</p><p>單價 ${money(unit(i))}</p>
    <div class="card-bottom">${quantity(i.qty,'cart',index)}<strong class="price">${money(unit(i)*i.qty)}</strong><button class="remove" data-remove="${index}">刪除</button></div></div>`:''}).join(''):'<p class="empty">購物車還沒有餐點，先去挑一鍋吧。</p>';
  $('#cartTotal').textContent=money(cart.reduce((n,i)=>n+unit(i)*i.qty,0));
  $('#checkoutForm').hidden=!cart.length;
}
function openCart(){
  $('#orderSuccess').hidden=true;$('#checkoutError').textContent='';renderCart();
  const input=$('#checkoutForm [name=pickup]');input.min=localDate(new Date(Date.now()+60000));
  if(!input.value)input.value=localDate(new Date(Date.now()+30*60000));
  $('#cartDialog').showModal();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');const close=b?.dataset.close;
  if(close){$('#'+close).close();return}
  if(b?.dataset.category){category=b.dataset.category;renderMenu();return}
  if(b?.dataset.open){openProduct(Number(b.dataset.open));return}
  if(b?.dataset.option){selection[b.dataset.option]=b.dataset.value;renderProduct();return}
  if(b?.dataset.qty){
    const d=Number(b.dataset.delta);
    if(b.dataset.qty==='product'){selection.qty=Math.max(1,Math.min(20,selection.qty+d));renderProduct()}
    else{const i=cart[Number(b.dataset.index)];if(i)i.qty=Math.max(1,Math.min(20,i.qty+d));persist();renderCart()}
    return;
  }
  if(b?.dataset.remove!==undefined){cart.splice(Number(b.dataset.remove),1);persist();renderCart();return}
  if(b?.id==='addToCart'){addCart();return}
  const card=e.target.closest('[data-product]');if(card)openProduct(Number(card.dataset.product));
});
$('#cartButton').addEventListener('click',openCart);
$('#checkoutForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!cart.length)return;
  const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));
  $('#submitOrder').disabled=true;$('#checkoutError').textContent='';
  try{
    const result=await api('/api/orders','POST',{...data,items:cart});
    cart=[];persist();renderCart();$('#cartItems').innerHTML='';form.hidden=true;
    $('#orderSuccess').innerHTML=`<div class="panel"><h2>訂單已送出</h2><p>訂單編號 ${escapeHtml(result.id)}</p><p>合計 ${money(result.total)}，到店付款。</p><button class="primary modal-action" data-close="cartDialog">繼續逛菜單</button></div>`;
    $('#orderSuccess').hidden=false;form.reset();
  }catch(err){$('#checkoutError').textContent=err.message}
  finally{$('#submitOrder').disabled=false}
});
function showLogin(){ $('#loginPanel').hidden=false;$('#ordersPanel').hidden=true }
function renderOrders(orders){
  $('#loginPanel').hidden=true;$('#ordersPanel').hidden=false;
  $('#orderSummary').textContent=`共 ${orders.length} 筆訂單 · 營業額 ${money(orders.reduce((s,o)=>s+o.total,0))} · ${orders.filter(o=>o.status!=='已完成').length} 筆尚未完成`;
  $('#orderList').innerHTML=orders.length?orders.map(o=>`<article class="order-card">
    <div class="order-meta"><div><h3>訂單 ${escapeHtml(o.id)}</h3><p>下單時間 ${escapeHtml(new Date(o.created).toLocaleString('zh-TW'))}</p><p>${escapeHtml(o.name)} · ${escapeHtml(o.phone)}</p><p>取餐時間 ${escapeHtml(o.pickup.replace('T',' '))}</p></div>
    <label>製作狀態<select data-status-id="${escapeHtml(o.id)}">${statuses.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></label></div>
    <div class="order-lines">${o.items.map(i=>`<p>${escapeHtml(i.name)} × ${i.qty} · 湯頭 ${escapeHtml(i.soup)} · 肉量 ${escapeHtml(i.meat)} · ${money(i.unit*i.qty)}</p>`).join('')}</div>
    <strong class="price">${money(o.total)}</strong> <span class="muted">· 到店付款</span></article>`).join(''):'<div class="panel empty">目前尚無訂單。</div>';
}
async function loadOrders(){
  try{renderOrders(await api('/api/admin/orders'))}
  catch(e){if(e.status===401)showLogin();else toast(e.message)}
}
$('#loginForm').addEventListener('submit',async e=>{
  e.preventDefault();const form=e.currentTarget;$('#loginError').textContent='';
  try{await api('/api/login','POST',Object.fromEntries(new FormData(form)));form.reset();await loadOrders()}
  catch(err){$('#loginError').textContent=err.message}
});
$('#refreshOrders').addEventListener('click',loadOrders);
$('#logout').addEventListener('click',async()=>{try{await api('/api/logout','POST');showLogin();toast('已登出')}catch(e){toast(e.message)}});
$('#orderList').addEventListener('change',async e=>{
  const s=e.target;if(!s.dataset.statusId)return;s.disabled=true;
  try{await api('/api/admin/status','POST',{id:s.dataset.statusId,status:s.value});toast('狀態已更新');await loadOrders()}
  catch(err){toast(err.message);await loadOrders()}finally{s.disabled=false}
});
function route(){
  const admin=location.hash==='#admin';
  $('#shopView').hidden=admin;$('#adminView').hidden=!admin;$('#cartButton').hidden=admin;
  $('#shopLink').classList.toggle('active',!admin);$('#adminLink').classList.toggle('active',admin);
  if(admin)loadOrders();
  else if(location.hash==='#menu')requestAnimationFrame(()=>$('#menu').scrollIntoView());
  else window.scrollTo(0,0);
}
async function init(){
  $('#logo').innerHTML=logoArt;$('#heroArt').innerHTML=potArt('kombu',true);
  try{menu=await api('/api/menu');renderMenu();persist()}
  catch(e){$('#menuGrid').innerHTML='<p class="error">無法載入菜單，請確認伺服器已啟動。</p>'}
  route();
}
window.addEventListener('hashchange',route);init();
