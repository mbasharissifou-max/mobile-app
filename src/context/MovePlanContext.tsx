import React, { createContext, useContext, ReactNode } from 'react';

interface MovePlanContextType {
  userName: string;
  from: string;
  to: string;
  moveDate: string;
}

const MovePlanContext = createContext<MovePlanContextType | undefined>(undefined);

export const MovePlanProvider = ({ children }: { children: ReactNode }) => {
  // In production, this comes from your auth/onboarding API response
  const value: MovePlanContextType = {
    userName: "Bashar",
    from: "Chicago",
    to: "Texas",
    moveDate: "Aug 15",
  };

  return <MovePlanContext.Provider value={value}>{children}</MovePlanContext.Provider>;
};

export const useMovePlan = () => {
  const context = useContext(MovePlanContext);
  if (!context) throw new Error("useMovePlan must be used within MovePlanProvider");
  return context;
};