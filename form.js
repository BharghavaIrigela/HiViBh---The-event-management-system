document.getElementById('eventForm').addEventListener('submit'), function(event) {
    event.preventDefault();
  
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const weddingTypeInput = document.getElementById('weddingType');
    const costPerEventInput = document.getElementById('costPerEvent');
    const numGuestsInput = document.getElementById('numGuests');
    const foodServedInput = document.getElementById('foodServed');
    const accommodationInput = document.getElementById('accommodation');
    const howDidYouKnowInput = document.getElementById('howDidYouKnow');
  
    let isFormValid = true;
  
    if (nameInput.value.trim() === '') {
      document.getElementById('nameError').innerText = 'Name is required.';
      isFormValid = false;
      alert("please enter the name properly");
    } else {
      document.getElementById('nameError').innerText = '';
    }
  
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailInput.value)) {
      document.getElementById('emailError').innerText = 'Please enter a valid email address.';
      isFormValid = false;
    } else {
      document.getElementById('emailError').innerText = '';
    }
  
    if (passwordInput.value.trim() === '') {
      document.getElementById('passwordError').innerText = 'Password is required.';
      isFormValid = false;
    } else {
      document.getElementById('passwordError').innerText = '';
    }
  
    if (weddingTypeInput.value === '') {
      document.getElementById('weddingTypeError').innerText = 'Please select a wedding type.';
      isFormValid = false;
    } else {
      document.getElementById('weddingTypeError').innerText = '';
    }
  
    if (costPerEventInput.value.trim() === '') {
      document.getElementById('costPerEventError').innerText = 'Cost per event is required.';
      isFormValid = false;
    } else {
      document.getElementById('costPerEventError').innerText = '';
    }
  
    if (numGuestsInput.value.trim() === '') {
      document.getElementById('numGuestsError').innerText = 'Number of guests is required.';
      isFormValid = false;
    } else {
      document.getElementById('num');
    }
}