// The URL for our backend API.
// We will replace this with a live URL after deployment.
const backendApiUrl = 'https://mytunes-new-ver-backend-1.onrender.com';

// Get the HTML elements we need
const signupForm = document.getElementById('signup-form');
const emailInput = document.getElementById('email-input');
const responseMessage = document.getElementById('response-message');

// Listen for when the user submits the form
signupForm.addEventListener('submit', async (event) => {
    // Prevent the default browser action of reloading the page
    event.preventDefault();

    const email = emailInput.value;
    responseMessage.textContent = 'Subscribing...';
    responseMessage.style.color = '#333'; // Reset color

    try {
        // Send the email to our backend server using fetch
        const response = await fetch(`${backendApiUrl}/subscribe`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email }),
        });

        const result = await response.json();

        if (response.ok) {
            // Success!
            responseMessage.textContent = 'Thank you for subscribing!';
            responseMessage.style.color = 'green';
            emailInput.value = ''; // Clear the input field
        } else {
            // Handle errors from the server, like a duplicate email
            responseMessage.textContent = `Error: ${result.error || 'Could not subscribe.'}`;
            responseMessage.style.color = 'red';
        }
    } catch (error) {
        // Handle network errors (e.g., the server is not running)
        console.error('Failed to send request:', error);
        responseMessage.textContent = 'Error: Could not connect to the server.';
        responseMessage.style.color = 'red';
    }

});

