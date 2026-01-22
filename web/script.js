const locationData = {
    USA: {
        states: {
            California: ['Los Angeles', 'San Francisco', 'San Diego'],
            Texas: ['Houston', 'Dallas', 'Austin'],
            NewYork: ['New York City', 'Buffalo', 'Rochester']
        },
        code: '+1'
    },
    India: {
        states: {
            Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
            Karnataka: ['Bangalore', 'Mysore', 'Mangalore'],
            Delhi: ['New Delhi', 'Delhi Cantonment']
        },
        code: '+91'
    },
    UK: {
        states: {
            England: ['London', 'Manchester', 'Birmingham'],
            Scotland: ['Edinburgh', 'Glasgow', 'Aberdeen'],
            Wales: ['Cardiff', 'Swansea', 'Newport']
        },
        code: '+44'
    }
};

const disposableDomains = ['tempmail.com', 'throwaway.email', 'guerrillamail.com', '10minutemail.com'];

const form = {
    firstName: document.getElementById('firstName'),
    lastName: document.getElementById('lastName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    age: document.getElementById('age'),
    gender: document.getElementsByName('gender'),
    address: document.getElementById('address'),
    country: document.getElementById('country'),
    state: document.getElementById('state'),
    city: document.getElementById('city'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    terms: document.getElementById('terms')
};

const submitBtn = document.getElementById('submitBtn');
const successAlert = document.getElementById('successAlert');
const errorAlert = document.getElementById('errorAlert');

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Invalid email format';
    
    const domain = email.split('@')[1];
    if (disposableDomains.some(d => domain && domain.includes(d))) {
        return 'Disposable email addresses are not allowed';
    }
    return '';
}

function validatePhone(phone, country) {
    if (!phone) return 'Phone number is required';
    
    if (country && locationData[country]) {
        const expectedCode = locationData[country].code;
        if (!phone.startsWith(expectedCode)) {
            return `Phone must start with ${expectedCode} for ${country}`;
        }
        if (phone.length < 10) return 'Phone number is too short';
    }
    return '';
}

function calculatePasswordStrength(password) {
    if (!password) return '';
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    if (strength <= 2) return 'Weak';
    if (strength <= 4) return 'Medium';
    return 'Strong';
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (field) {
        field.classList.add('error');
    }
    if (error) {
        error.textContent = message;
        error.classList.add('show');
    }
}

function hideError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (field) {
        field.classList.remove('error');
    }
    if (error) {
        error.classList.remove('show');
    }
}

function getSelectedGender() {
    for (let radio of form.gender) {
        if (radio.checked) return radio.value;
    }
    return '';
}

function validateForm() {
    let isValid = true;

    if (!form.firstName.value.trim()) {
        showError('firstName', 'First name is required');
        isValid = false;
    } else {
        hideError('firstName');
    }

    if (!form.lastName.value.trim()) {
        showError('lastName', 'Last name is required');
        isValid = false;
    } else {
        hideError('lastName');
    }

    const emailError = validateEmail(form.email.value.trim());
    if (emailError) {
        showError('email', emailError);
        isValid = false;
    } else {
        hideError('email');
    }

    const phoneError = validatePhone(form.phone.value.trim(), form.country.value);
    if (phoneError) {
        showError('phone', phoneError);
        isValid = false;
    } else {
        hideError('phone');
    }

    if (!getSelectedGender()) {
        showError('gender', 'Gender is required');
        isValid = false;
    } else {
        hideError('gender');
    }

    if (!form.country.value) {
        showError('country', 'Country is required');
        isValid = false;
    } else {
        hideError('country');
    }

    if (!form.state.value) {
        showError('state', 'State is required');
        isValid = false;
    } else {
        hideError('state');
    }

    if (!form.city.value) {
        showError('city', 'City is required');
        isValid = false;
    } else {
        hideError('city');
    }

    if (!form.password.value) {
        showError('password', 'Password is required');
        isValid = false;
    } else if (form.password.value.length < 6) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        hideError('password');
    }

    if (form.password.value !== form.confirmPassword.value) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    } else {
        hideError('confirmPassword');
    }

    if (!form.terms.checked) {
        showError('terms', 'You must accept terms and conditions');
        isValid = false;
    } else {
        hideError('terms');
    }

    return isValid;
}

function checkFormValidity() {
    const isValid = 
        form.firstName.value.trim() &&
        form.lastName.value.trim() &&
        validateEmail(form.email.value.trim()) === '' &&
        validatePhone(form.phone.value.trim(), form.country.value) === '' &&
        getSelectedGender() &&
        form.country.value &&
        form.state.value &&
        form.city.value &&
        form.password.value &&
        form.password.value.length >= 6 &&
        form.password.value === form.confirmPassword.value &&
        form.terms.checked;

    submitBtn.disabled = !isValid;
}

form.country.addEventListener('change', function() {
    const country = this.value;
    form.state.innerHTML = '<option value="">Select State</option>';
    form.city.innerHTML = '<option value="">Select City</option>';
    form.state.value = '';
    form.city.value = '';
    form.city.disabled = true;

    if (country && locationData[country]) {
        form.state.disabled = false;
        const states = Object.keys(locationData[country].states);
        states.forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = state;
            form.state.appendChild(option);
        });
        
        form.phone.placeholder = `e.g., ${locationData[country].code}1234567890`;
    } else {
        form.state.disabled = true;
        form.phone.placeholder = 'e.g., +911234567890';
    }
    
    checkFormValidity();
});

form.state.addEventListener('change', function() {
    const country = form.country.value;
    const state = this.value;
    form.city.innerHTML = '<option value="">Select City</option>';
    form.city.value = '';

    if (country && state && locationData[country]) {
        form.city.disabled = false;
        const cities = locationData[country].states[state] || [];
        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            form.city.appendChild(option);
        });
    } else {
        form.city.disabled = true;
    }
    
    checkFormValidity();
});

form.password.addEventListener('input', function() {
    const password = this.value;
    const strengthContainer = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('strengthText');
    
    if (password) {
        strengthContainer.style.display = 'block';
        const strength = calculatePasswordStrength(password);
        strengthText.textContent = strength;
        
        strengthContainer.className = 'password-strength';
        if (strength === 'Weak') strengthContainer.classList.add('strength-weak');
        else if (strength === 'Medium') strengthContainer.classList.add('strength-medium');
        else strengthContainer.classList.add('strength-strong');
    } else {
        strengthContainer.style.display = 'none';
    }
    
    checkFormValidity();
});

const inputs = [
    form.firstName, form.lastName, form.email, form.phone,
    form.password, form.confirmPassword, form.country,
    form.state, form.city, form.terms
];

inputs.forEach(input => {
    input.addEventListener('input', checkFormValidity);
    input.addEventListener('blur', checkFormValidity);
});

form.gender.forEach(radio => {
    radio.addEventListener('change', checkFormValidity);
});

submitBtn.addEventListener('click', function() {
    console.log('Submit button clicked');
    const isValid = validateForm();
    console.log('Form valid:', isValid);
    
    if (isValid) {
        console.log('Showing success alert');
        errorAlert.classList.remove('show');
        successAlert.classList.add('show');
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        setTimeout(() => {
            form.firstName.value = '';
            form.lastName.value = '';
            form.email.value = '';
            form.phone.value = '';
            form.age.value = '';
            form.address.value = '';
            form.country.value = '';
            form.state.value = '';
            form.city.value = '';
            form.state.disabled = true;
            form.city.disabled = true;
            form.password.value = '';
            form.confirmPassword.value = '';
            form.terms.checked = false;
            
            form.gender.forEach(radio => radio.checked = false);
            
            document.getElementById('passwordStrength').style.display = 'none';
            successAlert.classList.remove('show');
            submitBtn.disabled = true;
            
            form.state.innerHTML = '<option value="">Select State</option>';
            form.city.innerHTML = '<option value="">Select City</option>';
        }, 3000);
    } else {
        console.log('Showing error alert');
        successAlert.classList.remove('show');
        errorAlert.classList.add('show');
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

checkFormValidity();