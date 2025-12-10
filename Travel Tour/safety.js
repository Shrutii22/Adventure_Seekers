// Safety guide data for each country and state
const safetyGuides = {
    usa: {
        title: "USA Safety Guide",
        states: {
            california: {
                title: "California",
                instructions: [
                    "Stay vigilant in busy areas like Los Angeles.",
                    "Avoid hiking alone in remote areas.",
                    "Emergency Contact: 911."
                ]
            },
            newyork: {
                title: "New York",
                instructions: [
                    "Avoid walking alone at night in less populated areas.",
                    "Keep your belongings secure in crowded spots.",
                    "Emergency Contact: 911."
                ]
            },
            texas: {
                title: "Texas",
                instructions: [
                    "Be cautious when traveling to remote areas.",
                    "Avoid high temperatures in summer.",
                    "Emergency Contact: 911."
                ]
            }
        }
    },
    france: {
        title: "France Safety Guide",
        states: {
            paris: {
                title: "Paris",
                instructions: [
                    "Watch out for pickpockets near tourist spots.",
                    "Stay alert in public transportation.",
                    "Emergency Contact: 112."
                ]
            },
            lyon: {
                title: "Lyon",
                instructions: [
                    "Avoid displaying expensive items.",
                    "Be careful in crowded areas.",
                    "Emergency Contact: 112."
                ]
            },
            marseille: {
                title: "Marseille",
                instructions: [
                    "Avoid isolated areas at night.",
                    "Keep an eye on your belongings on beaches.",
                    "Emergency Contact: 112."
                ]
            }
        }
    },
    japan: {
        title: "Japan Safety Guide",
        states: {
            tokyo: {
                title: "Tokyo",
                instructions: [
                    "Be respectful of local customs.",
                    "Avoid taking photos where it’s prohibited.",
                    "Emergency Contact: 110."
                ]
            },
            osaka: {
                title: "Osaka",
                instructions: [
                    "Keep your belongings safe in crowded areas.",
                    "Be cautious of traffic when walking.",
                    "Emergency Contact: 110."
                ]
            },
            kyoto: {
                title: "Kyoto",
                instructions: [
                    "Avoid disturbing religious or cultural sites.",
                    "Stay on marked paths when hiking.",
                    "Emergency Contact: 110."
                ]
            }
        }
    },
    australia: {
        title: "Australia Safety Guide",
        states: {
            sydney: {
                title: "Sydney",
                instructions: [
                    "Be careful of strong sun exposure; use sunscreen.",
                    "Follow beach safety guidelines when swimming.",
                    "Emergency Contact: 000."
                ]
            },
            melbourne: {
                title: "Melbourne",
                instructions: [
                    "Avoid walking through unlit areas at night.",
                    "Be cautious when using public transport late at night.",
                    "Emergency Contact: 000."
                ]
            },
            brisbane: {
                title: "Brisbane",
                instructions: [
                    "Be cautious of dangerous wildlife in remote areas.",
                    "Keep hydrated in hot weather.",
                    "Emergency Contact: 000."
                ]
            }
        }
    },
    india: {
        title: "India Safety Guide",
        states: {
            delhi: {
                title: "Delhi",
                instructions: [
                    "Avoid isolated areas at night.",
                    "Be cautious of traffic and pollution.",
                    "Emergency Contact: 112."
                ]
            },
            mumbai: {
                title: "Mumbai",
                instructions: [
                    "Stay alert in crowded places like local trains.",
                    "Avoid flashing valuables in public.",
                    "Emergency Contact: 112."
                ]
            },
            goa: {
                title: "Goa",
                instructions: [
                    "Be careful at night on beaches.",
                    "Keep hydrated and use sun protection during the day.",
                    "Emergency Contact: 112."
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
        const states = safetyGuides[selectedCountry].states;

        // Populate the state dropdown with the available states
        for (const state in states) {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = states[state].title;
            stateSelect.appendChild(option);
        }
    }

    // Clear the safety guide when changing country
    document.getElementById('safety-guide').style.display = 'none';
}

// Function to display the safety guide based on selected state
function displaySafetyGuide() {
    const countrySelect = document.getElementById('country-select');
    const stateSelect = document.getElementById('state-select');
    const guideDiv = document.getElementById('safety-guide');

    const selectedCountry = countrySelect.value;
    const selectedState = stateSelect.value;

    if (selectedCountry && selectedState) {
        const guide = safetyGuides[selectedCountry].states[selectedState];
        let guideHtml = `<h2>${guide.title} Safety Guide</h2><ul>`;

        guide.instructions.forEach(instruction => {
            guideHtml += `<li>${instruction}</li>`;
        });

        guideHtml += '</ul>';
        guideDiv.innerHTML = guideHtml;
        guideDiv.style.display = 'block';
    } else {
        guideDiv.style.display = 'none';
    }
}
