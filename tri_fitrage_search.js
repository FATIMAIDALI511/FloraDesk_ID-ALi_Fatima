//Tri l'affichage des cards:
function TriData(plants){
    let plantsTrier=[...plants]
   
     triCards.addEventListener("change",()=>{  
              
    if(triCards.value=="A-Z") {
        
       plantsTrier.sort((plant1, plant2)=>plant1.name.localeCompare(plant2.name) )
    }
    if(triCards.value=="Z-A"){
         plantsTrier.sort((plant1, plant2)=>plant2.name.localeCompare(plant1.name) )
    } 
    if(triCards.value=="prixCroissant"){
        plantsTrier.sort((plant1,plant2)=>plant1.price-plant2.price)

    }
    if(triCards.value=="prixDécroissant"){
        plantsTrier.sort((plant1,plant2)=>plant2.price-plant1.price)

    }
    if(triCards.value=="quantiteCroissant"){
        plantsTrier.sort((plant1,plant2)=>plant1.quantity-plant2.quantity)

    }
    if(triCards.value=="quantiteDecroissant"){
        plantsTrier.sort((plant1,plant2)=>plant2.quantity-plant1.quantity)

    }
     afficherData(plantsTrier)
  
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

//search plants by name:
function searchPlantsByName(){

    searchPlants.addEventListener("keyup",()=>{
       let plantsFound =plants.filter(plant=>plant.name.toLowerCase().includes(searchPlants.value.toLowerCase()) || plant.scientificName.toLowerCase().includes(searchPlants.value.toLowerCase()))
       
       afficherData(plantsFound);       
})

}