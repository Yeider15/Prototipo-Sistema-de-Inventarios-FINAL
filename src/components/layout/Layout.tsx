import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  currentView: string;
  onViewChange: (view: string) => void;
  children: ReactNode;
}

export function Layout({ currentView, onViewChange, children }: LayoutProps) {
  return (
    <div className="flex h-screen bg-[#F9FAFB]">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
