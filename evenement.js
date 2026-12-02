//evenement:==========================================================================================================
//applique une add event lisenner sur la form d'ajouter:
createPlantForm.addEventListener("submit",(event)=>{
    event.preventDefault();

    // console.log(createPlantForm.elements.ajouter-plant)
    
    if(createPlantForm.id.value ){
       
        
        modifierPlants()
          formContainer.classList.add("hidden")
          createPlantForm.reset()
          formButton.innerHTML=`   <svg class="w-4 h-4 me-1.5 size-16  -ms-0.5" aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                                        stroke-width="2" d="M5 12h14m-7 7V5" />
                                </svg>

                                Add new product`
        return
    }
    
    

    let id=Date.now()
    let name=createPlantForm.name.value;
    let scientificName=createPlantForm.scientificName.value
    let category=createPlantForm.category.value;
    let exposition=createPlantForm.exposition.value;
    let watering=createPlantForm.watering.value;
    let quantity=createPlantForm.quantity.value;
    let price=createPlantForm.price.value;
    ajouterPlant(id,name, scientificName, category, exposition, watering, quantity, price)
    createPlantForm.reset()
    formContainer.classList.add("hidden")

})