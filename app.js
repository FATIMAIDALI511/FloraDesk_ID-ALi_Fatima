let cardsPlant=document.getElementById("cards-plant")

let referenceCard=document.getElementById("reference-card")
let quantitGlobal=document.getElementById("quantit-global")
let valeurInventaire=document.getElementById("valeur-inventaire")
let stockCritique= document.getElementById("stock-critique")

let selectCatigory=document.getElementById("select-catigory")
let triCards=document.getElementById('Tri-cards')
// console.log(TtriCards)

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
function filterDataParCategorie(plants){
    selectCatigory.addEventListener("change",()=>{
        let plantsFound= plants.filter(plant=>plant.category.includes(selectCatigory.value))
afficherData(plantsFound)

})
   
}
// console.log( selectCatigory.value)

// console.log(cardsPlant)

//fetch Data from file json:

async function getData(){
    try{
        let response= await fetch('plants.json')
        if(!response.ok) throw new Error(`ERROR: ${response.status}`)
        let data= await response.json()
    // console.log(data)
    let plants=data.plants
    // console.log(plants)
         afficherData(plants)
         statistique(plants)
         filterDataParCategorie(plants)
         TriData(plants)

    }catch(error){
        console.log(error.message)
    }
    
}


getData()
//affichage:
function afficherData(plants){
    cardsPlant.innerHTML=""
    plants.forEach(plant => {
        //article:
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
                        <button class=" px-6 py-2 border rounded">Modifier</button>
                        <button class=" px-3 py-2 border rounded">supprimer</button>

                    </div>

                    </div>
                    
                   
                </article>
        `
let article=document.getElementById(plant.id)
if(plant.quantity<=5){
    alertStockCritique(article)
}        
    });
}
//creation d'alert lorsque la quantity est inferieur ou egal 5:
function alertStockCritique(article){

        let span=document.createElement("span")
        span.textContent="stock critique"
        span.className="border px-2 bg-[#EF7775] rounded font-bold absolute self-end animate-bounce"
        article.classList.remove("border-[#E5EBE7]")
        // article.classList.add("border")
        article.classList.add("border-[#EF7775]")
        // article.classList.add("animate-bounce")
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

//staics:
function statistique(plants){
    createStaticValue(referenceCard,"Références total",plants.length)
    createStaticValue(quantitGlobal,"Quantité en stock",quantityGlobal(plants))
    createStaticValue(stockCritique,"Stock critique",stockCritiqueNbr(plants))
    createStaticValue(valeurInventaire,"Valeur de l'inventaire",valeurInventaireNbr(plants))
}
function valeurInventaireNbr(plants){

    let nbrValueInventaire=0;
    plants.forEach(plant=>{
        nbrValueInventaire+=plant.quantity*plant.price
    })
    return nbrValueInventaire
}
function stockCritiqueNbr(plants){
   
    let nembreStockCritique=0;
    plants.forEach(plant=>{
        if(plant.quantity<=5) nembreStockCritique++
    })
    return nembreStockCritique
}
function quantityGlobal(plants){
     return plants.reduce((acc,plant)=>acc+plant.quantity,0)   
}
