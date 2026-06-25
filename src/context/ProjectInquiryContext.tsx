import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface ProjectInquiryContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ProjectInquiryContext = createContext<ProjectInquiryContextType | undefined>(undefined);

export function ProjectInquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <ProjectInquiryContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </ProjectInquiryContext.Provider>
  );
}

export function useProjectInquiry() {
  const context = useContext(ProjectInquiryContext);
  if (context === undefined) {
    throw new Error('useProjectInquiry must be used within a ProjectInquiryProvider');
  }
  return context;
}
