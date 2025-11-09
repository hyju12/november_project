'use client';

export default function Navbar() {
  return (
    <nav className="w-full bg-white px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-serif text-[#911A00]">
          <img src="/logo.svg" alt="logo" className="w-30" />
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors">
            희곡 DB
          </a>
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors">
            작가 DB
          </a>
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors">
            멤버십
          </a>
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors flex items-center gap-1">
            프로그램
            <img src="/arrow.svg" alt="arrow_down" className="w-6 h-6" />
          </a>
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors flex items-center gap-1">
            커뮤니티
            <img src="/arrow.svg" alt="arrow_down" className="w-6 h-6" />
          </a>
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors">
            인스크립트
          </a>
          <a href="#" className="text-[#6D6D6D] hover:text-[#911A00] transition-colors">
            문의
          </a>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button className="hover:text-[#911A00] transition-colors">
            <img src="/alert.svg" alt="alert" className="w-6 h-6" />
          </button>
          <button className="hover:text-[#911A00] transition-colors">
            <img src="/mail.svg" alt="mail" className="w-6 h-6" />
          </button>
          <button className="hover:text-[#911A00] transition-colors">
            <img src="/profile.svg" alt="profile" className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}

