// login.js
export function logInName() {
  const inputName = document.getElementById('nameInput1').value;
  if (inputName !== '' && isNaN(inputName)) {
    const encodedName = encodeURIComponent(inputName.trim());
    window.location.href = `quiz.html?name=${encodedName}`;
  } else {
    alert('Enter Valid Name');
  }
}