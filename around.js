// Famous places data for each country and state
const famousPlaces = {
    usa: {
        title: "Famous Places in USA",
        states: {
            california: {
                title: "California",
                places: [
                    { name: "Golden Gate Bridge, San Francisco", info: "A famous suspension bridge connecting San Francisco Bay and the Pacific Ocean." },
                    { name: "Disneyland, Anaheim", info: "A large amusement park famous for its theme rides and characters." },
                    { name: "Yosemite National Park", info: "A national park known for its granite cliffs, waterfalls, and giant sequoias." }
                ]
            },
            newyork: {
                title: "New York",
                places: [
                    { name: "Statue of Liberty, New York City", info: "A colossal neoclassical sculpture on Liberty Island in New York Harbor." },
                    { name: "Central Park, New York City", info: "A large public park in the center of Manhattan, famous for its natural beauty." },
                    { name: "Niagara Falls", info: "A famous set of waterfalls located on the border between the U.S. and Canada." }
                ]
            },
            texas: {
                title: "Texas",
                places: [
                    { name: "The Alamo, San Antonio", info: "A historic Spanish mission and the site of the Battle of the Alamo during the Texas Revolution." },
                    { name: "Big Bend National Park", info: "A national park in the Chihuahuan Desert, known for its rugged terrain and rich biodiversity." },
                    { name: "Space Center Houston", info: "A museum and learning center that highlights the history of space exploration." }
                ]
            }
        }
    },
    france: {
        title: "Famous Places in France",
        states: {
            paris: {
                title: "Paris",
                places: [
                    { name: "Eiffel Tower", info: "A wrought iron lattice tower on the Champ de Mars in Paris, known as a global cultural icon." },
                    { name: "Louvre Museum", info: "The world's largest art museum and a historic monument in Paris." },
                    { name: "Notre-Dame Cathedral", info: "A famous cathedral on the Île de la Cité, known for its stunning gothic architecture." }
                ]
            }
        }
    },
    india: {
        title: "Famous Places in India",
        states: {
            delhi: {
                title: "Delhi",
                places: [
                    { name: "India Gate", info: "A war memorial dedicated to soldiers who died in World War I." },
                    { name: "Qutub Minar", info: "A UNESCO World Heritage Site, it's the tallest brick minaret in the world." },
                    { name: "Lotus Temple", info: "A Bahá'í House of Worship known for its lotus flower-shaped architecture." }
                ]
            },
            mumbai: {
                title: "Mumbai",
                places: [
                    { name: "Gateway of India", info: "A monumental archway built during the 20th century as a royal entrance for British monarchs." },
                    { name: "Marine Drive", info: "A scenic waterfront promenade, also known as the Queen's Necklace." },
                    { name: "Chhatrapati Shivaji Terminus", info: "A historic railway station in Mumbai, known for its Victorian Gothic architecture." }
                ]
            }
        }
    }
};

// Function to update the states dropdown based on selected country
function updateStates() {
    const countrySelect = document.getElementById('country-select');
    const stateSelect = document.getElementById('state-select');
    const selectedCountry = countrySelect.value;

    // Clear the state dropdown
    stateSelect.innerHTML = '<option value="">--Choose a state--</option>';

    if (selectedCountry) {
        const states = famousPlaces[selectedCountry].states;

        // Populate the state dropdown with the available states
        for (const state in states) {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = states[state].title;
            stateSelect.appendChild(option);
        }
    }

    // Clear the famous places when changing country
    document.getElementById('famous-places').style.display = 'none';
}

// Function to display famous places based on selected state
function displayFamousPlaces() {
    const countrySelect = document.getElementById('country-select');
    const stateSelect = document.getElementById('state-select');
    const placesDiv = document.getElementById('famous-places');

    const selectedCountry = countrySelect.value;
    const selectedState = stateSelect.value;

    if (selectedCountry && selectedState) {
        const guide = famousPlaces[selectedCountry].states[selectedState];
        let placesHtml = `<h2>${guide.title} Famous Places</h2><ul>`;

        guide.places.forEach(place => {
            placesHtml += `<li onclick="showPlaceInfo('${place.name}', '${place.info}')">${place.name}</li>`;
        });

        placesHtml += '</ul>';
        placesDiv.innerHTML = placesHtml;
        placesDiv.style.display = 'block';
    } else {
        placesDiv.style.display = 'none';
    }
}

// Function to show detailed information about the place
function showPlaceInfo(name, info) {
    const placeInfoDiv = document.createElement('div');
    placeInfoDiv.classList.add('place-info');
    placeInfoDiv.innerHTML = `
        <h3>${name}</h3>
        <p>${info}</p>
        <button onclick="closePlaceInfo()">Close</button>
    `;
    
    // Append place info to the body or a specific section
    document.body.appendChild(placeInfoDiv);
}

// Function to close the place information
function closePlaceInfo() {
    const placeInfoDiv = document.querySelector('.place-info');
    if (placeInfoDiv) {
        placeInfoDiv.remove();
    }
}
