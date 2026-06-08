const axios = require('axios');

// Simple in-memory cache (15 min)
const cache = new Map();
const TTL = 15 * 60 * 1000;

exports.activity = async (req, res, next) => {
  try {
    const { user } = req.params;
    const cached = cache.get(user);
    if (cached && Date.now() - cached.at < TTL) return res.json(cached.data);

    const headers = process.env.GITHUB_TOKEN
      ? { Authorization: `token ${process.env.GITHUB_TOKEN}` } : {};

    const [profile, repos, events] = await Promise.all([
      axios.get(`https://api.github.com/users/${user}`, { headers }),
      axios.get(`https://api.github.com/users/${user}/repos?per_page=6&sort=updated`, { headers }),
      axios.get(`https://api.github.com/users/${user}/events/public?per_page=10`, { headers }),
    ]);

    const data = {
      profile: {
        login:       profile.data.login,
        name:        profile.data.name,
        avatar:      profile.data.avatar_url,
        bio:         profile.data.bio,
        followers:   profile.data.followers,
        following:   profile.data.following,
        publicRepos: profile.data.public_repos,
        url:         profile.data.html_url,
      },
      repos: repos.data.map(r => ({
        name: r.name, description: r.description, url: r.html_url,
        stars: r.stargazers_count, forks: r.forks_count, language: r.language,
        updated: r.updated_at,
      })),
      events: events.data.slice(0, 8).map(e => ({
        type: e.type, repo: e.repo?.name, at: e.created_at,
      })),
    };

    cache.set(user, { at: Date.now(), data });
    res.json(data);
  } catch (err) {
    if (err.response?.status === 404) return res.status(404).json({ message: 'GitHub user not found' });
    next(err);
  }
};
