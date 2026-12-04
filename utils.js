//create div inside static articl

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
function emptyState(message){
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
                        <p>${message}</p>
                    </div>
                </article>`
}

//create alert sur les cards lorsque quantity <=5
function alertStockCritique(article){
        let span=document.createElement("span")
        span.textContent="stock critique"
        span.className="border px-2 bg-[#EF7775] rounded font-bold absolute self-end animate-bounce"
        article.classList.replace("border-[#E5EBE7]","border-[#EF7775]")
        article.append(span)  
}

//

function videState(message){
    cardsPlant.innerHTML=`<div role="alert" class="col-span-3 flex flex-col">
  <div class="bg-red-500 text-white font-bold rounded-t px-4 py-2 flex flex-col">
    <p class=" self-center">Danger<p>
  </div>
  <div class="border border-t-0 border-red-400 rounded-b bg-red-100 px-4 py-3 text-red-700 flex flex-col">
    <p class="self-center">${message}</p>
  </div>
</div>`
}