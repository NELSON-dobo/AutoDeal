import {cars} from "./voiture.js"
//variables gloobales
const cart= JSON.parse(localStorage.getItem("cart"))||[];
// const cartContainer=document.getElementById("cart-items");
// const tota=document.getElementById("cart-total");
const cartcount=document.getElementById("cartcount");
//menu responsive
const menu=document.getElementById("menu-to");
const navbar=document.getElementById("bu");
menu.addEventListener("click",()=>{navbar.classList.toggle("active")});

/* ---------------- Fonctions pour afficher les voitures ---------------- */

const catalogueEl = document.getElementById("catalogue");

function displayCars(list) {
  catalogueEl.innerHTML = "";
  if (!list.length) {
    catalogueEl.innerHTML = "<p>Aucune voiture trouvée</p>";
    return;
  }
  list.forEach(car => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${car.image}" alt="${car.name}">
      <div class="card-content">
        <h3>${car.name} (${car.year})</h3>
        <p><strong>${car.model}</strong></p>
        <p>Prix: ${car.price.toLocaleString("fr-FR")} €</p>
        <div class="actions">
          <button class="btn btn-primary btn-add-cart"><i class="fa fa-cart-plus"></i>Ajouter</button>
          <a href="details.html?id=${car.id}" class="btn btn-details">Voir détails</a>
        </div>
      </div>
    `;
    // ajouter l'element au boutton
    const btnAjout=card.querySelector('.btn-add-cart');
    btnAjout.addEventListener('click',()=>{ajouterAuPanier(car.image, car.name,car.price);});
    // console.log(ajouterAuPanier);
    catalogueEl.appendChild(card);
  });
}

/*funtion pour ajouter au panier */
function ajouterAuPanier(image, nom, prix){
  prix=parseFloat(prix)
  // cree un objet produit
  const produit={
    image:image,
    nom:nom,
    prix:prix}
// ajouter au tableau
  cart.push(produit);
localStorage.setItem("cart",JSON.stringify(cart));
  //mettre a jour le panier 
  afficherPanier();
  afficherNotification(`${nom} ajoute au panier`)}

  //animation du bouton panier 
// const btnPanier=document.getElementById('btnpanier');
// btnPanier.style.transform='scale(1.2)';
// setTimeout(()=>{btnPanier.style.transform='scale(1)';},200);
// fontion de notification 
function afficherNotification(message){
  let notif=document.createElement("div");
  notif.textContent=message;
  notif.className="notif";
  document.body.appendChild(notif);
  setTimeout(()=>notif.remove(),2000);
}
// }
//fontion pour ajouter le panier
function afficherPanier(){
  if(cartcount){
    cartcount.textContent=cart.length;
  }}
  
  // cartContainer.innerHTML='';
//   let total=0;
// if(cart.length==0){
//   cartContainer.innerHTML='<p style="text-align:center; color:#999;">votre panier est vide</p>'
//   tota.textContent='';
//   cartcount.textContent='0';
//   return;
// }}

  //vide avant de reconstruire
//   cart.forEach((item,index)=>{const div=document.createElement('div');
// div.className="cart-item";
//  div.innerHTML=
// `<img src="${item.image}" alt="item.nom">
// <p>${item.nane}</p>
// <p>${item.prix.toLocaleString("fr-FR")}$</p>`;
// cartContainer.appendChild(div);
// total+=item.prix;
// });

// tota.textContent=`Total :${total.toLocaleString("fr-FR")}`;
// cartcount.textContent=cart.length;
//scroll vers le panier
// const cartSection=document.getElementById("cart-section");
// if(cartSection){
// cartSection.scrollIntoView({behavior:'smooth',block:'start'});
// }


// }
// const panier=document.getElementById("panier")
// document.querySelectorAll('.btn-add-cart').forEach(button =>{button.addEventListener('click',()=>{const car=button.closest('.card');
// const image=car.querySelector('img').src;
// const nom=car.querySelector('h3').textContent;
// const prixText=car.querySelector('p:last-of-type').textContent;
// const prix=parseFloat(prixText.replace(/[^\d.]/g,''));
// ajouterAuPanier
// });
// });
// function addToCart(id) {
//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const car = cars.find(c => c.id === id);
//   if (!car) return;
//   cart.push(car);
//   localStorage.setItem("cart", JSON.stringify(cart));
//   alert(`${car.name} a été ajouté au panier !`);
// }

/* ---------------- Filtres ---------------- */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;
  const category = btn.dataset.category;
  if (category === "all") {
    displayCars(cars);
  } else {
    displayCars(cars.filter(c => c.category === category));
  }
});

/* ---------------- Init ---------------- */

displayCars(cars);
afficherPanier();
// ajouterAuPanier();
// const modal=document.getElementById("cart-modal");
// const btnPanier=document.querySelector(".btnpanier");
// const closeBtn=document.querySelector(".close");
// btnPanier.addEventListener("click",()=>{modal.style.display="block";});
// closeBtn.addEventListener("click",()=>{modal.style.display="none"});
// window.addEventListener("click",(e)=>{if(e.ta==modal){
//   modal.style.display="none"
// }});