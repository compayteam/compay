import { create } from 'zustand';

interface SidebarState {
  isExpanded: boolean;
  toggleSidebar: () => void;
  setExpanded: (expanded: boolean) => void;
}

/**
 * 사이드바 확장/축소 상태 관리 스토어
 */
export const useSidebarStore = create<SidebarState>((set) => ({
  isExpanded: false, // 기본적으로 축소된 상태 (Slim)
  
  toggleSidebar: () => set((state) => ({ isExpanded: !state.isExpanded })),
  
  setExpanded: (expanded: boolean) => set({ isExpanded: expanded }),
}));
