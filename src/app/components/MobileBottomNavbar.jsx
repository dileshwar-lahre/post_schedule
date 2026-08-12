'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiPlusCircle, FiMessageSquare, FiSettings } from 'react-icons/fi';

export default function MobileBottomNavbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: FiHome },
    { name: 'AI Post', href: '/ai-post', icon: FiPlusCircle },
    { name: 'AI Comments', href: '/ai-comments', icon: FiMessageSquare },
    { name: 'Settings', href: '/settings', icon: FiSettings },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#121212]/90 backdrop-blur-xl border-t border-gray-800/80 px-4 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'text-blue-400 bg-blue-500/10 scale-105' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Icon size={22} className={isActive ? 'text-blue-400' : 'text-gray-400'} />
              <span className="text-[10px] font-medium mt-1">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}