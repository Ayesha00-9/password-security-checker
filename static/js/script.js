const passwordInput = document.getElementById('password');
const strengthMeter = document.getElementById('strengthMeter');
const strengthText = document.getElementById('strengthText');
const feedbackList = document.getElementById('feedbackList');

function checkPasswordStrength(password) {
  let strength = 0;
  const feedback = [];

  if (password.length >= 8) strength += 25;
  else feedback.push("Password should be at least 8 characters long");

  if (/[A-Z]/.test(password)) strength += 25;
  else feedback.push("Add at least one uppercase letter");

  if (/[0-9]/.test(password)) strength += 25;
  else feedback.push("Add at least one number");

  if (/[^A-Za-z0-9]/.test(password)) strength += 25;
  else feedback.push("Add at least one special character");

  return { strength, feedback };
}

function updateUI(strength, feedback) {
  strengthMeter.className = 'h-2 rounded-full mb-4';
  strengthText.className = 'text-center text-gray-700 mb-4';

  if (strength <= 25) {
    strengthMeter.classList.add('bg-red-500');
    strengthText.textContent = 'Weak';
    strengthText.classList.add('text-red-500');
  } else if (strength <= 75) {
    strengthMeter.classList.add('bg-yellow-500');
    strengthText.textContent = 'Medium';
    strengthText.classList.add('text-yellow-500');
  } else {
    strengthMeter.classList.add('bg-green-500');
    strengthText.textContent = 'Strong';
    strengthText.classList.add('text-green-500');
  }
  strengthMeter.style.width = `${strength}%`;

  feedbackList.innerHTML = '';
  feedback.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    feedbackList.appendChild(li);
  });
}

passwordInput.addEventListener('input', () => {
  const password = passwordInput.value;
  const { strength, feedback } = checkPasswordStrength(password);
  updateUI(strength, feedback);
});