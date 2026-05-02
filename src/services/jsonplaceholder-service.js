const API_BASE_URL = "https://jsonplaceholder.typicode.com";

async function fetchJson(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
  }

  return response.json();
}

function withLimit(items, limit) {
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

exports.getPosts = async ({ limit } = {}) => {
  const posts = await fetchJson("/posts");
  return withLimit(posts, limit);
};

exports.getPostsByUser = async (userId, { limit } = {}) => {
  const posts = await fetchJson(`/posts?userId=${userId}`);
  return withLimit(posts, limit);
};

exports.getUsers = async ({ limit } = {}) => {
  const users = await fetchJson("/users");
  return withLimit(users, limit);
};

exports.getUserById = async (userId) => {
  return fetchJson(`/users/${userId}`);
};
