// Hotel data (this could come from an API or database)
const hotels = {
    "New York": [
        { name: "The Plaza Hotel", info: "Located in the heart of Manhattan, The Plaza Hotel offers luxury accommodations, top-notch dining, and stunning views of Central Park." },
        { name: "Four Seasons Hotel", info: "A luxurious hotel with a spa, fine dining, and close access to all of New York’s iconic attractions." },
        { name: "Hotel Edison Times Square", info: "A historic hotel located in Times Square, offering classic style with modern amenities." }
    ],
    "Paris": [
        { name: "Le Meurice", info: "An elegant hotel with luxurious rooms and world-class service, located near the Louvre and Tuileries Gardens." },
        { name: "Hotel Ritz Paris", info: "One of Paris' most iconic hotels, offering exquisite rooms, a world-class spa, and fine dining." },
        { name: "The Peninsula Paris", info: "A five-star hotel with a rooftop restaurant and beautiful views of the Eiffel Tower." }
    ],
    "Tokyo": [
        { name: "The Tokyo Station Hotel", info: "A luxurious hotel located within the Tokyo Station complex, with easy access to major tourist attractions." },
        { name: "Mandarin Oriental Tokyo", info: "A five-star hotel offering high-end luxury and amazing views of the city skyline." },
        { name: "Park Hyatt Tokyo", info: "A contemporary hotel in Shinjuku with stunning city views, a high-end spa, and renowned dining." }
    ],
    "Sydney": [
        { name: "Shangri-La Hotel Sydney", info: "A luxury hotel offering panoramic views of Sydney Harbour and the Opera House." },
        { name: "Four Seasons Hotel Sydney", info: "A luxurious hotel in the Rocks area with stunning views of Sydney Harbour." },
        { name: "The Langham Sydney", info: "An elegant hotel offering classic style with modern amenities and an exceptional spa." }
    ],
    "Dubai": [
        { name: "Burj Al Arab Jumeirah", info: "A luxurious hotel shaped like a sail, known for its extraordinary service, lavish suites, and stunning views." },
        { name: "Atlantis The Palm", info: "An iconic resort offering unique underwater suites and incredible waterpark attractions." },
        { name: "Jumeirah Beach Hotel", info: "A beachfront resort offering beautiful views, fine dining, and a variety of recreational activities." }
    ],
    "Bangkok": [
        { name: "The  Station Hotel", info: "A luxurious hotel located within the Tokyo Station complex, with easy access to major tourist attractions." },
        { name: "Mandarin Oriental ", info: "A five-star hotel offering high-end luxury and amazing views of the city skyline." },
        { name: "Park Hyatt ", info: "A contemporary hotel in Shinjuku with stunning city views, a high-end spa, and renowned dining." }
    ],
    "Rome": [
        { name: "The  Station Hotel", info: "A luxurious hotel located within the Tokyo Station complex, with easy access to major tourist attractions." },
        { name: "Mandarin Oriental ", info: "A five-star hotel offering high-end luxury and amazing views of the city skyline." },
        { name: "Park Hyatt ", info: "A contemporary hotel in Shinjuku with stunning city views, a high-end spa, and renowned dining." }
    ],
    "Cape Town": [
        { name: "The Station Hotel", info: "A luxurious hotel located within the Tokyo Station complex, with easy access to major tourist attractions." },
        { name: "Mandarin Oriental ", info: "A five-star hotel offering high-end luxury and amazing views of the city skyline." },
        { name: "Park Hyatt ", info: "A contemporary hotel in Shinjuku with stunning city views, a high-end spa, and renowned dining." }
    ]
    // Add more destinations and hotels here...
};

// Function to suggest hotels based on selected destination
function suggestHotels() {
    const destination = document.getElementById("destination").value;
    const hotelList = document.getElementById("hotel-list");

    hotelList.innerHTML = "";

    if (destination && hotels[destination]) {
        const hotelSuggestions = hotels[destination];

        hotelSuggestions.forEach(hotel => {
            const li = document.createElement("li");
            li.textContent = hotel.name;
            li.onclick = () => showHotelInfo(hotel);
            hotelList.appendChild(li);
        });
    } else {
        const li = document.createElement("li");
        li.textContent = "Please select a destination to see hotel suggestions.";
        hotelList.appendChild(li);
    }
}

// Function to display hotel information when clicked
function showHotelInfo(hotel) {
    const infoDiv = document.getElementById("info-content");
    infoDiv.innerHTML = `<p>${hotel.info}</p>`;
}

// Hotel search functionality
function searchHotel() {
    const searchQuery = document.getElementById("hotel-search").value.toLowerCase();
    const resultDiv = document.getElementById("search-result");
    resultDiv.innerHTML = "";
    let found = false;

    // Search through all hotels and show matching results
    for (const destination in hotels) {
        hotels[destination].forEach(hotel => {
            if (hotel.name.toLowerCase().includes(searchQuery)) {
                const p = document.createElement("p");
                p.textContent = hotel.name;
                p.onclick = () => showHotelInfo(hotel);
                resultDiv.appendChild(p);
                found = true;
            }
        });
    }

    if (!found) {
        resultDiv.textContent = "No hotels found matching that name.";
    }
}
