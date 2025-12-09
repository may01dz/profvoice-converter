import React, { ReactNode } from 'react';
import { Beaker, GraduationCap } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-academic-600 p-2 rounded-lg text-white">
              <Beaker size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">محول صوت الأستاذ</h1>
              <p className="text-xs text-gray-500">للأغراض الأكاديمية والتعليمية</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-academic-800">
             <GraduationCap size={20} />
             <span className="text-sm font-semibold">قسم الكيمياء</span>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="bg-white border-t py-6 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>تم التطوير بواسطة Google Gemini API</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;