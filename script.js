document.addEventListener('DOMContentLoaded',()=>{


const nameInput=document.querySelector('.whole input');
const enterBtn=document.querySelector('.whole button');
const loginBox=document.querySelector('.whole');
const body=document.body;
const siteContent=document.getElementById('siteContent');
const greetUser=document.getElementById('greetUser');
const cartCount=document.getElementById('cartCount');
const reset=document.querySelector(".resetbtn");
let cart=0;
               
                            

function enterSite(){
    const name=nameInput.value.trim();
                                 
    if (name ===''){
        nameInput.focus();
        nameInput.style.border='2px solid red';
        return;
    }
     
    greetUser.textContent=`Hi, ${name}!`;
     
    body.classList.remove('login-box');
       
    loginBox.style.display='none';
     
    siteContent.classList.remove('hidden');
    
}
                     
enterBtn.addEventListener('click',enterSite);

nameInput.addEventListener('keydown',(e)=>{
    if (e.key==='Enter') enterSite();
});

document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click',() => {
        cart++;
        cartCount.textContent=cart;
    });
});

