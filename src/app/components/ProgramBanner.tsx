'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import Image from 'next/image';

export default function ProgramBanner() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadBannerImage = async () => {
      try {
        const { data, error } = await supabase.storage
          .from('programs')
          .getPublicUrl('banners.png');

        if (error) {
          setError('이미지를 불러올 수 없습니다.');
          setLoading(false);
          return;
        }

        setImageUrl(data.publicUrl);
        setLoading(false);
      } catch (err) {
        setError('이미지를 불러올 수 없습니다.');
        setLoading(false);
      }
    };

    loadBannerImage();
  }, []);

  return (
    <section className="w-full px-30 py-20">
      <div className="max-w-7xl mx-auto">
        <div className='flex items-center justify-between'>
            <div className="mb-6">
            <h2 className="text-3xl font-bold text-[#911A00] mb-2">
                지금 신청할 수 있는 프로그램
            </h2>
            <p className="text-gray-600">
                인스크립트 프로그램에 참여하세요
            </p>
            </div>
            <h2 className="text-[80px] font-bold text-[#F4E4D6] mb-2">
                Programme
            </h2>
        </div>

        <div className="relative bg-gray-200 overflow-hidden">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <p className="text-gray-500">로딩 중...</p>
            </div>
          )}
          
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <p className="text-red-500">{error}</p>
            </div>
          )}

          {imageUrl && !loading && !error && (
            <img
              src={imageUrl}
              alt="Program Banner"
              className="w-full h-full object-cover"
            />
          )}

          {/* Coming Soon Text */}
          <div className="absolute bottom-4 left-4 text-white text-sm">
            coming soon
          </div>

          {/* Pagination */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white text-sm">
            <button className="hover:text-[#8B4513] transition-colors">←</button>
            <span>1 / 3</span>
            <button className="hover:text-[#8B4513] transition-colors">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

