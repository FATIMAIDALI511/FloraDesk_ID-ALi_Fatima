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