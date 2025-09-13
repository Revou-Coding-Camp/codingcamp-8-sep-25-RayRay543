welcomeMessage();

// Function to prompt user for their name and display it
function welcomeMessage() {
    let userName = prompt("Please enter your name:");
    if (userName) {
        document.getElementById("welcome-user").innerText = userName;
    }
}

// Function to validate the contact form
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value; 

    // Simple validation
    if (name === "" || email === "" || message === "") {
        // show alert if any field is empty
        alert("All fields are required!");
        return false;
    } else {
        alert("Thank you for your message, " + name + "!");
        // Clear form fields after submission
        document.getElementById("name").value="";
        document.getElementById("email").value="";
        document.getElementById("message").value="";    
    }
}