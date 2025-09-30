// Mobile menu toggle
document.querySelector('.mobile-menu-btn').addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Sample function to demonstrate form submission
function submitPatientForm() {
    alert('Patient information has been saved successfully!');
    // In a real application, this would submit the form data to the server
    return false; // Prevent actual form submission for this demo
}

// Sample function to demonstrate appointment scheduling
function scheduleAppointment() {
    alert('Appointment scheduled successfully!');
    // In a real application, this would submit the appointment data to the server
    return false; // Prevent actual form submission for this demo
}

// login form submission
function submitLoginForm() {
    alert('Login successful!');
    // In a real application, this would submit the login data to the server
    return false; // Prevent actual form submission for this demo
}
// register form submission
function submitRegisterForm() {
    alert('Registration successful!');
    // In a real application, this would submit the registration data to the server
    return false; // Prevent actual form submission for this demo
}
