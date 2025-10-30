import React, { createContext, useState } from 'react';
export const AuthContext = createContext()

const Context = ({children}) => {
    const [toggle, setToggle] = useState(false)
    const info = {
        toggle,
        setToggle
    }
    return <AuthContext value={info}>
        {children}
    </AuthContext>
};

export default Context;