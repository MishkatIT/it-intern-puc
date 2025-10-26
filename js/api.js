const BASE = 'http://puc.ac.bd:8016/api'; // or '/api' if proxy works

async function request(path, { method = 'GET', body = null, token = null } = {}) {
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (body) headers['Content-Type'] = 'application/json';

  try {
    const res = await fetch(`${BASE}/${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null,
      credentials: 'omit',
      redirect: 'manual' // prevent automatic redirect
    });

    const text = await res.text();
    let data;

    // Try parse JSON, fallback to text
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: 'Non-JSON response', raw: text };
    }

    if (!res.ok && !data.error) {
      data.error = `HTTP ${res.status}`;
    }

    return { ok: res.ok, status: res.status, data };

  } catch (err) {
    console.error(`Network error for ${path}:`, err);
    return { ok: false, status: 0, data: { error: 'Network error', details: err.message } };
  }
}

// Get all programs
export async function getPrograms() {
  return request('Basic/get_all_programs');
}

// Student login
export async function loginStudent(program_id, username, password, device = 'web') {
  return request('Auth/student_login', {
    method: 'POST',
    body: { program_id, username, password, device }
  });
}

// Get authenticated user info
export async function getAuth(token) {
  return request('Auth/get_auth', { method: 'GET', token });
}
