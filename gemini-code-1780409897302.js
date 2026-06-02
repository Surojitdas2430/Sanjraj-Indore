// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Simple Reservation Form Alert
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stops the page from refreshing
    
    // In a real app, you would send this data to a database. 
    // For now, we will provide immediate feedback to the user:
    alert('Thank you! Your table reservation request has been submitted. We will contact you shortly.');
    bookingForm.reset();
});