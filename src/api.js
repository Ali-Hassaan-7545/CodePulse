const N8N_URL = "http://localhost:5678/webhook";

// LOGIN
export async function loginUser(username, password) {
  const res = await fetch(`${N8N_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return await res.json();
}

// DASHBOARD
export async function fetchDashboard(userId) {
  const res = await fetch(`${N8N_URL}/dashboard`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId }),
  });
  return await res.json();
}

// REVIEW CODE
export async function reviewCode({ user_id, repo_id, file_name, language, code }) {
  const res = await fetch(`${N8N_URL}/review-code`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, repo_id, file_name, language, code }),
  });
  return await res.json();
}

// TRACK ACTIVITY
export async function trackActivityAPI(userId, action = "file_opened") {
  await fetch(`${N8N_URL}/activity`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, action }),
  });
}

// GITHUB IMPORT
export async function importGitHubRepo(repoUrl) {
  const res = await fetch(`${N8N_URL}/github-import`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ repo_url: repoUrl }),
  });

  if (!res.ok) {
    throw new Error(`Server error: ${res.status}`);
  }

  return await res.json();
}