// Element Variables
const contactForm = document.querySelector('.formContact');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const submitButton = document.getElementById('submitButton');
const allInputs = document.querySelectorAll('input, textarea');
const notf = document.getElementById('notf');
const notfSound = document.getElementById('notfSound');

// Local Variables
let recaptchaCompleted = false;
let notificationTimeout;

// Notification functions
function notfHandler(show, color, title, message) {
    clearTimeout(notificationTimeout);

    if (show == true) {
        notfSound.volume = 1;
        notfSound.currentTime = 0;
        notfSound.play();

        notificationTimeout = setTimeout(() => notfHandler(false), 5000);

        notf.classList.add('show')
        notf.querySelector('h2').textContent = title;
        notf.querySelector('p').textContent = message;
        notf.querySelector('div').style.backgroundColor = color;
    } else notf.classList.remove('show');
}

// Inputs validator
function validateInputs() {
    const valid = [...allInputs].every(input => input.value.trim() != '') && recaptchaCompleted;
    submitButton.disabled = !valid;
}

// reCAPTCHA functions
function onRecaptchaSuccess() {
    recaptchaCompleted = true;
    validateInputs();
}

function onRecaptchaExpired() {
    recaptchaCompleted = false;
    validateInputs();
}

// Form submition
async function formSubmition(e) {
    e.preventDefault(); // Prevents the reload
        
    // Validate the reCAPTCHA
    const recaptchaToken = grecaptcha.getResponse();
    if (!recaptchaToken) return notfHandler(true, "red", "Error", "Please, complete the reCAPTCHA first!");

    // Builds the payload
    const formData = {
        name: nameInput.value,
        email: emailInput.value,
        subject: subjectInput.value,
        message: messageInput.value,
        recaptchaToken
    };

    // Try to request the email sending
    try {
        const response = await fetch('/email/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        // If there is an error, alert it
        if (!response.ok) {
            notfHandler(true, 'red', 'Oops! An error!', 'There was an error while sending email! Please, try again.')
            console.error(`Error with code ${response.status}: ${result.message}`);

            recaptchaCompleted = false;
            grecaptcha.reset();
            validateInputs();

            return;
        }

        if (result.success) {    
            notfHandler(true, '#4BB543', 'Yupi! Email sent.', 'Your email was sent successfully!')
            
            nameInput.value = '';
            emailInput.value = '';
            subjectInput.value = '';
            messageInput.value = '';

            grecaptcha.reset();
            recaptchaCompleted = false;
            validateInputs();
        }
    } catch (error) {
        notfHandler(true, 'red', 'Oops! An error!', 'There was an error while sending email! Please, try again.')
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