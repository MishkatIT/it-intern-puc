import { getPrograms, loginStudent } from './api.js';

const programSelect = document.getElementById('program');
const form = document.getElementById('login-form');
const loginMsg = document.getElementById('login-msg');

function setMsg(text, err = true) {
  loginMsg.textContent = text;
  loginMsg.style.color = err ? '#d23f44' : 'green';
}

// Floating success message
function showFloatingMsg(text, color = 'green') {
  const div = document.createElement('div');
  div.textContent = text;
  div.style.position = 'fixed';
  div.style.bottom = '30px';
  div.style.right = '30px';
  div.style.background = color;
  div.style.color = 'white';
  div.style.padding = '10px 20px';
  div.style.borderRadius = '8px';
  div.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
  div.style.zIndex = '9999';
  div.style.fontSize = '15px';
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2500);
}

// Load programs dropdown
async function loadPrograms() {
  programSelect.innerHTML = '<option value="">Loading programs...</option>';
  const res = await getPrograms();
  console.log('Programs API response:', res);

  if (!res.ok || res.data.error) {
    const msg = res.data.message || res.data.error || res.data.raw || `HTTP ${res.status}`;
    setMsg(`Failed to load programs: ${msg}`);
    programSelect.innerHTML = '<option value="">Failed to load programs</option>';
    return;
  }

  const programs = Array.isArray(res.data.data) ? res.data.data : [];
  programSelect.innerHTML = '<option value="">Select program</option>';
  programs.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.program;
    programSelect.appendChild(opt);
  });
}

// Handle login submit
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  setMsg('');

  const program_id = programSelect.value;
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const device = document.getElementById('device').value || 'web';

  if (!program_id) return setMsg('Please select a program.');
  if (!username || !password) return setMsg('Please enter username and password.');

  setMsg('Logging in...', false);

  const res = await loginStudent(program_id, username, password, device);
  console.log('Login API response:', res);

  // handle unauthorized / invalid credentials
  const status = res.status || res?.data?.status || 0;
  if (status === 401 || status === 404) {
    return setMsg('Incorrect username or password.');
  }

  if (!res.ok || res.data?.error) {
    let msg = 'Login failed';
    if (res.data) {
      msg = res.data.message || res.data.error || res.data.raw || `HTTP ${status}`;
    }
    return setMsg(msg);
  }

  const token = res.data.token || res.data.access_token || res.data.jwt || null;
  if (!token) return setMsg('Login response did not include a token.');

  localStorage.setItem('puc_jwt', token);
  setMsg('Login successful!', false);
  showFloatingMsg('Login successful! 🎉');

  document.getElementById('login-section').classList.add('hidden');
  document.getElementById('dashboard-section').classList.remove('hidden');
  window.dispatchEvent(new Event('puc:token-set'));
});

// Initialize page
loadPrograms();

if (localStorage.getItem('puc_jwt')) {
  document.getElementById('login-section').classList.add('hidden');
  document.getElementById('dashboard-section').classList.remove('hidden');
  window.dispatchEvent(new Event('puc:token-set'));
}
