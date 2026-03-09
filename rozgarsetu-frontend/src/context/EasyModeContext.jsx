import { createContext, useContext, useState } from "react";

const EasyModeContext = createContext();

export function EasyModeProvider({ children }) {
  const [isEasyMode, setIsEasyMode] = useState(false);

  return (
    <EasyModeContext.Provider value={{ isEasyMode, setIsEasyMode }}>
      <div className={isEasyMode ? "text-xl" : ""}>
        {children}
      </div>
    </EasyModeContext.Provider>
  );
}

export const useEasyMode = () => useContext(EasyModeContext);
