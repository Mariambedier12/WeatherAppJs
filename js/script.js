let today = document.getElementById("today")
let todaynum = document.getElementById("todaynum")
let todaymonth = document.getElementById("todaymonth")
let city = document.getElementById("city")
let todaytemp = document.getElementById("degree")
let todayimg = document.getElementById("todayimg")
let todaytext = document.getElementById("todaytext")
let humidity = document.getElementById("humidity")
let wind = document.getElementById("wind")
let windDirection = document.getElementById("winddirection")


let nextday= document.getElementsByClassName("nextday")
let maxtemp= document.getElementsByClassName("maxtemp")
let mintemp= document.getElementsByClassName("mintemp")
let nextdayimg= document.getElementsByClassName("nextdayimg")
let nextdaytext=document.getElementsByClassName("nextdaytext")


let searchinput = document.getElementById("findloc")



async function getweatherdata(cityname){
let weatherResponse = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=b07157dc68db4eba83d01534251502&q=${cityname}&days=3`)
let weatherdata = await weatherResponse.json()
return weatherdata
}




function displaytoday(data){
    let todaydata = new Date()
    today.innerHTML=todaydata.toLocaleDateString("en-US",{weekday:"long"})
    todaynum.innerHTML=todaydata.getDate()
    todaymonth.innerHTML=todaydata.toLocaleDateString("en-US",{month:"long"})
    city.innerHTML=data.location.name
    todaytemp.innerHTML=data.current.temp_c
    todayimg.setAttribute("src",data.current.condition.icon)
    todaytext.innerHTML=data.current.condition.text
    humidity.innerHTML=data.current.humidity+"%"
    wind.innerHTML=data.current.wind_kph+" km/h"
    windDirection.innerHTML=data.current.wind_dir
}

function displaynextday(data){
let forcast = data.forecast.forecastday
for(let i = 0 ; i<2;i++){
    let nextdate = new Date(forcast[i+1].date)
    nextday[i].innerHTML=nextdate.toLocaleDateString("en-US",{weekday:"long"})
    maxtemp[i].innerHTML=forcast[i+1].day.maxtemp_c
    mintemp[i].innerHTML=forcast[i+1].day.mintemp_c
    nextdayimg[i].setAttribute("src",forcast[i+1].day.condition.icon)
    nextdaytext[i].innerHTML=forcast[i+1].day.condition.text
}
}


async function startapp(city="cairo"){
    let weatherdata = await getweatherdata(city)
    displaytoday(weatherdata)
    displaynextday(weatherdata)
}

startapp()


searchinput.addEventListener("input",function(){
startapp(searchinput.value)
})