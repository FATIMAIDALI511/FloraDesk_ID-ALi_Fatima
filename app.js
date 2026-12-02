let plants=[]
//selection:

let cardsPlant=document.getElementById("cards-plant")
let formButton=document.getElementById("form-button")
console.log(formButton)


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

//fetch data:
async function getData(){
    try{
        
        let response= await fetch('plants.json')
        if(!response.ok) throw new Error(`ERROR: ${response.status}`)
        let data= await response.json()
    
        plants=data.plants
        
        afficherData(plants)
        statistique(plants)
         filterDataParCategorie()
         searchPlantsByName()
         TriData(plants)
        
    }catch(error){
        console.log(error.message)
    }
    
}

getData()


//logique:=============================================================================================================




//search plants by name:
function searchPlantsByName(){

    searchPlants.addEventListener("keyup",()=>{
       let plantsFound =plants.filter(plant=>plant.name.toLowerCase().includes(searchPlants.value.toLowerCase()) || plant.scientificName.toLowerCase().includes(searchPlants.value.toLowerCase()))
       
       if(!plantsFound.length){
        emptyState()
        return
       }
       afficherData(plantsFound);       
})

}

//utils:======================================================================================

//Create Elements:""""""""""""""""""""""""""""""""""""""""""
//creation d'alert lorsque la quantity est inferieur ou egal 5:

//create statistique valeur :





//

















//utils 
// function createElementHTML(tag,classes="",text=""){
//     let baliseHTML=document.createElement(tag)
//     baliseHTML.textContent=text;
//     baliseHTML.classList=classes;
//     return baliseHTML;

// }
