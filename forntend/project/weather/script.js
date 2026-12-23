document.addEventListener("DOMContentLoaded", async () => {

  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const tempreatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessageDisplay = document.getElementById("error-message");

  const API_KEY= "7c7c3acfbff2e9e5f3761d8a66ae2ca0";
  getWeatherBtn.addEventListener('click',async () =>{
    const city =cityInput.value.trim();
    if(!city)return;
  })
    //  The two thing you need to remember
    // Server may throw you error or it will take time to get reply will sending request
  try{
    const weatherData= await fetchWeatherData(city)
    displayWeatherData(weatherData)
  } catch(error){
    showError()
  }
 
});



 async function fetchWeatherData(city){

  }

  function displayWeatherData(weather){

  }

  function showError(){
    weatherInfo.classList.add('hidden')
    errorMessageDisplay.classList.remove('hidden')

  }