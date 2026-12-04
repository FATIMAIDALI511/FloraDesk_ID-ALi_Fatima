let plants=JSON.parse(localStorage.getItem("plants")) || [];


//selection:

let cardsPlant=document.getElementById("cards-plant")
let formButton=document.getElementById("form-button")

let navBar=document.getElementById("nav-bar")
let loader= document.getElementById("loader")
let main=document.getElementById("main")


let referenceCard=document.getElementById("reference-card")
let quantitGlobal=document.getElementById("quantit-global")
let valeurInventaire=document.getElementById("valeur-inventaire")
let stockCritique= document.getElementById("stock-critique")

let selectCatigory=document.getElementById("select-catigory")
let triCards=document.getElementById('Tri-cards')

let searchPlants=document.getElementById('search-plants')


let createPlantForm= document.forms['create-plant-form']

let ajouterPlantBtn=document.getElementById("ajouter-plant")
let formContainer=document.getElementById("form-container")
let closeForm=document.getElementById("close-form")
let cancelBtn=document.getElementById("cancel")
cancelBtn.addEventListener("click",()=>{
    formContainer.classList.add("hidden")
})
// closeForm.addEventListener("click",()=>{
//     formContainer.classList.add("hidden")
// })

ajouterPlantBtn.addEventListener("click",()=>{

   formContainer.classList.remove("hidden")
})

//fetch data:
async function getData(){
    try{
        
        let response= await fetch('plants.json')
        if(!response.ok) throw new Error(`ERROR: ${response.status}`)
        let data= await response.json()
    
        plants=data.plants
       
        localStorage.setItem("plants",JSON.stringify(plants))

        renderPage()
        dateCharegement()

    }catch(error){
    dateCharegement()
    videState(error.message)

    // emptyState(error.message)

        // console.log(error.message);
        
    }
    
}
if(plants.length==0) getData();

if(plants.length){
    dateCharegement()
}


function renderPage(){
     afficherData(plants)
        statistique(plants)
         filterDataParCategorie()
         searchPlantsByName()
         TriData(plants)

}
renderPage()




function dateCharegement(){
     navBar.classList.remove("hidden")
    main.classList.remove("hidden")
    loader.classList.add("hidden")
}

//staics:
function statistique(plants){
   referenceCard.children[1].remove()
    createStaticValue(referenceCard,"Références total",plants.length)
    quantitGlobal.children[1].remove()
    createStaticValue(quantitGlobal,"Quantité en stock",quantityGlobal(plants))
    stockCritique.children[1].remove()
    createStaticValue(stockCritique,"Stock critique",stockCritiqueNbr(plants))
    valeurInventaire.children[1].remove()
    createStaticValue(valeurInventaire,"Valeur de l'inventaire",valeurInventaireNbr(plants))
}
function valeurInventaireNbr(plants){
    return plants.reduce((acc,plant)=>acc+plant.price*plant.quantity,0)
}
function stockCritiqueNbr(plants){
    let stockCritiqueTable= plants.filter(plant=>plant.quantity<=5);
    return stockCritiqueTable.length
}
function quantityGlobal(plants){
     return plants.reduce((acc,plant)=>acc+plant.quantity,0)   
}



//evenement:==========================================================================================================
//applique une add event lisenner sur la form d'ajouter:
createPlantForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    createPlantForm.querySelectorAll("span").forEach(span => span.remove());


    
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
    
    let quantity=Number(createPlantForm.quantity.value);
    let price=Number(createPlantForm.price.value);
    let image=createPlantForm.image.value;
    let plant={id,name, scientificName, category, exposition, watering, quantity, price,image}

   if(validation(plant)) {
    ajouterPlant(plant)
    createPlantForm.reset()
    formContainer.classList.add("hidden")

   }

})


//utils 
// function createElementHTML(tag,classes="",text=""){
//     let baliseHTML=document.createElement(tag)
//     baliseHTML.textContent=text;
//     baliseHTML.classList=classes;
//     return baliseHTML;

// }
