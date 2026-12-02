//affichage:
let defaulImageUrl="https://static.vecteezy.com/system/resources/thumbnails/026/982/457/small_2x/continuous-one-line-drawing-potted-plants-with-five-growing-leaves-are-used-for-ornamental-plants-ornamental-plants-to-beautify-the-living-room-single-line-draw-design-graphic-illustration-png.png"
function afficherData(plants){

    cardsPlant.textContent=""

    plants.forEach(plant => {
        
        cardsPlant.innerHTML+=`
        <article class="card border-2 rounded-lg border-[#E5EBE7] h-[22rem] p-3 flex flex-col justify-between gap-2 bg-[#ffffff]" id="${plant.id}">
                    <div class="h-1/2">
                        <img src="${plant.image}" alt="" class="rounded h-full w-full">

                    </div>
                    <div class="flex flex-col gap-2">
                         <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-lg font-bold">${plant.name}</h3>
                        <p class="text-sm text-[#737D79]">${plant.scientificName}</p>

                        </div>
                        
                        <p class="px-2 rounded bg-[#387050] text-black w-max">${plant.category}</p>
                    </div>

                    <div class=" flex justify-between">
                        <div class="flex gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="size-6 border rounded-full border-[#2F9E6B] "
                                viewBox="0 0 24 24" fill="#2F9E6B">
                                <path fill="none" stroke="#2F9E6B" stroke-linecap="round" stroke-linejoin="round"
                                    stroke-width="2.5" d="M3.5 3v18m17-18v18m-17-10h17m-17 9h17" />
                                <path
                                    d="M7.92 4.13h2.17c.25-.13.53-.14.78-.02.17 0 .33.04.48.13.06.04.12.08.17.13.05.02.11.05.16.08.17.1.29.26.36.43.17.17.27.41.26.66.06.14.09.3.08.46.01.07.01.14 0 .2v2.3H7.03A1.03 1.03 0 0 1 6 7.47V4.82c.07-.15.18-.28.33-.37.05-.03.1-.06.15-.08.05-.05.1-.1.17-.13.15-.09.31-.14.48-.13.1-.05.21-.07.31-.08.16-.01.33.02.48.1m7 2h1.17c.25-.13.53-.14.78-.02.17 0 .33.04.48.13.06.04.12.08.17.13.05.02.11.05.16.08.14.08.25.21.32.34v1.197a.513.513 0 0 1-.513.513H12.63v-.31c-.01-.06-.01-.12 0-.19-.02-.15.01-.31.07-.44-.01-.26.09-.51.28-.69.07-.17.19-.32.35-.42.05-.03.1-.06.15-.08.05-.05.1-.1.17-.13.15-.09.31-.14.48-.13.1-.05.21-.07.31-.08.16-.01.33.02.48.1m2.62 7.75c.17.17.27.41.26.66.06.14.09.3.08.46.01.07.01.14 0 .2v1.61a.69.69 0 0 1-.69.69H6.823a.693.693 0 0 1-.693-.693V15.19c-.01-.06-.01-.12 0-.19-.02-.15.01-.31.07-.44-.01-.26.09-.51.28-.69.06-.14.15-.27.28-.37h10.5c.13.1.23.24.29.38z" />
                            </svg>
                            <p class="font-bold">${plant.quantity} en stock</p>
                        </div>
                        <p class="font-bold">${plant.price} DH</p>
                    </div>


                    <div class="flex justify-between">
                    
                        <button data-id=${plant.id} data-modal-toggle="crud-modal" data-modal-target="crud-modal" class=" px-6 py-2 border rounded modifier">Modifier</button>
                        <button data-id=${plant.id} class=" px-3 py-2 border rounded supprimer">supprimer</button>

                    </div>

                    </div>
                    
                   
                </article>
        `
let article=document.getElementById(plant.id)
if(plant.quantity<=5){
    alertStockCritique(article)
}        
    });
     supprimerPlants();
     remplirFormForModification()
}

//ajouter Plant:""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
function ajouterPlant(id,name, scientificName, category, exposition, watering, quantity, price,image=""){
  if(!image)image=defaulImageUrl
    let plant={id,name, scientificName, category, exposition, watering, quantity, price,image}
    //   plant.image="https://tse4.mm.bing.net/th/id/OIP.hXWwNOQw15ZVWKlMs-xv0wAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    plants.unshift(plant)

    statistique(plants)
    afficherData(plants)
    
     
}

//supprimer 
function supprimerPlants(){
    let supprimerBtns=document.querySelectorAll(".supprimer");
    supprimerBtns.forEach((btn)=>{
        btn.addEventListener("click",()=>{
            let index=plants.findIndex(plant=>plant.id==btn.dataset.id);
            if(confirm("tu est sure vous voudrais supprimer cette plant?")){
            plants.splice(index,1);
            statistique(plants);
            afficherData(plants);
            } 
        })
    })
}

//modification:
function modifierPlants(){
     if(confirm("are you sure you want to modifier this plant's ?")){
            let plant= plants.find(plant=>plant.id==createPlantForm.id.value)
         console.log(createPlantForm.id.value);
        plant.name= createPlantForm.name.value;
        plant.scientificName=createPlantForm.scientificName.value;
        plant.category=createPlantForm.category.value;
       plant.exposition= createPlantForm.exposition.value;
        plant.watering=createPlantForm.watering.value;
        plant.price=Number(createPlantForm.price.value);
        plant.quantity=Number(createPlantForm.quantity.value);
        
        plant.image=createPlantForm.image.value || defaulImageUrl;
        afficherData(plants);
        statistique(plants);
         createPlantForm.id.value="";
        }
}

function remplirFormForModification(){
    // console.log(createPlantForm.id.value)
    let modifierBtns=document.querySelectorAll(".modifier")
   modifierBtns.forEach(btn=>{
    btn.addEventListener("click",(event)=>{
        formContainer.classList.remove("hidden")

        //  console.log("hhhhhh",ajouterPlantBtn)
        formButton.textContent="modifier"
    
        let id=event.currentTarget.dataset.id
        // console.log(id)
        let plant= plants.find(plant=>plant.id==id)
       
        // console.log(plant)
        createPlantForm.id.value=event.currentTarget.dataset.id
        createPlantForm.name.value=plant.name;
        createPlantForm.scientificName.value=plant.scientificName;
        createPlantForm.category.value=plant.category;
        createPlantForm.exposition.value=plant.exposition;
        createPlantForm.watering.value=plant.watering;
        createPlantForm.price.value=plant.price;
        createPlantForm.quantity.value=plant.quantity; 
        createPlantForm.image.value=plant.image

    })
   })
}