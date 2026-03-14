// GitHub API service

const BASE_URL = 'https://api.github.com';

const headers = {
  'Accept': 'application/vnd.github.v3+json',
};

export async function fetchUserProfile(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`, { headers });
  if (response.status === 404) {
    throw new Error(`User "${username}" not found on GitHub.`);
  }
  if (response.status === 403) {
    throw new Error('API rate limit exceeded. Please wait a few minutes and try again.');
  }
  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export async function fetchUserRepos(username) {
  const allRepos = [];
  let page = 1;
  const perPage = 100;

  while (true) {
    const response = await fetch(
      `${BASE_URL}/users/${username}/repos?per_page=${perPage}&page=${page}&sort=pushed`,
      { headers }
    );
    if (response.status === 403) {
      throw new Error('API rate limit exceeded. Please wait a few minutes and try again.');
    }
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }
    const repos = await response.json();
    allRepos.push(...repos);
    if (repos.length < perPage) break;
    page++;
    if (page > 5) break; // safety cap at 500 repos
  }

  return allRepos;
}

export function aggregateLanguages(repos) {
  const langCount = {};
  for (const repo of repos) {
    if (repo.language) {
      langCount[repo.language] = (langCount[repo.language] || 0) + 1;
    }
  }
  // Sort by count descending
  return Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .reduce((acc, [lang, count]) => {
      acc[lang] = count;
      return acc;
    }, {});
}

export function getTopRepo(repos) {
  if (!repos || repos.length === 0) return null;
  return [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
}

export function getSortedRepos(repos) {
  return [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count);
}
