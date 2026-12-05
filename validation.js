function validation(plant){
           
    try{
       isNotEmpty({name:"name",value:plant.name});
  prixValidation(plant.price);
   quantityValidation(plant.quantity);
   return true;

    }catch(error){
        // let spans=createPlantForm.elements[span]
       
    
 let input= createPlantForm.elements[error.inputName];
if(input.nextElementSibling){
    input.nextElementSibling.remove()
}
        let span =document.createElement("span")
        span.textContent=`${error.message}`;
        span.classList="font-bold text-[#ff0000] text-sm"
        input.after(span)


        return false
    }
    
}

function isNotEmpty(obj){
    if(obj.value==""){
        let error = new Error(`${obj.name} should not be empty!`)
         error.inputName = obj.name;
        throw error;
    } 
}

function prixValidation(price){
    let regex = /^\+?[0-9]+(\.[0-9]+)?$/;
    // let regex=/^[+]?[1-9]*.[0-9]+$/
    // console.log(typeof price)
    if(!regex.test(price)) {
        
        let error = new Error("the prix should be a positif value!!");
        error.inputName="price";
        throw error
    }
}

function quantityValidation(quantity){
    let regex=/^[0-9]+$/
    if(!regex.test(quantity)){
        let error =new Error("the quantity should be an integer number!");
        error.inputName="quantity";
        throw  error;

    } 
        
        
}

