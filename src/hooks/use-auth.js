// src/hooks/use-auth.js

import { useContext } from 'react';
import { AuthContext } from 'src/contexts/auth-context';

// Create a custom hook to use the AuthContext
export const useAuth = () => useContext(AuthContext);