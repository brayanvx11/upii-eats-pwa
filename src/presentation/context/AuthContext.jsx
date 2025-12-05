import { createContext, useContext, useState, useEffect } from 'react';
import { FirebaseAuthRepository } from '../../infrastructure/repositories/FirebaseAuthRepository';
import { LoginUseCase } from '../../core/usecases/LoginUseCase';
import { RegisterUseCase } from '../../core/usecases/RegisterUseCase';
import { LogoutUseCase } from '../../core/usecases/LogoutUseCase';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize dependencies
    const authRepository = new FirebaseAuthRepository();
    const loginUseCase = new LoginUseCase(authRepository);
    const registerUseCase = new RegisterUseCase(authRepository);
    const logoutUseCase = new LogoutUseCase(authRepository);

    useEffect(() => {
        const initAuth = async () => {
            const currentUser = await authRepository.getCurrentUser();
            setUser(currentUser);
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = async (email, password) => {
        const user = await loginUseCase.execute(email, password);
        setUser(user);
        return user;
    };

    const register = async (email, password, name, role) => {
        const user = await registerUseCase.execute(email, password, name, role);
        setUser(user);
        return user;
    };

    const logout = async () => {
        await logoutUseCase.execute();
        setUser(null);
    };

    const updateUserProfile = async (data) => {
        if (!user) return;
        const repo = new FirebaseAuthRepository();
        await repo.updateProfile(user.id, data);
        setUser(prev => ({ ...prev, ...data }));
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        updateUserProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
