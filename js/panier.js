//recperation du panier depuis le localstorage
const cart=JSON.parse(localStorage.getItem("cart"))|| [];
const cartContainer=document.getElementById("cart-items");
const tota=document.getElementById("cart-total");
//fontion pour afficher le panier
function afficherPanier(){
    cartContainer.innerHTML='';
    let total = 0;
    if(cart.length === 0){
cartContainer.innerHTML='<p style="text-align:center; color:#999;">Votre Panier est vide </p>'
tota.textContent=''
return;
}
cart.forEach((item,index)=>{const div=document.createElement('div');
div.className="cart-item";
 div.innerHTML=
`<img src="${item.image}" alt="item.nom" width="400"  height="30%">
<div class="cart-info">
<p> <strong>${item.nom}</strong></p>
<p>${item.prix.toLocaleString("fr-FR")}$</p>
</div>
`;
cartContainer.appendChild(div);
total+=item.prix;
});

tota.textContent=`Total :${total.toLocaleString("fr-FR")} $`;

// gestion suppression=
// const boutonSuppr=document.querySelectorAll(".btn-supprimer");
// boutonSuppr.forEach(btn=>{btn.addEventListener("click",()=>{const index=btn.dataset.index;
// cart.splice(index,1);
// localStorage.setItem("cart",JSON.stringify(cart));
// afficherPanier();
// });
// });
}
//vider le panier 
function viderPanier(){
    localStorage.removeItem("cart");
    cart.length=0;
    afficherPanier();
}
afficherPanier();