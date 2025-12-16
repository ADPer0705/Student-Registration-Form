document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    const steps = document.querySelectorAll('.form-step');
    const indicators = document.querySelectorAll('.step-indicator');
    const progressTrack = document.querySelector('.progress-track');
    let currentStep = 1;

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check local storage for theme
    if(localStorage.getItem('theme') === 'dark') {
        body.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        if(body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Profile Picture Preview
    const profilePicInput = document.getElementById('profilePic');
    const profilePreview = document.getElementById('profilePreview');
    let profileImageData = null;

    profilePicInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if(file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profileImageData = e.target.result;
                profilePreview.innerHTML = `<img src="${profileImageData}" alt="Profile Preview">`;
                profilePreview.style.border = 'none';
            }
            reader.readAsDataURL(file);
        }
    });

    // Helper arrow function to set error
    const setError = (element, message) => {
        const inputGroup = element.closest('.input-group');
        const errorDisplay = inputGroup.querySelector('.error-msg');

        errorDisplay.innerText = message;
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
    };

    // Helper arrow function to set success
    const setSuccess = (element) => {
        const inputGroup = element.closest('.input-group');
        const errorDisplay = inputGroup.querySelector('.error-msg');

        errorDisplay.innerText = '';
        inputGroup.classList.add('success');
        inputGroup.classList.remove('error');
    };

    // Validation functions
    const isValidEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const updateReviewStep = () => {
        // Personal
        const fullName = document.getElementById('fullName').value;
        const dob = document.getElementById('dob').value;
        const gender = document.querySelector('input[name="gender"]:checked')?.value || 'Not selected';
        
        let profileHtml = '';
        if(profileImageData) {
            profileHtml = `
                <div class="review-item" style="grid-column: 1 / -1; display: flex; justify-content: center; margin-bottom: 1rem;">
                    <div style="width: 80px; height: 80px; border-radius: 50%; overflow: hidden; border: 2px solid var(--primary-color);">
                        <img src="${profileImageData}" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                </div>
            `;
        }

        document.getElementById('reviewPersonal').innerHTML = `
            ${profileHtml}
            <div class="review-item">
                <span class="review-label">Full Name</span>
                <span class="review-value">${fullName}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Date of Birth</span>
                <span class="review-value">${dob}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Gender</span>
                <span class="review-value" style="text-transform: capitalize;">${gender}</span>
            </div>
        `;

        // Contact
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;

        document.getElementById('reviewContact').innerHTML = `
            <div class="review-item">
                <span class="review-label">Email</span>
                <span class="review-value">${email}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Phone</span>
                <span class="review-value">${phone}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Address</span>
                <span class="review-value">${address}</span>
            </div>
        `;

        // Academic
        const courseSelect = document.getElementById('course');
        const course = courseSelect.options[courseSelect.selectedIndex].text;
        const hobbies = Array.from(document.querySelectorAll('input[name="hobbies"]:checked'))
            .map(cb => cb.parentElement.textContent.trim())
            .join(', ');

        document.getElementById('reviewAcademic').innerHTML = `
            <div class="review-item">
                <span class="review-label">Course</span>
                <span class="review-value">${course}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Hobbies</span>
                <span class="review-value">${hobbies}</span>
            </div>
        `;
    };

    const validateStep = (step) => {
        let isValid = true;

        if (step === 1) {
            const fullName = document.getElementById('fullName');
            const dob = document.getElementById('dob');
            const genderInputs = document.getElementsByName('gender');
            let genderSelected = false;
            for(const radio of genderInputs) {
                if(radio.checked) genderSelected = true;
            }

            if(fullName.value.trim() === '') {
                setError(fullName, 'Full name is required');
                isValid = false;
            } else {
                setSuccess(fullName);
            }

            if(dob.value === '') {
                setError(dob, 'Date of birth is required');
                isValid = false;
            } else {
                setSuccess(dob);
            }

            const genderErrorMsg = document.getElementById('genderError');
            if(!genderSelected) {
                genderErrorMsg.innerText = 'Please select a gender';
                genderErrorMsg.parentElement.classList.add('error');
                isValid = false;
            } else {
                genderErrorMsg.innerText = '';
                genderErrorMsg.parentElement.classList.remove('error');
            }
        }

        if (step === 2) {
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const address = document.getElementById('address');

            if(email.value.trim() === '') {
                setError(email, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                setError(email, 'Provide a valid email address');
                isValid = false;
            } else {
                setSuccess(email);
            }

            if(phone.value.trim() === '') {
                setError(phone, 'Phone number is required');
                isValid = false;
            } else if(phone.value.trim().length < 10) {
                setError(phone, 'Phone number must be at least 10 digits');
                isValid = false;
            } else {
                setSuccess(phone);
            }

            if(address.value.trim() === '') {
                setError(address, 'Address is required');
                isValid = false;
            } else {
                setSuccess(address);
            }
        }

        if (step === 3) {
            const course = document.getElementById('course');
            const hobbyInputs = document.querySelectorAll('input[name="hobbies"]:checked');

            if(course.value === '') {
                setError(course, 'Please select a course');
                isValid = false;
            } else {
                setSuccess(course);
            }

            const hobbiesErrorMsg = document.getElementById('hobbiesError');
            if(hobbyInputs.length === 0) {
                hobbiesErrorMsg.innerText = 'Select at least one hobby';
                hobbiesErrorMsg.parentElement.classList.add('error');
                isValid = false;
            } else {
                hobbiesErrorMsg.innerText = '';
                hobbiesErrorMsg.parentElement.classList.remove('error');
            }
        }

        return isValid;
    };

    const updateSteps = () => {
        steps.forEach(step => {
            if(parseInt(step.dataset.step) === currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });

        indicators.forEach(indicator => {
            const stepNum = parseInt(indicator.dataset.step);
            if(stepNum === currentStep) {
                indicator.classList.add('active');
                indicator.classList.remove('completed');
            } else if (stepNum < currentStep) {
                indicator.classList.add('completed');
                indicator.classList.remove('active');
            } else {
                indicator.classList.remove('active', 'completed');
            }
        });

        updateProgressBar();
    };

    const updateProgressBar = () => {
        const progress = ((currentStep - 1) / (steps.length - 1)) * 100;
        if (progressTrack) {
            progressTrack.style.setProperty('--progress-width', `${progress}%`);
        }
    };
    
    // Navigation Buttons
    document.querySelectorAll('.next-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if(validateStep(currentStep)) {
                currentStep++;
                if (currentStep === 4) {
                    updateReviewStep();
                }
                updateSteps();
            }
        });
    });

    document.querySelectorAll('.prev-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            updateSteps();
        });
    });

    // Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if(validateStep(currentStep)) {
            // Success
            successMessage.classList.remove('hidden');
            form.style.display = 'none';
            document.querySelector('.progress-container').style.display = 'none';
            document.querySelector('header p').innerText = 'You have successfully registered!';
            
            // Confetti
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }
        }
    });

    // New Registration Button
    const newRegistrationBtn = document.getElementById('newRegistrationBtn');
    if(newRegistrationBtn) {
        newRegistrationBtn.addEventListener('click', () => {
            // Reset form
            form.reset();
            
            // Reset UI
            successMessage.classList.add('hidden');
            form.style.display = 'block';
            document.querySelector('.progress-container').style.display = 'flex';
            document.querySelector('header p').innerText = 'Fill out the form carefully for registration';
            
            // Reset steps
            currentStep = 1;
            updateSteps();
            
            // Clear errors
            const errorMessages = document.querySelectorAll('.error-msg');
            errorMessages.forEach(msg => msg.innerText = '');
            const inputs = document.querySelectorAll('.input-group');
            inputs.forEach(input => {
                input.classList.remove('error');
                input.classList.remove('success');
            });

            // Reset Profile Pic
            profileImageData = null;
            profilePreview.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
            profilePreview.style.border = '2px dashed var(--border-color)';
        });
    }

    // Edit Response Button (Go back to review)
    const editResponseBtn = document.getElementById('editResponseBtn');
    if(editResponseBtn) {
        editResponseBtn.addEventListener('click', () => {
            successMessage.classList.add('hidden');
            form.style.display = 'block';
            document.querySelector('.progress-container').style.display = 'flex';
            document.querySelector('header p').innerText = 'Fill out the form carefully for registration';
            // Stay on step 4 (Review)
        });
    }
    
    // Initialize
    updateSteps();
});