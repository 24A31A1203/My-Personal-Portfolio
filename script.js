document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Stop the form from executing default browser submission behavior
    event.preventDefault();
    
    // Simple verification check
    const name = document.getElementById('name').value;
    
    if(name) {
        alert(`Thank you for reaching out, ${name}! Your non-functional message placeholder worked successfully.`);
        this.reset(); // Clears form inputs
    }
});
