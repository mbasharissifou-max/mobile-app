// src/shared/context/MovePlanContext.tsx
import React, { createContext, useContext, ReactNode } from 'react';
interface MovePlan { userName: string; from: string; to: string; moveDate: string; progress: number; }
const MovePlanContext = createContext<MovePlan | undefined>(undefined);
export const MovePlanProvider = ({ children }: { children: ReactNode }) => {
  const value: MovePlan = { userName: 'Bashar', from: 'Chicago', to: 'Texas', moveDate: 'Aug 15', progress: 40 };
  return <MovePlanContext.Provider value={value}>{children}</MovePlanContext.Provider>;
};
export const useMovePlan = (): MovePlan => { const ctx = useContext(MovePlanContext); if (!ctx) throw new Error('useMovePlan must be used within MovePlanProvider'); return ctx; };