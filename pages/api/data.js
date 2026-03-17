export default async function handler(req, res) {
  const { cityInput } = req.body;
  const getCountryData = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${cityInput}&count=10&language=en&format=json`
  );
  const data = await getCountryData.json(); 
  
  if (data.results != undefined && data.results.length > 0)
  {
    const getWeatherData = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&daily=sunrise,sunset&hourly=temperature_2m&current=relative_humidity_2m,temperature_2m,wind_speed_10m,wind_direction_10m`);

    const weatherData = await getWeatherData.json(); 
    res.status(200).json(weatherData);  
  }
  else 
  {
    res.status(404).json({error :"City not found"});   
  }
  
}
