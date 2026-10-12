import Cookies from "js-cookie";

/**
 * Decode JWT Token
 */
export const decodeToken = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

/**
 * Get current user from token in cookies
 */
export const getCurrentUser = () => {
  const token = Cookies.get("token");
  if (!token) return null;
  return decodeToken(token);
};

/**
 * Check if user is logged in
 */
export const isLoggedIn = () => {
  const token = Cookies.get("token");
  if (!token) return false;
  
  const decoded = decodeToken(token);
  if (!decoded) return false;
  
  // Check if token is expired
  const exp = decoded.exp;
  if (exp && Date.now() >= exp * 1000) {
    Cookies.remove("token");
    Cookies.remove("user");
    return false;
  }
  
  return true;
};

/**
 * Logout user
 */
export const logout = () => {
  Cookies.remove("token");
  Cookies.remove("user");
  window.location.href = "/auth";
};