// Utility function to reset authentication state
export const resetAuthState = () => {
  console.log('🔄 Resetting authentication state...');
  
  // Clear localStorage
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user');
  localStorage.removeItem('auth-storage');
  
  // Clear sessionStorage
  sessionStorage.removeItem('auth_token');
  sessionStorage.removeItem('user');
  
  // Reload the page to reset all state
  window.location.reload();
};

// Function to check if authentication is in a bad state
export const isAuthStateCorrupted = () => {
  const token = localStorage.getItem('auth_token');
  const user = localStorage.getItem('user');
  
  // If we have a token but no user, or vice versa, state is corrupted
  return (token && !user) || (!token && user);
};

// Auto-fix corrupted auth state
export const autoFixAuthState = () => {
  if (isAuthStateCorrupted()) {
    console.log('⚠️ Detected corrupted auth state, fixing...');
    resetAuthState();
  }
};



