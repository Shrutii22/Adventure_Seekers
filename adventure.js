// Adventure places data for each country and state
// Adventure places data for each country and state
const adventurePlaces = {
    usa: {
        title: "Adventure Places in USA",
        states: {
            california: {
                title: "California",
                places: [
                    "Skydiving in San Diego",
                    "Surfing in Malibu",
                    "Yosemite Hiking Trails",
                    "Scuba Diving at Channel Islands",
                    "Rock Climbing in Joshua Tree",
                    "Mountain Biking in Tahoe",
                    "Hot Air Ballooning in Napa Valley"
                ]
            },
            colorado: {
                title: "Colorado",
                places: [
                    "Skiing in Aspen",
                    "Rafting in Arkansas River",
                    "Climbing Pikes Peak",
                    "Mountain Biking in Crested Butte",
                    "Hiking in Rocky Mountain National Park",
                    "Zip Lining in Durango",
                    "Hot Springs in Glenwood Springs"
                ]
            }
        }
    },
    france: {
        title: "Adventure Places in France",
        states: {
            alps: {
                title: "French Alps",
                places: [
                    "Skiing in Chamonix",
                    "Paragliding in Annecy",
                    "Mountaineering Mont Blanc",
                    "Cycling Tour de France Route",
                    "Hiking in Ecrins National Park",
                    "Canyoning in Vercors",
                    "Via Ferrata in La Clusaz"
                ]
            },
            normandy: {
                title: "Normandy",
                places: [
                    "Kitesurfing at Omaha Beach",
                    "Horse Riding in Pays d'Auge",
                    "Sailing in Cherbourg",
                    "Climbing the Cliffs of Étretat",
                    "Bungee Jumping at Souleuvre Viaduct",
                    "Surfing in Le Havre",
                    "Kayaking in the Orne Valley"
                ]
            }
        }
    },
    japan: {
        title: "Adventure Places in Japan",
        states: {
            hokkaido: {
                title: "Hokkaido",
                places: [
                    "Snowboarding in Niseko",
                    "Hiking in Daisetsuzan National Park",
                    "Whale Watching in Shiretoko",
                    "Ice Climbing in Sounkyo Gorge",
                    "Canoeing in Lake Shikotsu",
                    "Cycling in Furano",
                    "Hot Air Ballooning in Tokachi"
                ]
            },
            kyushu: {
                title: "Kyushu",
                places: [
                    "Hiking Mount Aso",
                    "Caving in Akiyoshi Cave",
                    "Diving in Yakushima",
                    "Surfing in Miyazaki",
                    "Kayaking in Takachiho Gorge",
                    "Rafting in Kuma River",
                    "Trekking in Kirishima Mountains"
                ]
            }
        }
    },
    australia: {
        title: "Adventure Places in Australia",
        states: {
            queensland: {
                title: "Queensland",
                places: [
                    "Great Barrier Reef Diving",
                    "White Water Rafting in Tully River",
                    "Skydiving over Cairns",
                    "Hot Air Ballooning in Gold Coast",
                    "Daintree Rainforest Hiking",
                    "Whale Watching in Hervey Bay",
                    "Sailing in Whitsundays"
                ]
            },
            victoria: {
                title: "Victoria",
                places: [
                    "Surfing at Bells Beach",
                    "Hiking in Grampians",
                    "Rock Climbing in Mount Arapiles",
                    "Hot Air Ballooning in Yarra Valley",
                    "White Water Rafting in Mitta Mitta",
                    "Mountain Biking in Mount Buller",
                    "Skydiving in Great Ocean Road"
                ]
            }
        }
    },
    india: {
        title: "Adventure Places in India",
        states: {
            uttarakhand: {
                title: "Uttarakhand",
                places: [
                    "Trekking in Valley of Flowers",
                    "River Rafting in Rishikesh",
                    "Bungee Jumping in Rishikesh",
                    "Camping in Chopta",
                    "Skiing in Auli",
                    "Paragliding in Nainital",
                    "Mountain Biking in Kumaon Hills"
                ]
            },
            goa: {
                title: "Goa",
                places: [
                    "Scuba Diving at Grande Island",
                    "Parasailing in Baga Beach",
                    "Jet Skiing in Calangute Beach",
                    "Kayaking in Palolem",
                    "Snorkeling in Bogmalo Beach",
                    "Kite Surfing in Morjim",
                    "Quad Biking in Mandrem"
                ]
            }
        }
    }
};

// Function to update the states dropdown based on the selected country
function updateStates() {
    const countrySelect = document.getElementById("country-select");
    const stateSelect = document.getElementById("state-select");
    const selectedCountry = countrySelect.value;

    stateSelect.innerHTML = '<option value="">--Choose a state--</option>'; // Reset the state dropdown

    if (selectedCountry && adventurePlaces[selectedCountry]) {
        const states = adventurePlaces[selectedCountry].states;
        for (const state in states) {
            const option = document.createElement("option");
            option.value = state;
            option.textContent = states[state].title;
            stateSelect.appendChild(option);
        }
    }

    document.getElementById("adventure-places").style.display = "none"; // Hide places when country changes
}

// Function to display adventure places based on selected state
function displayAdventurePlaces() {
    const countrySelect = document.getElementById("country-select");
    const stateSelect = document.getElementById("state-select");
    const selectedCountry = countrySelect.value;
    const selectedState = stateSelect.value;

    const adventureDiv = document.getElementById("adventure-places");
    adventureDiv.innerHTML = ''; // Clear previous content

    if (selectedCountry && selectedState && adventurePlaces[selectedCountry].states[selectedState]) {
        const stateData = adventurePlaces[selectedCountry].states[selectedState];

        const title = document.createElement("h2");
        title.textContent = `Adventure Places in ${stateData.title}`;
        adventureDiv.appendChild(title);

        const list = document.createElement("ul");
        stateData.places.forEach((place) => {
            const listItem = document.createElement("li");
            listItem.textContent = place;
            list.appendChild(listItem);
        });

        adventureDiv.appendChild(list);
        adventureDiv.style.display = "block"; // Show the places
    } else {
        adventureDiv.style.display = "none"; // Hide if no valid state is selected
    }
}
