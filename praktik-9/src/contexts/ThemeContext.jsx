import React, { createContext, useState } from 'react';

// 1. Buat Context (Nilai default bisa diabaikan jika ada Provider)
export const ThemeContext = createContext(null);

// 2. Buat Provider Component
export function ThemeProvider({ children }) {
    // Definisikan state yang akan dibagikan ke seluruh aplikasi
    const [theme, setTheme] = useState('light'); 

    // Objek nilai yang akan disediakan
    const contextValue = {
        theme,
        setTheme 
    };

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
}