'use client';

import { useEffect, useState, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';

interface Memo {
  id: string;
  title: string;
  content: string;
  username: string;
  date: string;
  author?: string;
  work_title?: string;
  likes?: number;
  comments?: number;
}

interface MemoListProps {
  searchQuery?: string;
}

export default function MemoList({ searchQuery = '' }: MemoListProps) {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const fetchMemos = async () => {
      try {
        setLoading(true);
        setError(null);

        // Supabase 연결 확인
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        
        if (!supabaseUrl || !supabaseKey) {
          setError('Supabase 설정이 필요합니다. .env.local 파일을 확인하세요.');
          setLoading(false);
          return;
        }

        let query = supabase.from('memos').select('*');

        // 검색어가 있으면 필터링
        if (searchQuery.trim()) {
          query = query.or(`title.ilike.%${searchQuery}%,content.ilike.%${searchQuery}%`);
        }

        const queryPromise = query.order('date', { ascending: false });
        
        // 타임아웃 설정 (10초)
        const timeoutId = setTimeout(() => {
          setError('요청 시간이 초과되었습니다. Supabase 연결을 확인하세요.');
          setLoading(false);
        }, 10000);

        const { data, error: fetchError } = await queryPromise;
        
        clearTimeout(timeoutId);

        if (fetchError) {
          console.error('Supabase 에러:', fetchError);
          setError(`메모를 불러올 수 없습니다: ${fetchError.message || '알 수 없는 오류'}`);
          setLoading(false);
          return;
        }

        setMemos(data || []);
        setLoading(false);
      } catch (err: any) {
        console.error('에러 발생:', err);
        setError(`메모를 불러올 수 없습니다: ${err.message || '알 수 없는 오류'}`);
        setLoading(false);
      }
    };

    fetchMemos();
  }, [searchQuery]);

  // 자동 슬라이드 애니메이션
  useEffect(() => {
    if (!scrollContainerRef.current || memos.length === 0) return;

    const container = scrollContainerRef.current;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // 픽셀 단위 스크롤 속도

    const animate = () => {
      scrollPosition += scrollSpeed;
      
      if (scrollPosition >= container.scrollWidth - container.clientWidth) {
        scrollPosition = 0; // 끝에 도달하면 처음으로
      }

      container.scrollLeft = scrollPosition;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [memos]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return '오늘';
    if (diffDays === 1) return '어제';
    return `${diffDays}일 전`;
  };

  if (loading) {
    return (
      <section className="w-full bg-white">
        <div className="w-full">
          <div className="bg-[#8A2E1A] px-10 relative overflow-hidden flex items-center" style={{ height: '304px' }}>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">지금 뜨는 메모</h2>
              <p className="text-sm text-white/90">다른 유저가 남기고 간 메모를 발견해보세요</p>
            </div>
          </div>
          <div className="bg-white p-8 text-center">
            <p className="text-gray-500 mb-2">로딩 중...</p>
            <p className="text-xs text-gray-400">
              Supabase 연결 확인 중... 테이블이 없거나 RLS 정책 문제일 수 있습니다.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full bg-white">
        <div className="w-full">
          <div className="bg-[#8A2E1A] px-10 relative overflow-hidden flex items-center" style={{ height: '304px' }}>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">지금 뜨는 메모</h2>
              <p className="text-sm text-white/90">다른 유저가 남기고 간 메모를 발견해보세요</p>
            </div>
          </div>
          <div className="bg-white p-8 text-center">
            <p className="text-red-500 mb-2 font-semibold">{error}</p>
            <div className="text-xs text-gray-600 mt-4 space-y-1">
              <p>확인 사항:</p>
              <p>1. Supabase 대시보드에서 'memos' 테이블이 생성되었는지 확인</p>
              <p>2. RLS 정책이 올바르게 설정되었는지 확인</p>
              <p>3. 브라우저 콘솔(F12)에서 자세한 에러 메시지 확인</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (memos.length === 0) {
    return (
      <section className="w-full bg-white">
        <div className="w-full">
          <div className="bg-[#8A2E1A] px-10 relative overflow-hidden flex items-center" style={{ height: '304px' }}>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">지금 뜨는 메모</h2>
              <p className="text-sm text-white/90">다른 유저가 남기고 간 메모를 발견해보세요</p>
            </div>
          </div>
          <div className="bg-white p-8 text-center">
            <p className="text-gray-500">메모가 없습니다.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white">
      <div className="w-full relative" style={{ height: '608px' }}>
        <div className="h-1/2 bg-[#8A2E1A] px-30 py-20 relative overflow-hidden flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">지금 뜨는 메모</h2>
            <p className="text-sm text-white/90">다른 유저가 남기고 간 메모를 발견해보세요</p>
          </div>
          <div className="text-6xl font-serif font-bold text-[#CC4B2F]">
            Memo
          </div>
        </div>
        <div className='h-1/2 bg-[#F8F1EA]'></div>
        <div className='absolute top-[35%] bottom-[-120px] left-1/2 -translate-x-1/2 w-full max-w-[1920px]'>
         <div
          ref={scrollContainerRef}
          className="overflow-x-auto scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <div className="inline-flex gap-4 py-4" style={{ width: 'max-content' }}>
            {memos.map((memo, index) => (
              <div
                key={memo.id}
                className="w-96 h-[380px] bg-white rounded-none p-6 shadow-none flex-shrink-0 flex flex-col"
                style={{ 
                  minHeight: 'auto'
                }}
              >
                <div className="flex items-center justify-start mb-2 gap-2">
                  <span className="text-xs text-[#666]">{memo.username}</span>
                  <span className="text-xs text-[#666]">{formatDate(memo.date)}</span>
                </div>
                
                <div className="mb-3 flex-grow">
                  {memo.title && (
                    <h3 className="text-base font-bold text-[#911A00] mb-2">{memo.title}</h3>
                  )}
                  <p 
                    className="text-sm text-[#333]" 
                    style={{ 
                      lineHeight: '1.4',
                      fontSize: '14px',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {memo.content}
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <img src="/like.svg" alt="like"/>
                      <span className="text-xs text-[#666]">{memo.likes || 0}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <img src="/chat.svg" alt="chat"/>
                      <span className="text-xs text-[#666]">{memo.comments || 0}</span>
                    </div>
                  </div>
                  
                  {(memo.author || memo.work_title) && (
                    <div className="text-right">
                      {memo.author && (
                        <p className="text-sm text-[#333] mb-0.5">{memo.author}</p>
                      )}
                      {memo.work_title && (
                        <p className="text-xs text-[#911A00]">{memo.work_title}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            </div>
            </div>
        </div>
      </div>
    </section>
  );
}

