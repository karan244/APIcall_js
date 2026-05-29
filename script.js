// ==========================================
// 1. CONNECTING JAVASCRIPT TO YOUR HTML
// ==========================================
// We are grabbing the HTML elements by their IDs so we can control them later.
const button = document.getElementById('getWeather');
const input = document.getElementById('cityName');
const cityDisplay = document.getElementById('cityDisplay');
const cityTemp = document.getElementById('cityTemp');
const cityTime = document.getElementById('cityTime');

// ==========================================
// 2. STORING YOUR VIP CARD
// ==========================================
// Replace 'YOUR_API_KEY_HERE' with your actual free key from weatherapi.com
// We store it in a constant variable so it is easy to find and update.
const API_KEY = 'YOUR_API_KEY_HERE'; 

// ==========================================
// 3. THE FUNCTION THAT TALKS TO THE SERVER
// ==========================================
// 'async' tells JavaScript this might take a moment, so don't freeze the app.
async function getData(cityName) {
    // 'fetch' is our messenger. It takes the URL (which includes the address, our API key, and the city name).
    // The backticks (`) and ${cityName} allow us to inject the city directly into the URL text.
    // 'await' tells JavaScript to pause here until the messenger comes back with the data.
    const promise = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=no`);
    
    // The server sends back raw text. '.json()' translates it into a usable JavaScript object.
    return await promise.json();
}

// ==========================================
// 4. LISTENING FOR THE BUTTON CLICK
// ==========================================
// We attach a listener to the button. When clicked, it runs this 'async' arrow function.
button.addEventListener('click', async () => {
    
    // ==========================================
// 5. CHECKING THE USER'S INPUT
// ==========================================
    // Reach into the text box and grab what the user typed.
    const cityName = input.value;
    
    // If the input is empty, show an alert and 'return' (stop the function immediately).
    if(!cityName) {
        alert("Please enter a city name!");
        return;
    }

    // ==========================================
// 6. FETCHING DATA & UPDATING THE SCREEN
// ==========================================
    // 'try' means JavaScript will attempt to run this code block.
    try {
        // We pass the typed city name to our getData function and wait for the result.
        const result = await getData(cityName);
        
        // This prints the data in your browser console so you can inspect it behind the scenes!
        console.log(result); 
        
        // We use Template Literals (backticks ` and ${} portals) to inject the fresh data 
        // directly into the text of our HTML elements.
        cityDisplay.innerText = `${result.location.name}, ${result.location.country}`;
        cityTemp.innerText = `Temperature: ${result.current.temp_c}°C`;
        cityTime.innerText = `Local Time: ${result.location.localtime}`;
        
    // ==========================================
// 7. THE SAFETY NET
// ==========================================
    } catch (error) {
        // If the city doesn't exist or the internet drops, this 'catch' block stops the app from crashing.
        // It logs the error for you (the developer) and updates the screen with a polite message for the user.
        console.error("Error fetching data:", error);
        cityDisplay.innerText = "City not found!";
        cityTemp.innerText = "";
        cityTime.innerText = "";
    }
});