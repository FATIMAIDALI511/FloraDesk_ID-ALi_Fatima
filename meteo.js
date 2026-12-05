let citySearch=document.getElementById("city-search")

let cityinfo=JSON.parse(localStorage.getItem("weatheLastCity"));

let meteoCard=document.getElementById("meteo-card")
let baseURLFirst="https://geocoding-api.open-meteo.com/v1/search?";
let baseURLsecond="https://api.open-meteo.com/v1/forecast?"
citySearch.addEventListener("keyup",()=>{
         fetchApiCityInfo(citySearch.value)
})


if(cityinfo){
  fetchApiMetio(cityinfo.name,cityinfo.latitude, cityinfo.longitude) 

}

async function fetchApiCityInfo(search) {
    try{
         let Response =await fetch(`${baseURLFirst}name=${search}&countryCode=MA`)
    let data = await Response.json()
//  console.log("data",data.results)
if(!Response.ok) throw new Error(`Error message:${Response.status}`)
    

    if(search.length>2 && data.results){
         cityinfo=data.results.find(cityinfo=>cityinfo.name.toLowerCase().includes(search.toLowerCase()))
    
    let cityname=cityinfo.name;
    // console.log(cityname)
    let  cityLatitude=cityinfo.latitude;
    let cityLongitude=cityinfo.longitude;
    
    
    fetchApiMetio(cityname,cityLatitude, cityLongitude)  
    }
    if(!data.results){
        NoCityFound();
        cityinfo=null;
    }



    // console.log(cityinfo)
    localStorage.setItem("weatheLastCity",JSON.stringify(cityinfo))
  
    }catch(error){

          ApiMessageError(error);   
    }
  
    
}

async function fetchApiMetio(cityname,cityLatitude, cityLongitude){
    try{
         let response =await fetch(`${baseURLsecond}latitude=${cityLatitude}&longitude=${cityLongitude}&hourly=temperature_2m&current=temperature_2m,rain,wind_speed_10m,precipitation,weather_code`)
    let data =await response.json()
    if(!response.ok) throw new Error(`Error message:${response.status}`)

    let whatherInfor=data.current
    let windSpeed=whatherInfor.wind_speed_10m;
    let temperature=whatherInfor.temperature_2m;
    let rain= whatherInfor.rain;
    let precipitation=whatherInfor.precipitation
    let weatherCode =whatherInfor.weather_code
    let wheather={windSpeed, temperature, rain,precipitation,weatherCode, cityname}
    whatherCards(wheather)

    }catch(error){
       ApiMessageError(error)
    }
   

}


function whatherCards(wheather){
    // console.log(wheather.weatherCode)
    meteoCard.innerHTML=`
        <h3 class=" text-3xl font-bold text-white flex justify-center mb-2">${wheather.cityname}</h3>
        <div class="grid grid-cols-3 gap-2 px-4">
            <div class="text-white flex flex-col items-center">
               ${wheatherIcon(wheather.rain)}
                <p>${wheather.precipitation}mm</p>

            </div>
            <div>
                <p class="text-white text-4xl font-bold">${wheather.temperature} °C</p>

            </div>
            <div class="border-l border-l-2 pl-6 self-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" class="size-16" viewBox="1 2 24 24" fill="none"
                    stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
                    <path
                        d="M3.25 10H13.5a2.75 2.75 0 1 0-2.38-4.12M3.25 14h14.5a2.75 2.75 0 1 1-2.38 4.12M3.25 18h6.5" />
                </svg>
                <p>${wheather.windSpeed} km/h</p>

            </div>




        </div>
        <div class="m-4 border border-white rounded-lg bg-[#E0F0E0] self-center">
            <p class="p-2 text-lg">${conseil(wheather)}</p>
        </div>

    `


}



function conseil(weather) {
    const { precipitation, temperature_2m } = weather;

    if (precipitation > 0) {
        return "Risque de pluie : réduire l'arrosage extérieur.";
    }

    if (temperature_2m >= 30) {
        return "Forte chaleur : surveiller l'hydratation des plantes et arroser tôt le matin ou le soir.";
    }

    if (temperature_2m <= 5) {
        return "Température basse : protéger les plantes sensibles au froid.";
    }

    return "Conditions météo favorables : maintenir un entretien régulier des plantes.";
}



function wheatherIcon(rain){
    if(rain>=0){
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-20 ">
  <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
</svg>

`
    }
    return ` <svg xmlns="http://www.w3.org/2000/svg" class="size-20 " viewBox="2 1 24 24" fill="currentColor">
                    <path stroke="currentColor" stroke-linejoin="round" stroke-width="1.75"
                        d="M7.75 13.58a3.4 3.4 0 0 1 .02-6.8 4.67 4.67 0 0 1 9.32.11 3.4 3.4 0 0 1-.84 6.69Z" />
                    <path fill="none" stroke="#d4f1f9" stroke-linecap="round" stroke-linejoin="round"
                        stroke-width="2.25"
                        d="m8.75 17-.38 1m4.38-1-.38 1m4.38-1-.38 1m-5.62 2.25-.38 1m4.38-1-.38 1" />
                </svg>`


}
function NoCityFound(){
 meteoCard.innerHTML=`<article class="flex h-full justify-center">
                    <div class=" flex self-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="size-16 " viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M9 5H7.5C6.12 5 5 6.12 5 7.5v11C5 19.88 6.12 21 7.5 21h4.45M19 11.32V7.5C19 6.12 17.88 5 16.5 5H15" />
                            <path
                                d="M10.25 3h3.5c.69 0 1.25.56 1.25 1.25v2c0 .69-.56 1.25-1.25 1.25h-3.5C9.56 7.5 9 6.94 9 6.25v-2C9 3.56 9.56 3 10.25 3" />
                            <circle cx="17.25" cy="17.25" r="2.5" />
                            <path d="m19.1 19.1 2.15 2.15" />
                        </svg>
                        <p>No City Found</p>
                    </div>
                </article>`
}


function ApiMessageError(error){
    meteoCard.innerHTML=`<div role="alert" class="col-span-3 flex flex-col">
  <div class="bg-red-500 text-white font-bold rounded-t px-4 py-2 flex flex-col">
    <p class=" self-center">Danger<p>
  </div>
  <div class="border border-t-0 border-red-400 rounded-b bg-red-100 px-4 py-3 text-red-700 flex flex-col">
    <p class="self-center">${error.message}</p>
  </div>
</div>`
       
}