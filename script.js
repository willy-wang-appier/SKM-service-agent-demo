/* ================= Data ================= */
const personas = [
  "時尚美妝達人","果粉靈感玩家","暖心毛孩爸媽","智慧生活體驗家",
  "潮流生活選物家","科技生活玩家","玩樂旅遊達人","品味香氛賞家"
];

// Ordered by column pairs (top,bottom) to match screenshot with grid-auto-flow:column
const flagshipBrands = [
  "ESTĒE LAUDER","SK-II",
  "PRADA BEAUTY","YSL",
  "HELENA RUBINSTEIN","點睛品 Chow Sang Sang Group",
  "10/10 APOTHECARY","TOM FORD",
  "ALBION","SHISEIDO",
  "AHKAH","LANCÔME",
  "Vendome Aoyama","EDITIONS DE PARFUMS FREDERIC MALLE",
  "redLine","Maison Francis Kurkdjian Paris"
];

// Collections right column (top two fully visible; bottom two cut off in screenshot -> category only)
const collectionProducts = [
  {cat:"中秋禮品手冊", name:"小倉山莊 百人一首歌牌 米菓禮盒(大)｜中秋禮品…", price:"1,590", ph:"商品圖", icon:"gift"},
  {cat:"中秋禮品手冊", name:"月映璀璨 島嶼極致甜點選｜中秋禮品手冊", price:"990", ph:"商品圖", icon:"gift"},
  {cat:"中秋禮品手冊", name:"", price:"", ph:"商品圖（截圖裁切）", blocked:true, icon:"gift"},
  {cat:"中秋禮品手冊", name:"", price:"", ph:"商品圖（截圖裁切）", blocked:true, icon:"gift"}
];

const mustbuy = [
  {cat:"KIEHL'S", name:"【KIEHL'S契爾氏】RHC+膠原快充精華", price:"2,400", actions:"view", icon:"serum", img:"images/product-kiehls.jpg"},
  {cat:"YSL", name:"【YSL Beauty】時尚4色眼影盤", price:"3,100", actions:"view", icon:"palette", img:"images/product-ysl.webp"},
  {cat:"MAC", name:"【MAC】裸棕秘境系列-超鎖吻霧感唇釉", price:"1,200", actions:"view", icon:"lipstick", img:"images/product-mac.png"},
  {cat:"HELENA RUBINSTEIN", name:"【HELENA RUBINSTEIN赫蓮娜】綠寶再生上市雙品組", price:"13,000", was:"19,140", sale:true, actions:"cart", icon:"jar"}
];

const popular = [
  {cat:"RedLine", name:"Illusion 鑽石18K玫瑰金 經典紅線手鏈", price:"23,500", actions:"cart", icon:"jewelry", img:"images/product-redline.jpg"},
  {cat:"va vendome aoyama", name:"*【va vendome aoyama】VI 六爪單鑽項鍊(0.03ct)", price:"14,000", actions:"cart", icon:"jewelry", img:"images/product-vavendome.webp"},
  {cat:"AHKAH", name:"DT【AHKAH】【線上獨家】rola heart 項鍊", price:"13,900", actions:"cart", icon:"jewelry", img:"images/product-ahkah.webp"},
  {cat:"ME30", name:"Minimalism - Tidal 珍珠手鍊", price:"2,470", was:"2,600", sale:true, actions:"cart", icon:"jewelry", img:"images/product-me30.jpg"}
];

const brandProducts = [
  {cat:"ESTEE LAUDER", name:"【IU同款新色#06冰紛莓果】ESTEE LAUDER 雅…", price:"990", icon:"lipstick"},
  {cat:"ESTEE LAUDER", name:"【ESTEE LAUDER】白金黑松露逆時霜組", price:"8,450", was:"10,319", icon:"jar", img:"images/product-estee-jar.png"},
  {cat:"ESTEE LAUDER", name:"【ESTEE LAUDER】年輕無敵一夜修護膠原霜75ML", price:"5,600", icon:"jar", img:"images/product-estee-jar.png"},
  {cat:"ESTEE LAUDER", name:"【ESTEE LAUDER】粉持久完美鎖妝氣墊粉餅", price:"2,400", icon:"palette"}
];

/* ================= Helpers ================= */
const el = (html) => { const t=document.createElement("template"); t.innerHTML=html.trim(); return t.content.firstChild; };

function priceHTML(p){
  if(!p.price) return "";
  const was = p.was ? `<span class="was">NT$ ${p.was}</span>` : "";
  return `<div class="price">${was}NT$ ${p.price}</div>`;
}

function actionsHTML(type){
  if(!type) return "";
  const eye = `<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
  const bag = `<svg class="ico" viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;
  const lens = `<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>`;
  const first = type==="cart"
    ? `<a href="#">${bag}加入購物車</a>`
    : `<a href="#">${eye}查看商品</a>`;
  return `<div class="actions">${first}<a href="#">${lens}快速預覽</a></div>`;
}

function productCard(p){
  return `
  <article class="pcard">
    ${p.sale ? `<span class="sale-badge">Sale</span>`:""}
    <div class="thumb" data-icon="${p.icon||"serum"}">${p.img ? `<img class="thumb-img" src="${p.img}" alt="${p.name||p.cat||""}">` : ""}</div>
    <div class="body">
      <div class="cat">${p.cat||""}</div>
      <div class="name">${p.name||""}</div>
      ${priceHTML(p)}
      ${actionsHTML(p.actions)}
    </div>
  </article>`;
}

/* ================= Render ================= */
function render(){
  // Personas
  const ps = document.getElementById("personaScroll");
  personas.forEach((name, i)=>{
    ps.appendChild(el(`<div class="persona"><div class="persona-circle" data-avatar="${(i%8)+1}"></div><span>${name}</span></div>`));
  });

  // Flagship brands
  const bs = document.getElementById("brandScroll");
  flagshipBrands.forEach(b=>{
    bs.appendChild(el(`<div class="brand-logo"><span>${b}</span></div>`));
  });

  // Collection products
  const cp = document.getElementById("collectionProducts");
  collectionProducts.forEach(p=> cp.appendChild(el(productCard(p))));

  // Must buy
  const mb = document.getElementById("mustbuyGrid");
  mustbuy.forEach(p=> mb.appendChild(el(productCard(p))));

  // Popular
  const pg = document.getElementById("popularGrid");
  popular.forEach(p=> pg.appendChild(el(productCard(p))));

  // Brand products + description block
  const bp = document.getElementById("brandProducts");
  brandProducts.forEach(p=> bp.appendChild(el(productCard(p))));
  bp.appendChild(el(`
    <div class="brand-desc">
      <h4>ESTEE LAUDER</h4>
      <p>ESTEE LAUDER雅詩蘭黛小棕瓶修護精華，對抗初老與熟齡肌困擾，搭配原生露與特潤眼霜完整修護，百貨專櫃正貨保證，就在skm online旗艦館，立即選購，享限時滿額贈禮，安心購物首選。</p>
    </div>`));
}

/* ================= Interactions ================= */
function bindEvents(){
  // Promo close
  const promo = document.getElementById("promoBanner");
  document.getElementById("promoClose").addEventListener("click", ()=> promo.classList.add("hide"));

  // Mobile menu
  const burger = document.querySelector(".hamburger");
  const nav = document.querySelector(".main-nav");
  burger.addEventListener("click", ()=>{
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true":"false");
  });

  // Tab switching (visual only)
  document.querySelectorAll(".pill-tabs, .link-tabs").forEach(group=>{
    group.querySelectorAll("a").forEach(tab=>{
      tab.addEventListener("click", (e)=>{
        e.preventDefault();
        group.querySelectorAll("a").forEach(a=>a.classList.remove("active"));
        tab.classList.add("active");
      });
    });
  });

  // Back to top
  const back = document.getElementById("backTop");
  window.addEventListener("scroll", ()=>{
    back.classList.toggle("show", window.scrollY > 600);
  });
  back.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));

  // Keep commerce actions inert (prototype)
  document.addEventListener("click", (e)=>{
    const a = e.target.closest(".actions a, .btn-outline, .search-btn");
    if(a){ e.preventDefault(); }
  });
}

document.addEventListener("DOMContentLoaded", ()=>{ render(); bindEvents(); });
