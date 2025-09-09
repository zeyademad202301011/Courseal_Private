// Frontend utility to clear all authentication state
export const clearAllAuthData = () => {
  console.log('🗑️ Clearing all authentication data...');
  
  // Clear localStorage
  const keysToRemove = [
    'auth_token',
    'user',
    'auth-storage',
    'theme-storage',
    'user-preferences',
    'course-progress',
    'favorites',
    'messages'
  ];
  
  keysToRemove.forEach(key => {
    if (localStorage.getItem(key)) {
      localStorage.removeItem(key);
      console.log(`   ✅ Removed ${key} from localStorage`);
    }
  });
  
  // Clear sessionStorage
  sessionStorage.clear();
  console.log('   ✅ Cleared sessionStorage');
  
  // Clear any cookies (if any)
  document.cookie.split(";").forEach(cookie => {
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
  });
  console.log('   ✅ Cleared cookies');
  
  console.log('✨ All frontend authentication data cleared!');
};

// Function to clear all data and reload
export const clearAllDataAndReload = () => {
  clearAllAuthData();
  
  // Show confirmation
  if (confirm('All data will be cleared and the page will reload. Continue?')) {
    window.location.reload();
  }
};

// Make it available globally for debugging
if (typeof window !== 'undefined') {
  (window as any).clearAllAuthData = clearAllAuthData;
  (window as any).clearAllDataAndReload = clearAllDataAndReload;
}



