import { Search, Bell, Copy } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 flex items-center justify-between  mx-6 p-6 w-max-screen bg-white z-30">
      {/* Search */}
      <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-[400px] border border-gray-300">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search for users, groups or settings"
          className="bg-transparent text-sm outline-none text-gray-700 placeholder:text-gray-400 w-full"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
          <Bell size={18} className="text-gray-700" />
        </button>
        
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-sm text-gray-800">
          <span className="font-medium">Agent Code:</span>
          <code className="font-mono text-blue-500 font-medium">0365o2j37742y3b38</code>
          <button className="hover:text-gray-900 transition-colors ml-1">
            <Copy size={16} className="text-gray-600 hover:text-gray-800" />
          </button>
        </div>
      </div>
    </header>
  );
}