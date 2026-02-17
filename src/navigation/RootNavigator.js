import React from 'react';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

const RootNavigator = () => {
    const { isLoggedIn } = useAuth();

    return isLoggedIn ? <MainNavigator /> : <AuthNavigator />;
};

export default RootNavigator;
