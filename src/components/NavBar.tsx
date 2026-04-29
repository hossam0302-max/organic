import React from 'react';

const NavBar: React.FC = () => {
  const navItems = [
    { label: 'دليل الخدمات الإلكترونية', active: true },
    { label: 'منشآتي', active: false },
    { label: 'إدارة التفاوض', active: false },
    { label: 'الأخبار والأحداث', active: false },
    { label: 'عن نما', active: false },
    { label: 'الأسئلة الشائعة', active: false },
    { label: 'تواصل معنا', active: false },
  ];

  return (
    <header className="nema-header shadow-md" style={{ backgroundColor: '#1c2b3a' }}>
      <div className="flex items-center justify-between px-6 py-3 max-w-screen-xl mx-auto">
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              {/* NEMA Logo SVG */}
              <svg width="80" height="40" viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="35" fontSize="28" fontWeight="bold" fill="#2ecc71" fontFamily="Tajawal, Arial">نما</text>
                <rect x="55" y="5" width="2" height="35" fill="#4a7c59" opacity="0.5"/>
                <text x="62" y="22" fontSize="10" fill="#ffffff" fontFamily="Tajawal, Arial">وزارة البيئة</text>
                <text x="62" y="34" fontSize="10" fill="#ffffff" fontFamily="Tajawal, Arial">والمياه والزراعة</text>
              </svg>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item, index) => (
            <button
              key={index}
              className={`px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
                item.active
                  ? 'bg-green-600 text-white font-medium'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 cursor-pointer hover:bg-white/20 transition">
            <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-white text-sm font-medium hidden md:block">أحمد محمد العمري</span>
            <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>

          <div className="flex items-center gap-1 text-xs text-gray-400">
            <button className="hover:text-white transition-colors">العربية</button>
            <span>|</span>
            <button className="hover:text-white transition-colors">EN</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
