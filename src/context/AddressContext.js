import React, { createContext, useContext, useState } from 'react';
import { Home, Briefcase, MapPin } from 'lucide-react-native';

const AddressContext = createContext();

export const useAddresses = () => useContext(AddressContext);

export const AddressProvider = ({ children }) => {
    const [addresses, setAddresses] = useState([
        {
            id: '1',
            type: 'Home',
            iconName: 'Home',
            address: 'H-23, Block B, Green Park, New Delhi, 110016',
            details: 'House No: H-23, Floor: 2nd',
        },
        {
            id: '2',
            type: 'Office',
            iconName: 'Briefcase',
            address: 'DLF Cyber City, Tower B, Phase 3, Gurugram, 122002',
            details: 'Floor: 5th, Cabin: 502',
        },
    ]);

    const addAddress = (newAddress) => {
        setAddresses(prev => [...prev, { ...newAddress, id: Date.now().toString() }]);
    };

    const updateAddress = (id, updatedAddress) => {
        setAddresses(prev => prev.map(addr => addr.id === id ? { ...addr, ...updatedAddress } : addr));
    };

    const deleteAddress = (id) => {
        setAddresses(prev => prev.filter(addr => addr.id !== id));
    };

    return (
        <AddressContext.Provider value={{ addresses, addAddress, updateAddress, deleteAddress }}>
            {children}
        </AddressContext.Provider>
    );
};
