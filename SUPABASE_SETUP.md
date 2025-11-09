# Supabase 설정 및 테스트 가이드

## 1단계: Supabase 프로젝트 생성

1. [Supabase](https://supabase.com)에 접속하여 계정 생성/로그인
2. "New Project" 클릭
3. 프로젝트 이름, 데이터베이스 비밀번호 설정
4. 프로젝트 생성 완료 대기 (약 2분)

## 2단계: 환경 변수 설정

1. Supabase 대시보드에서 **Settings** → **API** 이동
2. 다음 정보 확인:
   - **Project URL** (예: `https://xxxxx.supabase.co`)
   - **anon public** 키

3. 프로젝트 루트에 `.env.local` 파일 생성:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

⚠️ `.env.local` 파일은 Git에 커밋하지 마세요! (이미 .gitignore에 포함되어 있습니다)

## 3단계: 데이터베이스 테이블 생성

1. Supabase 대시보드에서 **SQL Editor** 이동
2. 아래 SQL 스크립트를 복사하여 실행:

```sql
-- memos 테이블 생성
CREATE TABLE memos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  username TEXT NOT NULL,
  date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  author TEXT,
  work_title TEXT,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (RLS) 활성화
ALTER TABLE memos ENABLE ROW LEVEL SECURITY;

-- 모든 사용자가 읽을 수 있도록 정책 설정
CREATE POLICY "Allow public read access" ON memos
  FOR SELECT USING (true);

-- 더미 데이터 삽입
INSERT INTO memos (title, content, username, author, work_title, likes, comments) VALUES
('세일즈맨의 죽음에 대한 생각', '러시아 마을을 배경으로 한 이 작품은 인간관계, 욕망, 갈등, 탐욕, 불안을 다루며 결국 공허함으로 끝난다.', 'user1', '아서 밀러', '『세일즈맨의 죽음』', 1, 0),
('갈라테아에 대한 감상', '신화에서 시작하여 인간의 존재와 사랑에 대해 질문하는 작품. 배우들의 숨결이 느껴진다.', 'user2', '게리 오언(Gary Owen)', '갈라테아', 0, 0),
('게리 오언에게', '갈라테아를 통해 인간의 본성과 사랑을 탐구해주셔서 감사합니다. 삶을 다시 돌아보게 되었습니다.', 'user3', '아서 밀러', '『세일즈맨의 죽음』', 0, 0),
('로맨스 장르의 매력', '로맨스 희곡은 인간의 감정을 가장 순수하게 표현하는 장르인 것 같습니다.', 'user4', NULL, NULL, 2, 1),
('고전주의의 아름다움', '고전주의 작품들은 시간이 지나도 변하지 않는 진리를 담고 있습니다.', 'user5', NULL, NULL, 3, 2),
('신화와 현대 희곡', '고대 신화를 현대적으로 재해석한 작품들이 특히 인상적입니다.', 'user6', NULL, NULL, 1, 0),
('비극의 카타르시스', '비극을 통해 우리는 자신의 감정을 정화하고 성장할 수 있습니다.', 'user7', NULL, NULL, 5, 3);
```

3. **Run** 버튼 클릭하여 실행

## 4단계: Storage 설정

1. Supabase 대시보드에서 **Storage** 이동
2. **Create a new bucket** 클릭
3. 버킷 이름: `programs`
4. **Public bucket** 체크 (이미지를 공개적으로 접근 가능하게)
5. **Create bucket** 클릭

6. `programs` 버킷 클릭 → **Upload file** 클릭
7. `banner.png` 이미지 업로드
   - 이미지가 없다면 임의의 이미지를 사용하거나, 나중에 추가해도 됩니다.

## 5단계: 개발 서버 실행 및 테스트

1. 터미널에서 개발 서버 실행:

```bash
npm run dev
```

2. 브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

3. 테스트 항목:

### ✅ Navbar 테스트
- 상단 네비게이션 바가 표시되는지 확인
- 메뉴 항목에 hover 효과가 작동하는지 확인

### ✅ 검색 기능 테스트
- 검색창에 "로맨스" 입력 → 검색 버튼 클릭
- 해시태그 클릭 (#로맨스, #고전주의 등)
- 검색 결과가 필터링되어 표시되는지 확인

### ✅ 메모 카드 섹션 테스트
- "지금 뜨는 메모" 섹션이 표시되는지 확인
- 메모 카드들이 자동으로 슬라이드되는지 확인
- 카드에 title, content, username, date가 표시되는지 확인
- author, work_title이 있는 경우 표시되는지 확인

### ✅ 프로그램 배너 테스트
- "지금 신청할 수 있는 프로그램" 섹션이 표시되는지 확인
- 배너 이미지가 로드되는지 확인 (또는 에러 메시지 확인)
- "coming soon" 텍스트와 페이지네이션(1/3)이 표시되는지 확인

## 문제 해결

### 메모가 표시되지 않는 경우
- Supabase 대시보드 → **Table Editor** → `memos` 테이블에서 데이터 확인
- RLS 정책이 올바르게 설정되었는지 확인
- 브라우저 콘솔에서 에러 메시지 확인

### 이미지가 표시되지 않는 경우
- Storage 버킷이 `public`으로 설정되었는지 확인
- 파일 이름이 정확히 `banner.png`인지 확인
- Supabase 대시보드 → **Storage** → `programs` 버킷에서 파일 확인

### 환경 변수 오류
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 환경 변수 이름이 정확한지 확인 (`NEXT_PUBLIC_` 접두사 필수)
- 개발 서버를 재시작했는지 확인 (환경 변수 변경 후 반드시 재시작 필요)

## 추가 테스트 데이터

더 많은 테스트 데이터가 필요하다면 SQL Editor에서 실행:

```sql
INSERT INTO memos (title, content, username, author, work_title, likes, comments) VALUES
('추가 테스트 메모 1', '이것은 테스트 메모입니다.', 'testuser1', '테스트 작가', '테스트 작품', 10, 5),
('추가 테스트 메모 2', '검색 기능을 테스트하기 위한 메모입니다.', 'testuser2', NULL, NULL, 3, 1);
```

