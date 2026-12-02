// let plants= JSON.parse(localStorage.getItem("plants"))  || getData()
let plants=[]
//selection:


let cardsPlant=document.getElementById("cards-plant")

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
ajouterPlantBtn.addEventListener("click",()=>{
    formContainer.classList.remove("hidden")

})

console.log(ajouterPlantBtn)

//fetch data:
async function getData(){
    try{
        
        let response= await fetch('plants.json')
        if(!response.ok) throw new Error(`ERROR: ${response.status}`)
        let data= await response.json()
    
        plants=data.plants
        // console.log(plants)
        
        afficherData(plants)
        statistique(plants)
         filterDataParCategorie(plants)
         searchPlantsByName(plants)
         TriData(plants)
        
    }catch(error){
        console.log(error.message)
    }
    
}
// afficherData()

getData()
//CRUD:================================================================================================================================

//affichage:""""""""""""""""""""""""""""""""""""""""""""""""""
function afficherData(plants){
    // console.log("hi")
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
     
        modifierPlants();
}

//ajouter Plant:""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
function ajouterPlant(id,name, scientificName, category, exposition, watering, quantity, price){
    let plant={id,name, scientificName, category, exposition, watering, quantity, price}
    plants.push(plant)
    // console.log(plant)
    // localStorage.setItem("plants",JSON.stringify(plants))
    statistique(plants)
    afficherData(plants)
    // localStorage.setItem("plants",plants)
     
}
//supprimer plants:

//logique:=============================================================================================================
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
    console.log(createPlantForm.id.value);
    
    if(createPlantForm.id.value ){
        if(confirm("are you sure?")){
            let plant= plants.find(plant=>plant.id==createPlantForm.id.value)
         console.log(createPlantForm.id.value);
            plant.name= createPlantForm.name.value;
        plant.scientificName=createPlantForm.scientificName.value;
        plant.category=createPlantForm.category.value;
       plant.exposition= createPlantForm.exposition.value;
        plant.watering=createPlantForm.watering.value;
        plant.price=Number(createPlantForm.price.value);
        plant.quantity=Number(createPlantForm.quantity.value);
        afficherData(plants)
        statistique(plants)
        }
         
         
       
        // console.log(plant)
        // createPlantForm.id.value=event.currentTarget.dataset.id
       
          formContainer.classList.add("hidden")
          createPlantForm.reset()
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
    // if(plants.find(plant=>plant.id==id))
    ajouterPlant(id,name, scientificName, category, exposition, watering, quantity, price)
    createPlantForm.reset()
    formContainer.classList.add("hidden")

})

//Tri l'affichage des cards:
function TriData(plants){
     triCards.addEventListener("change",()=>{
        // if(triCards.value=="normal") plants=JSON.parse(localStorage.getItem("plants"))
               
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
   

//search plants by name:
function searchPlantsByName(plants){
    console.log(searchPlants.value)
    searchPlants.addEventListener("keyup",()=>{
       let plantsFound =plants.filter(plant=>plant.name.toLowerCase().includes(searchPlants.value.toLowerCase()) || plant.scientificName.toLowerCase().includes(searchPlants.value.toLowerCase()))
       if(plantsFound.length!=0){
        afficherData(plantsFound)
       }
       else{
        emptyState()
       }
       
})

}
 

//filter data par categorie:
function filterDataParCategorie(plants){
    // console.log("hi")
    selectCatigory.addEventListener("change",()=>{
        let plantsFound= plants.filter(plant=>plant.category.includes(selectCatigory.value))
        console.log(plantsFound)
afficherData(plantsFound)
TriData(plantsFound)

})

}

    



//utils:======================================================================================

//Create Elements:""""""""""""""""""""""""""""""""""""""""""
//creation d'alert lorsque la quantity est inferieur ou egal 5:
function alertStockCritique(article){
        let span=document.createElement("span")
        span.textContent="stock critique"
        span.className="border px-2 bg-[#EF7775] rounded font-bold absolute self-end animate-bounce"
        article.classList.replace("border-[#E5EBE7]","border-[#EF7775]")
        article.append(span)  
}
//create statistique valeur :
function createStaticValue(articlId,text="",nbr){
    let div=document.createElement("div")
   
    div.classList="flex  flex-col grow"
    let p1=document.createElement("p")
     
     
    p1.textContent=nbr
    p1.classList="text-3xl font-bold"
    let p2=document.createElement("p")
    p2.classList="text-sm  self-center text-[#183830] font-bold"
    p2.textContent=text
    div.append(p1,p2)
    articlId.append(div)
    if(articlId==valeurInventaire) p1.append(" DH")
}

//EmptyState function
function emptyState(){
    cardsPlant.innerHTML=`<article class="flex w-full justify-center h-80 items-center col-span-3">
                    <div class=" flex">
                        <svg xmlns="http://www.w3.org/2000/svg" class="size-16 " viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M9 5H7.5C6.12 5 5 6.12 5 7.5v11C5 19.88 6.12 21 7.5 21h4.45M19 11.32V7.5C19 6.12 17.88 5 16.5 5H15" />
                            <path
                                d="M10.25 3h3.5c.69 0 1.25.56 1.25 1.25v2c0 .69-.56 1.25-1.25 1.25h-3.5C9.56 7.5 9 6.94 9 6.25v-2C9 3.56 9.56 3 10.25 3" />
                            <circle cx="17.25" cy="17.25" r="2.5" />
                            <path d="m19.1 19.1 2.15 2.15" />
                        </svg>
                        <p>no resulat find</p>
                    </div>
                </article>`
}

//
function supprimerPlants(){
    let supprimerBtns=document.querySelectorAll(".supprimer")
    supprimerBtns.forEach((btn)=>{
        btn.addEventListener("click",()=>{
            let index=plants.findIndex(plant=>plant.id==btn.dataset.id)
            if(confirm("tu est sure vous voudrais supprimer cette plant?")){
    
            plants.splice(index,1)
            statistique(plants)
            afficherData(plants)
            }
            
            
        })
    })
}
function modifierPlants(){
    // console.log(createPlantForm.id.value)
    let modifierBtns=document.querySelectorAll(".modifier")
   modifierBtns.forEach(btn=>{
    btn.addEventListener("click",(event)=>{
        formContainer.classList.remove("hidden")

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
        createPlantForm.price.value=Number(plant.price);
        createPlantForm.quantity.value=Number(plant.quantity); 
    })
   })
}















//utils 
// function createElementHTML(tag,classes="",text=""){
//     let baliseHTML=document.createElement(tag)
//     baliseHTML.textContent=text;
//     baliseHTML.classList=classes;
//     return baliseHTML;

// }
