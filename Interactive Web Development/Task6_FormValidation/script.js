document.getElementById('myForm').addEventListener('submit', function(e) {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const errorMsg = document.getElementById('errorMsg');

  if (name.length < 3) {
    errorMsg.textContent = "Name must be at least 3 characters long.";
    e.preventDefault();
  } else if (!email.includes('@')) {
    errorMsg.textContent = "Enter a valid email.";
    e.preventDefault();
  } else {
    errorMsg.textContent = "";
    alert("Form submitted successfully!");
  }
});
