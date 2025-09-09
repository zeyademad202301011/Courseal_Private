import React from 'react';
import { useAuthStore } from '@/stores/authStore';
import { debugAuthentication } from '@/utils/authDebug';
import { clearAllDataAndReload } from '@/utils/clearAllData';

const AuthDebugPanel: React.FC = () => {
  const { user, isAuthenticated, token } = useAuthStore();
  
  const tokenFromStorage = localStorage.getItem('auth_token');
  const userFromStorage = localStorage.getItem('user');
  
  const runFullDebug = () => {
    debugAuthentication();
  };
  
  const clearAuth = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    localStorage.removeItem('auth-storage');
    window.location.reload();
  };
  
  const createTestAccount = async () => {
    try {
      const testUser = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'student'
      };
      
      const response = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testUser),
      });
      
      const data = await response.json();
      console.log('Test account created:', data);
      
      if (response.ok) {
        // Auto-login with the test account
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.reload();
      }
    } catch (error) {
      console.error('Error creating test account:', error);
    }
  };
  
  return (
    <div className="fixed top-0 right-0 bg-yellow-100 border border-yellow-300 p-4 m-4 rounded-lg shadow-lg z-50 max-w-md">
      <h3 className="font-bold text-sm mb-2">🔧 Auth Debug Panel</h3>
      
      <div className="space-y-2 text-xs">
        <div>
          <strong>Store State:</strong>
          <div>Authenticated: {isAuthenticated ? '✅' : '❌'}</div>
          <div>User: {user ? `${user.name} (${user.role})` : 'None'}</div>
          <div>Token: {token ? '✅' : '❌'}</div>
        </div>
        
        <div>
          <strong>LocalStorage:</strong>
          <div>Token: {tokenFromStorage ? '✅' : '❌'}</div>
          <div>User: {userFromStorage ? '✅' : '❌'}</div>
        </div>
        
        {tokenFromStorage && (
          <div>
            <strong>Token Format:</strong>
            <div className="break-all text-xs">
              {tokenFromStorage.substring(0, 50)}...
            </div>
            <div>Has | separator: {tokenFromStorage.includes('|') ? '✅' : '❌'}</div>
          </div>
        )}
        
        <div className="flex gap-2 mt-2">
          <button 
            onClick={runFullDebug}
            className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
          >
            Full Debug
          </button>
          <button 
            onClick={clearAuth}
            className="px-2 py-1 bg-orange-500 text-white rounded text-xs"
          >
            Clear Auth
          </button>
        </div>
        
        {!isAuthenticated && (
          <div className="mt-2">
            <button 
              onClick={createTestAccount}
              className="w-full px-2 py-1 bg-green-600 text-white rounded text-xs font-bold"
            >
              🧪 Create Test Account
            </button>
          </div>
        )}
        
        <div className="border-t border-yellow-400 pt-2 mt-2">
          <button 
            onClick={clearAllData}
            className="w-full px-2 py-1 bg-red-600 text-white rounded text-xs font-bold"
          >
            🗑️ CLEAR ALL DATA
          </button>
        </div>
        
        <div className="text-xs text-gray-600 mt-2">
          Check console for detailed debug info
        </div>
      </div>
    </div>
  );
};

export default AuthDebugPanel;
