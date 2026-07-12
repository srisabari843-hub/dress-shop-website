document.addEventListener('DOMContentLoaded',()=>{


    const products=[
        {id:1, name:"floral Summer Dress",price:29.99,cat:"summer",imgClass:"img-floral"},
        {id:2,name:"Denim Jacket Dress",price:34.99,cat:"casual",imgClass:"img-denim"},
        {id:3,name:"Evening Gown",price:49.99,cat:"formal",imgClass:"img-gown"},
        {id:4,name:"Casual wrap Dress",price:24.99,cat:"casual",imgClass:"img-casual"},
        {id:5,name:"Boho Maxi Dress",price:39.99,cat:"summer",imgClass:"img-boho"},
        {id:6,name:"office Wear Dress",price:27.99,cat:"formal",imgClass:"img-office"},
    ];

    let cart=[];
    let wishlist=[];
    let activeCategory="all";
    let searchTerm="";
    let sortMode="default";


const nameInput=document.querySelector('.whole input');
const enterBtn=document.querySelector('.whole button');
const loginBox=document.querySelector('.whole');
const body=document.body;
const siteContent=document.getElementById('siteContent');
const greetUser=document.getElementById('greetUser');
const loginError=document.getElementById('loginError');

               
                            

function enterSite(){
    const name=nameInput.value.trim();
                                 
    if (name ===''){
        nameInput.focus();
       
        loginError.textContent='Please enter your name to continue.'
        return;
    }
     
    greetUser.textContent=`Hi, ${name}!`;
     
    body.classList.remove('login-box');
       
    loginBox.style.display='none';
     
    siteContent.classList.remove('hidden');

    renderProducts();
    renderWishlist();
    
}
                     
enterBtn.addEventListener('click',enterSite);

nameInput.addEventListener('keydown',(e)=>{
    if (e.key==='Enter') enterSite();
});



document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click',()=>{
        const target=document.getElementById(el.dataset.scroll);
        if(target) target.scrollIntoView({behavior:'smooth'});
    });
});

document.getElementById('filterBar').addEventListener('click',(e)=>{
    if (!e.target.classList.contains('filter-btn')) return;
        document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
        e.target.classList.add('active');
        activeCategory=e.target.dataset.cat;
        renderProducts();
});

document.getElementById('searchInput').addEventListener('input',(e)=>{
    searchTerm=e.target.value.toLowerCase();
    renderProducts();
});


document.getElementById('sortSelect').addEventListener('change',(e)=>{
    sortMode=e.target.value;
    renderProducts();
});


const productGrid=document.getElementById('productGrid');

function renderProducts(){
    let filtered=products.filter(p => {
        const matchesCat=activeCategory==='all' || p.cat===activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchTerm);
        return matchesCat && matchesSearch;
    });

    if (sortMode==='low-high') filtered=[...filtered].sort((a,b)=>a.price-b.price);
    if (sortMode==='high-low') filtered=[...filtered].sort((a,b)=>b.price-a.price);
    if (sortMode==='name') filtered=[...filtered].sort((a,b)=>a.name.localeCompare(b.name));


    productGrid.innerHTML='';

    if(filtered.length===0){
        productGrid.innerHTML='<div class="no-results">No dress match your search.</div>';
        return;
    }


    filtered.forEach(p=>{
        const card=document.createElement('div');
        card.className='product-card';
        const isWishlisted=wishlist.includes(p.id);

        card.innerHTML=`
        <div class="product-img ${p.imgClass}"></div>
        <button class="wishlist-heart ${isWishlisted ? 'active' : ''}" data-id="${p.id}">${isWishlisted ? '♥' : '♡'}</button>
        <h3>${p.name}</h3>
        <p class="price">$${p.price.toFixed(2)}</p>
        <button class="add-cart-btn" data-id="${p.id}">Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}




productGrid.addEventListener('click',(e)=>{
    const id=Number(e.target.dataset.id);
    if (e.target.classList.contains('add-cart-btn')) addToCart(id);
    if (e.target.classList.contains('wishlist-heart')) toggleWishlist(id);
})



function addToCart(id){
    const existing=cart.find(itm=>itm.id===id);
    if (existing){
        existing.qty++;
    }
    else{
        cart.push({id,qty:1});
    }
    renderCart();
    openCart();
}

function changeQty(id,delta){
    const item=cart.find(i=>i.id===id);
 
    if(!item) return;
    item.qty+=delta;
    if (item.qty<=0){
        cart=cart.filter(i => i.id!==id);
    }
    renderCart();
}


function removeFromCart(id){
    cart=cart.filter(i=>i.id!==id);
    renderCart();
}

const cartItemsEl=document.getElementById('cartItems');
const cartCountEl=document.getElementById('cartCount');
const cartTotalEl=document.getElementById('cartTotal');
const checkoutBtn=document.getElementById('checkoutBtn');


function renderCart()
{
    const totalQty=cart.reduce((sum,i)=>sum+i.qty,0);
    cartCountEl.textContent=totalQty;
    
    if (cart.length===0){
        cartItemsEl.innerHTML='<div class="cart-empty">Your cart is Empty.</div>';
        cartTotalEl.textContent='$0.00';
        checkoutBtn.disabled=true;
        return;
    }


    checkoutBtn.disabled=false;
    let total=0;
    cartItemsEl.innerHTML='';

    cart.forEach(item => {
        const product=products.find(p=>p.id===item.id);
        const lineTotal=product.price*item.qty;
        total+=lineTotal;

         
        const row=document.createElement('div');
        row.className='cart-item';
        row.innerHTML=`
          <div class="cart-item-swatch ${product.imgClass}"></div>
          <div class="cart-item-info">
            <h4>${product.name}</h4>
            <P class="price">$${lineTotal.toFixed(2)}</P>
            <div class="qty-controls">
                <button class="qty-minus" data-id="${item.id}">-</button>
                <span>${item.qty}</span>
                <button  class="qty-plus" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            </div>
          </div>`;
          cartItemsEl.appendChild(row);
    });


    cartTotalEl.textContent=`$${total.toFixed(2)}`;
}


cartItemsEl.addEventListener('click',(e)=>{
    const id=Number(e.target.dataset.id);
    if(e.target.classList.contains('qty-plus')) changeQty(id,1);
    if(e.target.classList.contains('qty-minus')) changeQty(id,-1);
    if(e.target.classList.contains('remove-item')) removeFromCart(id);
});



const cartDrawer=document.getElementById('cartDrawer');
const cartOverlay=document.getElementById('cartOverlay');


function openCart(){
    cartDrawerdo.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCartFn(){
    cartDrawerdo.classList.remove('open');
    cartOverlay.classList.remove('open');
}


document.getElementById('cartToggle').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCartFn);
cartOverlay.addEventListener('click',closeCartFn);



const wishlistCountEl=document.getElementById('wishlistCount');
const wishlistItemsEl=document.getElementById('wishlistItems');
const wishlistDrawer=document.getElementById('wishlistDrawer');


function toggleWishlist(id){
    if(wishlist.includes(id)){
        wishlist=wishlist.filter(w => w!==id);
    }
    else{
        wishlist.push(id);
    }
    renderProducts();
    renderWishlist();
}


function renderWishlist(){
    wishlistCountEl.textContent=wishlist.length;

    if(wishlist.length===0){
        wishlistItemsEl.innerHTML='<div class="wishlist-empty">No Favourits until now.Tap dress to Save</div>';
        return;
    }

    wishlistItemsEl.innerHTML='';
    wishlist.forEach(id=>{
        const product=products.find(p=>p.id===id);
        const row=document.createElement('div');
        row.className='wishlist-item'

        row.innerHTML=`
        <div class="wishlist-item-swatch ${product.imgClass}"></div>
        <div class="wishlist-item-info">
        <h4>${product.name}</h4>
        <p class="price">$${product.price.toFixed(2)}</p>
        </div>
        <button class="remove-item" data-id="${id}">Remove</button>`;
        wishlistItemsEl.appendChild(row);
    });
}


wishlistItemsEl.addEventListener('click',(e)=>{
    if (e.target.classList.contains('remove-item')){
        toggleWishlist(Number(e.target.dataset.id));
    }
});


document.getElementById('wishlistToggle').addEventListener('click',()=>{
    wishlistDrawer.classList.add('open');
});

document.getElementById('closeWishlist').addEventListener('click',()=>{
    wishlistDrawer.classList.remove('open');
});




    document.getElementById('newsletterForm').addEventListener('submit',(e)=>{
     e.preventDefault();
     const email=document.getElementById("newsletterEmail").value.trim();
     const msg=document.getElementById('newsletterMsg');
     if (!email) return;
     msg.textContent=`Thanks! We'll send updates to ${email}.`;
     document.getElementById('newsletterEmail').value='';
    });


    const confirmOverlay=document.getElementById('confirmOverlay');
    const confirmMsg=document.getElementById('confirmMsg');

    checkoutBtn.addEventListener('click',()=>{
        if (cart.length===0)return;
        const totalQty=cart.reduce((sum,i)=>sum+i.qty,0);
        confirmMsg.textContent=`Your order of ${totalQty} item ${totalQty > 1 ? 's' : ''}has been placed succssfully. `;
        cart=[];
        renderCart();
        closeCartFn();
        confirmOverlay.classList.add('open');
    });


    document.getElementById('confirmClose').addEventListener('click',()=>{
        confirmOverlay.classList.remove('open');
    });

   



});



