const apiKey ='bcda10ba323e88e96cb486015a104d1d';

const getWeather = async(city) =>{
    return await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then((res) => res.json())
    .then((json) =>{
        return json;
    })
}

export default getWeather