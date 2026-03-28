"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebarStore } from "@/shared/store/use-sidebar-store";

interface SidebarClientProps {
  initialName: string;
  initialEmail: string;
}

/**
 * 어드민 사이드바 클라이언트 컴포넌트
 * 애니메이션 및 상태 핸들링 담당
 */
export const SidebarClient = ({
  initialName,
  initialEmail,
}: SidebarClientProps) => {
  const pathname = usePathname();
  const { isExpanded, toggleSidebar } = useSidebarStore();

  const navItems = [
    {
      name: "대시보드",
      href: "/dashboard",
      activeIcon: "/admin-icon/dashboard/active/dashboardActiveIcon.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/dashboardIcon.svg",
    },
    {
      name: "결제 내역",
      href: "/payments",
      activeIcon: "/admin-icon/dashboard/active/ticketActiveIcon.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/ticketIcon.svg",
    },
    {
      name: "사원 관리",
      href: "/members",
      activeIcon: "/admin-icon/dashboard/active/employeeActiveIcon.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/employeeIcon.svg",
    },
    {
      name: "부서별 한도 관리",
      href: "/department-policy",
      activeIcon: "/admin-icon/dashboard/active/briefcaseIconActive.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/briefcaseIcon.svg",
    },
    {
      name: "영수증 관리",
      href: "/receipts",
      activeIcon: "/admin-icon/dashboard/active/receiptActiveIcon.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/receiptIcon.svg",
    },
    {
      name: "이상 결제 로그",
      href: "/fds-logs",
      activeIcon: "/admin-icon/dashboard/active/fdsActiveIcon.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/fdsIcon.svg",
    },
    {
      name: "정산 관리",
      href: "/settlements",
      activeIcon: "/admin-icon/dashboard/active/calendarActiveIcon.svg",
      inactiveIcon: "/admin-icon/dashboard/inactive/calendarIcon.svg",
    },
  ];

  const handleLogout = async () => {
    try {
      // @ts-ignore - apiClient may be imported from @/shared/lib/apiClient
      const { apiClient } = await import("@/shared/lib/apiClient");
      // @ts-ignore
      const { useAuthStore } = await import("@/shared/store/auth-store");

      await apiClient.post("/api/v1/admin/auth/logout");
      useAuthStore.getState().clearAuth();
      window.location.href = "/login";
    } catch (e) {
      console.error("Logout request failed", e);
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-100 flex flex-col transition-transform md:transition-all duration-300 z-50 ${
        isExpanded ? "w-64 max-md:w-64 translate-x-0" : "w-20 max-md:-translate-x-full md:translate-x-0"
      }`}
    >
      <div
        className={`flex flex-col h-full py-6 ${isExpanded ? "px-4 items-start" : "px-2 items-center"}`}
      >
        {/* Logo Toggle */}
        <button
          onClick={toggleSidebar}
          className={`mb-10 hover:opacity-80 transition-all focus:outline-none flex items-center w-full ${isExpanded ? "px-2" : "justify-center"}`}
        >
          <div className={`relative flex items-center justify-center shrink-0 transition-all duration-300 ${isExpanded ? "w-50 h-14" : "w-10 h-10"}`}>
            <Image
              src={isExpanded ? "/logo/nameLogo.svg" : "/logo/logo.svg"}
              alt="Logo"
              fill
              priority
              className="object-contain"
            />
          </div>
        </button>

        {/* Navigation */}
        <nav className="flex flex-col gap-3 w-full items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center rounded-2xl transition-all group overflow-hidden w-full ${
                  isExpanded ? "px-4 py-3 gap-4" : "justify-center py-3"
                } ${
                  isActive
                    ? "bg-blue-50 text-primary"
                    : "text-gray-400 hover:bg-gray-50"
                }`}
              >
                <div className="shrink-0 flex items-center justify-center w-6 h-6">
                  <Image
                    src={isActive ? item.activeIcon : item.inactiveIcon}
                    alt={item.name}
                    width={22}
                    height={22}
                    className="transition-transform group-hover:scale-110"
                  />
                </div>
                {isExpanded && (
                  <span className="font-bold text-[15px] whitespace-nowrap opacity-100 animate-in fade-in duration-300">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Profile & Logout */}
        <div className="mt-auto w-full flex flex-col items-center gap-4 pt-4 border-t border-gray-50">
          {/* Static Avatar */}
          <div
            className={`flex items-center gap-3 w-full ${isExpanded ? "px-2" : "justify-center"}`}
          >
            <div className="w-12 h-12 shrink-0 flex items-center justify-center overflow-hidden">
              <Image
                src="/admin-icon/dashboard/userIcon.svg"
                alt="User Profile"
                width={40}
                height={40}
                className="opacity-70 object-contain translate-y-1"
              />
            </div>
            {isExpanded && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold text-gray-900 line-clamp-1">
                  {initialName}
                </p>
                <p className="text-xs text-gray-400 font-medium line-clamp-1 truncate">
                  {initialEmail}
                </p>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className={`flex items-center gap-4 hover:bg-red-50 rounded-2xl transition-all group overflow-hidden w-full h-12 ${
              isExpanded ? "px-4" : "justify-center"
            }`}
            title="로그아웃"
          >
            <div className="shrink-0 flex items-center justify-center w-6 h-6">
              <Image
                src="/admin-icon/dashboard/logoutIcon.svg"
                alt="Logout"
                width={24}
                height={24}
                className="transition-transform group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
            </div>
            {isExpanded && (
              <span className="font-bold text-[15px] text-gray-500 group-hover:text-red-600 whitespace-nowrap">
                로그아웃
              </span>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
