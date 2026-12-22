// Sign In With OASIS Avatar: this site's OIDC client (public, PKCE). The client must be registered in OASIS DNA
// (OASIS.Security.Oidc.Clients) with this exact redirect URI and the oasis_api scope. No secret belongs here.
export const SSO = { clientId: 'sovereigntrust', redirectUri: location.origin + '/sso-callback.html', scope: 'openid profile email oasis_api' };
