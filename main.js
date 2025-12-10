

function validateForm() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const profilePicture = document.getElementById('profilePicture').files[0];
    const errorMessage = document.getElementById('errorMessage');

    // Simple validation logic
    if (!username || !email || !password || !confirmPassword || !profilePicture) {
        errorMessage.textContent = 'All fields are required!';
        return false;
    }

    if (password !== confirmPassword) {
        errorMessage.textContent = 'Passwords do not match!';
        return false;
    }

    if (!validateImage(profilePicture)) {
        errorMessage.textContent = 'Invalid image file. Please upload a valid image (JPEG, PNG).';
        return false;
    }

    // Display the created account
    displayAccount(username, email, profilePicture);

    // Hide the form after submission
    document.getElementById('createAccountForm').style.display = 'none';

    return false; // prevent form submission
}

function validateImage(file) {
    const allowedTypes = ['image/jpeg', 'image/png'];
    return allowedTypes.includes(file.type);
}

// Display the account details after form submission
function displayAccount(username, email, profilePicture) {
    const displayUsername = document.getElementById('displayUsername');
    const displayEmail = document.getElementById('displayEmail');
    const displayProfilePicture = document.getElementById('displayProfilePicture');
    const accountDisplay = document.getElementById('accountDisplay');

    // Set the values for display
    displayUsername.textContent = username;
    displayEmail.textContent = email;

    // Read the profile picture and display it
    const reader = new FileReader();
    reader.onload = function(e) {
        displayProfilePicture.src = e.target.result;
    };
    reader.readAsDataURL(profilePicture);

    // Show the account display section
    accountDisplay.style.display = 'block';
}

// Preview the uploaded image
document.getElementById('profilePicture').addEventListener('change', function(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('preview');
    if (file && validateImage(file)) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    } else {
        preview.style.display = 'none';
    }
});// Add this script before the closing </body> tag
// Modify the existing event listener for view buttons
// document.addEventListener('DOMContentLoaded', function() {
    // Function to handle view button clicks
    // console.log('DOM fully loaded');
    // function handleViewButtonClick(event) {
        // sole.log('View button clicked');
        // const button = event.currentTarget;
        // console.log('Button data:', button.dataset);

        // Set modal content
//         document.getElementById('modalName').textContent = button.dataset.name || 'N/A';
//         document.getElementById('modalAge').textContent = button.dataset.age || 'N/A';
//         document.getElementById('modalGender').textContent = button.dataset.gender || 'N/A';
//         document.getElementById('modalInterest').textContent = button.dataset.interest || 'N/A';
//         document.getElementById('modalLanguage').textContent = button.dataset.language || 'N/A';
//         document.getElementById('modalPlace').textContent = button.dataset.place || 'N/A';
//         document.getElementById('modalProfilePicture').src = button.dataset.image || '';
//         document.getElementById('modalEmail').textContent = button.dataset.email || 'N/A';

//          // Show the modal
//          var profileModal = new bootstrap.Modal(document.getElementById('profileModal'));
//          profileModal.show();
//      }
 
//      const viewButtons = document.querySelectorAll('.view-btn');
//      console.log('Number of view buttons found:', viewButtons.length);
 
//      viewButtons.forEach(button => {
//          button.addEventListener('click', handleViewButtonClick);
//      });
//  });
 
//  function contactPerson() {
//      console.log('Contact button clicked');
//      const email = document.getElementById('modalEmail').textContent;
//      const name = document.getElementById('modalName').textContent;
//      const subject = `Travel Buddy Request - ${name}`;
//      const body = `Hi ${name}, I found your profile on Adventure Seekers and would like to connect with you as a travel buddy.`;
     
//      const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
//      window.location.href = mailtoLink;
//  }
function openModal(button) {
    // Get data from button attributes
    const modal = document.getElementById('userModal');
    document.getElementById('modalName').textContent = button.dataset.name;
    document.getElementById('modalAge').textContent = button.dataset.age;
    document.getElementById('modalGender').textContent = button.dataset.gender;
    document.getElementById('modalInterest').textContent = button.dataset.interest;
    document.getElementById('modalLanguage').textContent = button.dataset.language;
    document.getElementById('modalPlace').textContent = button.dataset.place;
    document.getElementById('modalEmail').textContent = button.dataset.email;
    document.getElementById('modalProfilePicture').src = button.dataset.image;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeModal() {
    const modal = document.getElementById('userModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

function contactPerson() {
    const email = document.getElementById('modalEmail').textContent;
    const name = document.getElementById('modalName').textContent;
    const subject = `Travel Buddy Request - ${name}`;
    const body = `Hi ${name}, I found your profile on Adventure Seekers and would like to connect with you as a travel buddy.`;
    
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Close modal if clicked outside
window.onclick = function(event) {
    const modal = document.getElementById('userModal');
    if (event.target === modal) {
        closeModal();
    }
}


function filterProfiles() {
    const place = document.getElementById('place').value.toLowerCase();
    const gender = document.getElementById('gender').value;
    const age = document.getElementById('age').value;
    const language = document.getElementById('language').value.toLowerCase();

    const profiles = document.querySelectorAll('.card'); // Select all profile cards

    profiles.forEach(profile => {
        const profilePlace = profile.querySelector('.view-btn').getAttribute('data-place').toLowerCase();
        const profileGender = profile.querySelector('.view-btn').getAttribute('data-gender');
        const profileAge = profile.querySelector('.view-btn').getAttribute('data-age');
        const profileLanguage = profile.querySelector('.view-btn').getAttribute('data-language').toLowerCase();

        const matchesPlace = place ? profilePlace === place : true;
        const matchesGender = gender ? profileGender === gender : true;
        const matchesAge = age ? profileAge == age : true; // Use == for comparison
        const matchesLanguage = language ? profileLanguage === language : true;

        if (matchesPlace && matchesGender && matchesAge && matchesLanguage) {
            profile.style.display = 'block'; // Show matching profile
        } else {
            profile.style.display = 'none'; // Hide non-matching profile
        }
    });
}

function validateForm() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        document.getElementById('errorMessage').innerText = 'Passwords do not match!';
        return false;
    }

    // Display account info after successful validation
    document.getElementById('accountDisplay').style.display = 'block';
    document.getElementById('displayUsername').innerText = document.getElementById('username').value;
    document.getElementById('displayEmail').innerText = document.getElementById('email').value;

    // Display profile picture preview
    const profilePicture = document.getElementById('profilePicture').files[0];
    if (profilePicture) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('displayProfilePicture').src = e.target.result;
        };
        reader.readAsDataURL(profilePicture);
    }

    return false; // Prevent actual form submission for demonstration
}

document.getElementById('profilePicture').addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('preview').src = e.target.result;
            document.getElementById('preview').style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});
