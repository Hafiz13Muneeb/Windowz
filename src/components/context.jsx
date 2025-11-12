import { createContext, useState } from "react";

export const CmdIsOpen = createContext({
  isOpen: false,
  setIsOpen: () => {}
});

export const AppProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <CmdIsOpen.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </CmdIsOpen.Provider>
  );
};