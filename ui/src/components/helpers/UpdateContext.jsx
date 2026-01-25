import { createContext, useContext, useState } from "react";

const UpdateContext = createContext();

export const UpdateProvider = ({children}) => {
    const [update, callUpdate] = useState(false);

        return (
            <UpdateContext value={{update, callUpdate}} >
                {children}
            </UpdateContext>
        );
};

export function useUpdate() {
    return useContext(UpdateContext);
};