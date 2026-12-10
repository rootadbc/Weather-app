import "./styles.css"; 
import { getWeather, processWeather} from "./weather.js";
import {render, showLoading, showError, initUnitToggle } from "./dom.js";


initUnitToggle(); // attach click lsitener to the unit toggle button

// runs this when form is submitted 
document.querySelector("#search").addEventListener("submit", async (e) => {
    e.preventDefault(); // stop the page from loading

    // read the input named - location and remove extra spaces
    const location = e.target.elements.location.value.trim();
    if (!location) return; // do not if input is empty

    // show loading message
    showLoading(true);
    try{
        // get the weather data from the API
        const raw = await getWeather(location);
        render(processWeather(raw)); // process and render the data
    }   
    catch (err){
        console.error(err);
        showError(err.message); // show the error message

    }
    

    finally {
        showLoading(false); // hide the loading message
    }   

});