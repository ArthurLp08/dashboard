"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Building2,
  Package,
  ShoppingCart,
  Truck,
  Users,
  DollarSign,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const items = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      href: "/",
    },
    {
      title: "Filiais",
      icon: Building2,
      href: "/filiais",
    },
    {
      title: "Estoque",
      icon: Package,
      href: "/estoque",
    },
    {
      title: "Pedidos",
      icon: ShoppingCart,
      href: "/pedidos",
    },
    {
      title: "Fornecedores",
      icon: Truck,
      href: "/fornecedores",
    },
    {
      title: "Funcionários",
      icon: Users,
      href: "/funcionarios",
    },
    {
      title: "Financeiro",
      icon: DollarSign,
      href: "/financeiro",
    },
  ];

  return (
    <div className="w-64 h-screen bg-[#020611] text-white p-4 border-r border-[#1E2939]">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Gestora
      </h1>

      <ul className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          const isActive = pathname === item.href;

          return (
            <li key={item.title}>
              <Link
                href={item.href}
                className={`
                  flex items-center gap-3 p-4 rounded-2xl
                  transition-all duration-200 group
                  
                  ${
                    isActive
                      ? "bg-[#1458EE] text-white"
                      : "hover:bg-[#1458EE]"
                  }
                `}
              >
                <Icon
                  size={22}
                  className={`
                    ${
                      isActive
                        ? "text-white"
                        : "text-[#94A3B8] group-hover:text-white"
                    }
                  `}
                />

                <span className="font-medium">
                  {item.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}