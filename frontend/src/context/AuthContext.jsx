import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if logged in
    axios.get('/api/auth/me')
      .then(res => {
        setUser(res.data);
        // Level 3: Subscribe to Push if user exists
        if (res.data) subscribeToPush(); 
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const subscribeToPush = async () => {
    if (!('serviceWorker' in navigator)) return;
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: "YOUR_VAPID_PUBLIC_KEY_FROM_BACKEND_ENV" // Replace this!
    });
    await axios.post('/api/push/subscribe', sub);
  };

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    setUser(res.data);
    subscribeToPush();
  };

  const register = async (username, email, password) => {
    const res = await axios.post('/api/auth/register', { username, email, password });
    setUser(res.data);
    subscribeToPush();
  };

  const logout = async () => {
    await axios.post('/api/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);