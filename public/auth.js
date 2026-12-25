// If already logged in, go directly to dashboard
if (localStorage.getItem('student_id')) {
  window.location.href = 'dashboard.html';
}

function showMessage(text, type) {
  const msg = document.getElementById('authMsg');
  msg.innerText = text;
  msg.className = 'msg ' + type;
}

function showLogin() {
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('registerForm').style.display = 'none';
  document.getElementById('showLoginBtn').className = '';
  document.getElementById('showRegBtn').className = 'secondary';
  document.getElementById('authMsg').className = 'msg';
}

function showRegister() {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'block';
  document.getElementById('showLoginBtn').className = 'secondary';
  document.getElementById('showRegBtn').className = '';
  document.getElementById('authMsg').className = 'msg';
}

async function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email, password: password })
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem('student_id', data.student_id);
    localStorage.setItem('student_name', data.student_name);
    window.location.href = 'dashboard.html';
  } else {
    showMessage(data.error, 'error');
  }
}

async function registerUser(event) {
  event.preventDefault();

  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_name: name,
      email: email,
      password: password
    })
  });

  const data = await res.json();

  if (res.ok) {
    document.getElementById('registerForm').reset();
    showLogin();
    showMessage(data.message, 'success');
  } else {
    showMessage(data.error, 'error');
  }
}
