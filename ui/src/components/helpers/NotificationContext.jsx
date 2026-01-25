import { createContext, useContext, useState } from "react";

const NotificationContext = createContext(); 

export const NotificationProvider = ({children}) => {
    const [notification, setNotification] = useState([]);

    return (
        <NotificationContext value={{notification, setNotification}}>
            {children}
        </NotificationContext>
    );
};

export function useNotification() {
    return useContext(NotificationContext);
};