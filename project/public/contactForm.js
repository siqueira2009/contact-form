// Variables
const contactForm = document.querySelector('.contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const submitButton = document.getElementById('submitButton');
const allInputs = document.querySelectorAll('input, textarea');

// Inputs validator
function validateInputs() {
    const valid = [...allInputs].every(input => input.value.trim() != '');
    submitButton.disabled = !valid;
}

// Form submition
async function formSubmition(e) {
    e.preventDefault(); // Prevents the reload
        
    // Validate the reCAPTCHA
    const recaptchaToken = grecaptcha.getResponse();
    if (!recaptchaToken) return alert("Please, complete the reCAPTCHA test!");

    // Builds the payload
    const formData = {
        name: nameInput.value,
        email: emailInput.value,
        subject: subjectInput.value,
        message: messageInput.value,
        'g-recaptcha-response': recaptchaToken
    };

    // Try to request the email sending
    try {
        const response = await fetch('/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        // If there is an error, alert it
        if (!response.ok) {
            alert(`Failed while trying to send an message (${response.status}). \n\n You can try again.`);
            return;
        }

        if (result.status == 'success') {            
            nameInput.value = '';
            emailInput.value = '';
            subjectInput.value = '';
            messageInput.value = '';
        }
    } catch (error) {
        console.error('Error while sending message:', error);
    }
}

// Adds all event listeners
function addEvents() {
    // Inputs change event
    allInputs.forEach(input => {
        input.addEventListener('keyup', validateInputs)
    });

    // Form submition event
    contactForm.addEventListener('submit', async (e) => {
        await formSubmition(e);
    });
}

// When the document loads
document.addEventListener('DOMContentLoaded', () => {
    addEvents()
});