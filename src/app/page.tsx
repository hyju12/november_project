'use client';

import { useState } from 'react';
import Navbar from './components/Navbar';
import ProgramBanner from './components/ProgramBanner';
import MemoList from './components/MemoList';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    setSearchQuery(query || '');
  };

  return (
    <div className="min-h-screen bg-[#F8F1EA]">
      <Navbar />

      <img src="/hero.png" alt="hero" className="w-full h-full object-cover" />
      <div className="relative w-full bg-[#8A2E1A] overflow-hidden py-3">
      <div className="animate-marquee whitespace-nowrap text-[#DA8248] font-semibold text-2xl">
        ✦ A home for words and scripts. Spoken & Written, Together ✦ A home for words and scripts. Spoken & Written, Together ✦ A home for words and scripts. Spoken & Written, Together ✦
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>

      {/* Search Section */}
      <section className="w-full bg-[#F8F1EA] px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center">
            {/* Icon */}
            <div className="mb-6 text-[#911A00] text-5xl">
              <img src="/book.svg" alt="book" className="w-15" />
            </div>
            
            {/* Title */}
            <h2 className="text-3xl font-bold text-[#911A00] mb-8 text-center">
              오늘 찾아볼 희곡은 무엇인가요?
            </h2>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} className="w-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    name="search"
                    placeholder="#로맨스 #고전주의 #신화 #비극"
                    className="w-full px-4 py-3 border-b-2 border-[#911A00] bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B82E00] placeholder:text-[#B28B7A] placeholder:px-2"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#911A00] hover:text-[#B82E00] transition-colors"
                  >
                    <img src="/search.svg" alt="search" className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
            </form>
          </div>
        </div>
      </section>

      {/* Memo List Section */}
      <MemoList searchQuery={searchQuery} />

      {/* Program Banner Section */}
      <ProgramBanner />
    </div>
  );
}
