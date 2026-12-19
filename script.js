document.getElementById('y').textContent = new Date().getFullYear();
// Real GitHub numbers; stays "–" if the account or the network is unavailable.
const U = 'kibangejoseph-hub';
const set = (k, v) => document.querySelectorAll('[data-s="' + k + '"]').forEach(e => e.textContent = v);
(async () => {
  try {
    const u = await (await fetch('https://api.github.com/users/' + U)).json();
    if (u.message) return;
    set('followers', u.followers); set('following', u.following); set('repos', u.public_repos);
    const r = await (await fetch('https://api.github.com/users/' + U + '/repos?per_page=100')).json();
    set('stars', r.reduce((n, x) => n + x.stargazers_count, 0));
  } catch (e) { /* keep placeholders */ }
})();
