import { getAuth } from './api.js';


const infoEl = document.getElementById('student-info');
const logoutBtn = document.getElementById('logout-btn');

async function renderProfile() {
  const token = localStorage.getItem('puc_jwt');
  if (!token) {
    infoEl.innerHTML = `<em class="info-msg">No token found. Please login.</em>`;
    return;
  }

  infoEl.innerHTML = `<div class="loading">Loading profile...</div>`;

  try {
    const res = await getAuth(token);
    console.log('Auth API response:', JSON.stringify(res, null, 2)); 
    const user = res.data?.student || res.data?.user || res.data?.data || res.data || {};
    console.log('User object:', JSON.stringify(user, null, 2));
    console.log(user)
    if (!user || Object.keys(user).length === 0) {
      infoEl.innerHTML = `<div class="error-msg">No profile data found.</div>`;
      return;
    }

    const profileFields = [
      { label: 'Name', value: user[0].name },
      { label: 'Program', value: user[0].degreefullname },
      { label: 'Session', value: user[0].admit_session  },
      { label: 'ID', value: user[0].roll },
      { label: 'Email', value: user[0].email_address},
    ];

    infoEl.innerHTML = `
      <div class="profile-card">
        ${profileFields.map(f => `
          <div class="profile-row">
            <span class="profile-label">${f.label}:</span>
            <span class="profile-value">${f.value}</span>
          </div>
        `).join('')}
      </div>
    `;
  } catch (err) {
    console.error('Error fetching profile:', err);
    infoEl.innerHTML = `<div class="error-msg">Error fetching profile. Check console.</div>`;
  }
}

// Logout functionality
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('puc_jwt');
  document.getElementById('dashboard-section').classList.add('hidden');
  document.getElementById('login-section').classList.remove('hidden');
  infoEl.innerHTML = '';
});

// Auto-render if token exists
window.addEventListener('puc:token-set', renderProfile);
if (localStorage.getItem('puc_jwt')) renderProfile();
