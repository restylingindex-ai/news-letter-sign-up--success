const form = document.getElementById('form');
const emailInput = document.getElementById('email');
const error = document.getElementById('error');
const card = document.getElementById('card');
const successCard = document.getElementById('successCard');
const userEmail = document.getElementById('userEmail');
const dismissBtn = document.getElementById('dismissBtn');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const email = emailInput.value.trim();

  // Check if empty
  if(email === ''){
    error.textContent = 'Email is required';
    emailInput.style.borderColor = '#ff6257';
    return;
  }

  // Check if valid email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email)){
    error.textContent = 'Valid email required';
    emailInput.style.borderColor = '#ff6257';
    return;
  }

  // Success
  error.textContent = '';
  userEmail.textContent = email;
  card.style.display = 'none';
  successCard.style.display = 'block';
});

// Dismiss button brings you back
dismissBtn.addEventListener('click', function(){
  successCard.style.display = 'none';
  card.style.display = 'flex';
  emailInput.value = '';
  emailInput.style.borderColor = '#d6d6d6';
});