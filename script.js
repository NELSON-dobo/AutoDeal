// script.js
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
 
let vp=cars.filter(cars=>cars.featured === true);
const ecran=document.getElementById("list")
for (let voiture of vp) {
     let carte =card(voiture);
    ecran.insertAdjacentHTML("beforeend",carte)

}
    function card(voiture) {
        let cart=`<div class="cart">
          <img src="${voiture.image}" alt="${voiture.name}" class="img">
                <h3>${voiture.name}</h3>
                <i>${voiture.year}</i>
                <p>${voiture.price}</p>
            <div class="f">
             <button class="ne">Ajouter</button>   
             <button class="nel" id="btn btn-details">View Details</button>
            <div>
        </div>`
        return(cart)     
      }  


import {cars} from "./js/voiture.js"