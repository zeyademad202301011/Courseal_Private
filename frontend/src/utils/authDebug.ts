// Enhanced authentication debugging utility
export const debugAuthentication = async () => {
  console.log('🔍 Starting authentication debug...');
  
  const token = localStorage.getItem('auth_token');
  const user = localStorage.getItem('user');
  
  console.log('📱 Local Storage:');
  console.log('  Token:', token ? 'Present' : 'Missing');
  console.log('  User:', user ? 'Present' : 'Missing');
  
  if (token) {
    console.log('🔑 Token Format:');
    console.log('  Length:', token.length);
    console.log('  Has separator:', token.includes('|'));
    console.log('  Parts:', token.split('|').length);
    
    if (token.includes('|')) {
      const [id, plaintext] = token.split('|');
      console.log('  ID length:', id.length);
      console.log('  Plaintext length:', plaintext.length);
    }
  }
  
  if (user) {
    try {
      const userData = JSON.parse(user);
      console.log('👤 User Data:');
      console.log('  Name:', userData.name);
      console.log('  Email:', userData.email);
      console.log('  Role:', userData.role);
      console.log('  ID:', userData._id);
    } catch (error) {
      console.error('❌ Error parsing user data:', error);
    }
  }
  
  // Test authentication endpoints
  console.log('🧪 Testing authentication endpoints...');
  
  try {
    // Test /auth/debug-token
    const debugResponse = await fetch('/api/v1/auth/debug-token', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    console.log('🔍 Debug Token Response:', debugResponse.status);
    const debugData = await debugResponse.json();
    console.log('🔍 Debug Token Data:', debugData);
    
    if (debugResponse.ok) {
      console.log('✅ Token is valid!');
      
      // Test /auth/me
      const meResponse = await fetch('/api/v1/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      console.log('👤 Auth Me Response:', meResponse.status);
      const meData = await meResponse.json();
      console.log('👤 Auth Me Data:', meData);
      
      if (meResponse.ok) {
        console.log('✅ User authentication successful!');
        
        // Test enrollment endpoint
        const enrollResponse = await fetch('/api/v1/courses/68b8720a9b69c74a1a09baf1/enroll', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        
        console.log('📚 Enrollment Response:', enrollResponse.status);
        const enrollData = await enrollResponse.json();
        console.log('📚 Enrollment Data:', enrollData);
        
        if (enrollResponse.ok) {
          console.log('✅ Enrollment successful!');
        } else {
          console.log('❌ Enrollment failed:', enrollData);
        }
      } else {
        console.log('❌ User authentication failed:', meData);
      }
    } else {
      console.log('❌ Token validation failed:', debugData);
    }
  } catch (error) {
    console.error('❌ Network error during testing:', error);
  }
};

// Make it available globally for debugging
if (typeof window !== 'undefined') {
  (window as any).debugAuth = debugAuthentication;
}



