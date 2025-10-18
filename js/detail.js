// script.js
import {cars} from "../js/voiture.js"
document.addEventListener("DOMContentLoaded",()=>{
    const men=document.querySelector('.menu-to');
    const na=document.querySelector('.link-nav');
    men.addEventListener('click',()=>{
        na.classList.toggle('active');
    });
});
const a=location.href
const ide=a.split('=').pop()
const cass=cars.find((e)=>e.id == ide);
const ecran=document.getElementById("pho")
if (cass){
    let carte =card(cass);
    ecran.insertAdjacentHTML("beforeend",carte)
}else{
    ecran.innerHTML="<p>Aucune voiture trouvee</p>"
}
function card(car){
    return`<div class="cart">
    <div class="im">
    <img src="${car.image}" alt="des" class="img">
    </div>
          
        <div class="droite"> <strong class="nom">${car.name} <br>
          </strong>
          <strong class="prix">${car.price}$</strong> <br> Elle offre une consommation de caburant exceptionnelles <br>sans comprometre le confort et les performances.<br> Ideale pour les trajets  quotidients et les longs trajets,<br>elle beneficie de fontionnalites  de securites de securite avancees et technologies modernes.<br><br> 
       <button>   <a>Ajouter au panier</a></button>
          <button><a href="./cart.html">Retour aux voitures</a></button>
          </div>
    
          
       </div>`
}
{/* <div class="cart">
          <img src="${car.image}" alt="des" class="img">
        
       </div> */}


// const b=location.href
// const idef=b.split('=').pop()
// const cas=cars.find((e)=>e.id == idef);
// const ecra=document.getElementById("pho")
// if (cas){
//     let carte =card(cas);
//     ecra.insertAdjacentHTML("beforeend",carte)
// }else{
//     ecra.innerHTML="<p>Aucune voiture trouvee</p>"
// }
// function card(car){
//     return`<div class="cart">
//           <img src="${car.image}" alt="des" class="img">
//           <p>
//        </div>`
// }





// const voi=document.getElementById("voi");
//pour renvoiyer l'URL complete de la page et stoque dans a
// const a=location.href
//separe la chaine sur le caracteres = et retourne un tableau puis prends le dernier element de ceux tableau
// console.log(a.split('=').pop())
// const ide=a.split('=').pop()
//parcoure le tableau cars et renvoie le 1er element pour lequel la fontion 
// const cass=cars.find((e)=>{
//     if(ide==e.id){
//         return(e)
//     }
// })


// const ecran=document.getElementById("pho")
// for (let vp of cass) {
//      let carte =card(vp);
//     ecran.insertAdjacentHTML("beforeend",carte)

// }
// function card(cars) {
//     let cart=`<div class="cart">
//       <img src="${cars.image}" alt="des" class="img">
//     </div>`
//     return(cart)     
//   } 




  // <h3>${cars.name}</h3>
            // <i>${cars.year}</i>
            // <p>${cars.price}</p>
        //     <div class="f">
        //     <button class="ne">Ajouter</button>   
        //    <button class="nel">View Details</butt/* <div> */











// voi.textContent=cass.name
// voi.textContent=cass.price
// pho.textContent=cass.image
// pho.setAttribute("src",cass.image)
// console.log(cass)