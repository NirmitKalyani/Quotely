// Read token cookie, decode payload (no verification in client)
export function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

export function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export function isTokenExpired(token) {
  if (!token) return true;
  
  const payload = parseJwt(token);
  if (!payload || !payload.exp) return true;
  
  // Check if token is expired (exp is in seconds, Date.now() is in milliseconds)
  const currentTime = Date.now() / 1000;
  return payload.exp < currentTime;
}

export function getAuthInfo() {
  const token = getCookie('token');
  if (!token) return { isAuthed: false, role: null, payload: null };
  
  // Check if token is expired
  if (isTokenExpired(token)) {
    logoutClientOnly();
    return { isAuthed: false, role: null, payload: null, expired: true };
  }
  
  const payload = parseJwt(token);
  const role = payload?.role || payload?.user_role || payload?.user_role_id || null;
  return { isAuthed: !!payload, role, payload, token };
}

export function isAdmin() {
  const { role } = getAuthInfo();
  if (!role) return false;
  const r = String(role).toLowerCase();
  return r === 'admin' || r.includes('admin');
}

export function logoutClientOnly() {
  document.cookie = "token=; Max-Age=0; path=/; SameSite=Lax";
}

// Auto-check token expiry periodically
export function setupTokenExpiryCheck() {
  // Check every 30 seconds
  const interval = setInterval(() => {
    const token = getCookie('token');
    if (token && isTokenExpired(token)) {
      logoutClientOnly();
      // Reload page to trigger auth redirects
      window.location.reload();
    }
  }, 30000);
  
  return interval;
}

// Setup visibility change listener to check token when tab becomes active
export function setupVisibilityTokenCheck() {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      const token = getCookie('token');
      if (token && isTokenExpired(token)) {
        logoutClientOnly();
        window.location.reload();
      }
    }
  });
}