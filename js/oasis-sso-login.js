import { defineSigninButton } from '/js/oasis-avatar-sso.js';
import { SSO } from '/js/oasis-sso-config.js';
defineSigninButton();
const b = document.getElementById('oasisSso');
b.setAttribute('client-id', SSO.clientId); b.setAttribute('redirect-uri', SSO.redirectUri); b.setAttribute('scope', SSO.scope); b.setAttribute('scope', SSO.scope);
const next = new URLSearchParams(location.search).get('next'); if (next) sessionStorage.setItem('st_next', next);
