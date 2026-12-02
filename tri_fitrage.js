//Tri l'affichage des cards:
function TriData(plants){
     triCards.addEventListener("change",()=>{               
    if(triCards.value=="A-Z") {
        
       plants.sort((plant1, plant2)=>plant1.name.localeCompare(plant2.name) )   
    }
    if(triCards.value=="Z-A"){
         plants.sort((plant1, plant2)=>plant2.name.localeCompare(plant1.name) )
    } 
    if(triCards.value=="prixCroissant"){
        plants.sort((plant1,plant2)=>plant1.price-plant2.price)

    }
    if(triCards.value=="prixDécroissant"){
        plants.sort((plant1,plant2)=>plant2.price-plant1.price)

    }
    if(triCards.value=="quantiteCroissant"){
        plants.sort((plant1,plant2)=>plant1.quantity-plant2.quantity)

    }
    if(triCards.value=="quantiteDecroissant"){
        plants.sort((plant1,plant2)=>plant2.quantity-plant1.quantity)

    }
     afficherData(plants)
  
})

}

//filter data par categorie:

function filterDataParCategorie(){
    selectCatigory.addEventListener("change",()=>{
        let plantsFound= plants.filter(plant=>plant.category.includes(selectCatigory.value))
        afficherData(plantsFound)
        TriData(plantsFound)

})

}