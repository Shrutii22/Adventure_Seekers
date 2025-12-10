// script.js

// Hotel data (this could come from an API or database)
const hotels = {
    "New York": [
        "The Plaza Hotel",
        "Four Seasons Hotel",
        "Hotel Edison Times Square"
    ],
    "Paris": [
        "Le Meurice",
        "Hotel Ritz Paris",
        "The Peninsula Paris"
    ],
    "Tokyo": [
        "The Tokyo Station Hotel",
        "Mandarin Oriental Tokyo",
        "Park Hyatt Tokyo"
    ],
    "Sydney": [
        "Shangri-La Hotel Sydney",
        "Four Seasons Hotel Sydney",
        "The Langham Sydney"
    ],
    "Dubai": [
        "Burj Al Arab Jumeirah",
        "Atlantis, The Palm",
        "The Ritz-Carlton Dubai"
    ],
    "London": [
        "The Savoy",
        "Claridge's",
        "The Ritz London"
    ],
    "Rome": [
        "Hotel Hassler Roma",
        "Rome Cavalieri, A Waldorf Astoria Hotel",
        "Hotel Eden"
    ],
    "Singapore": [
        "Marina Bay Sands",
        "The Fullerton Hotel Singapore",
        "Raffles Singapore"
    ],
    "Bangkok": [
        "Mandarin Oriental Bangkok",
        "The Siam",
        "Shangri-La Bangkok"
    ],
    "Cape Town": [
        "The Silo Hotel",
        "One&Only Cape Town",
        "Belmond Mount Nelson Hotel"
    ]
};

// Function to suggest hotels based on selected destination
function suggestHotels() {
    // Get the selected destination
    const destination = document.getElementById("destination").value;
    const hotelList = document.getElementById("hotel-list");

    // Clear previous hotel suggestions
    hotelList.innerHTML = "";

    // Check if a destination was selected
    if (destination && hotels[destination]) {
        // Get the list of hotels for the selected destination
        const hotelSuggestions = hotels[destination];

        // Create list items for each hotel
        hotelSuggestions.forEach(hotel => {
            const li = document.createElement("li");
            li.textContent = hotel;
            hotelList.appendChild(li);
        });
    } else {
        // If no destination is selected, show no hotels
        const li = document.createElement("li");
        li.textContent = "Please select a destination to see hotel suggestions.";
        hotelList.appendChild(li);
    }
}
