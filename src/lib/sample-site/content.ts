import type { SiteContent, WorkInput } from '@/lib/site'
import type { ImageAsset } from '@/lib/image'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 업체 정보와 현장 기록은 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string): ImageAsset => ({
  url: `/site/${name}.webp`,
  width: 1448,
  height: 1086,
  thumb: `/site/${name}-s.webp`,
})
/** 첫 화면 사진. front 는 하늘을 뺀 그림이다(scripts/cut-sky.mjs). */
const heroPhoto = (name: string, width: number, height: number): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
const stages = (place: string) => [
  { label: '설치 전', image: photo(`${place}-before`) },
  { label: '설치 후', image: photo(`${place}-during`) },
  { label: '해체 후', image: photo(`${place}-after`) },
]

export const content: SiteContent = {
  company: {
    name: 'HIGHFRAME',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '경기도 ○○시 ○○로 00',
    area: '서울 · 경기 · 인천',
    hours: '평일 08:00 – 18:00',
    license: '',
  },
  hero: {
    headline: ['Frame', 'the sky'],
    line: '시스템비계·강관비계 설치 및 해체',
    wide: { image: heroPhoto('hero-wide', 1536, 1024), front: heroPhoto('hero-wide-front', 1536, 1024) },
    tall: { image: heroPhoto('hero-tall', 1024, 1536), front: heroPhoto('hero-tall-front', 1024, 1536) },
  },
  scaffold: {
    // 층 높이 3m, 벽에서 비계 바깥까지 0.9m 로 어림한다. 업체의 기준에 맞게 관리자에서 고친다.
    floorHeight: 3,
    gap: 0.9,
    limit: { width: 40, depth: 30, floors: 10 },
    start: { width: 12, depth: 9, floors: 5, cover: false },
    note: '견적은 현장 확인 후 산정합니다.',
  },
  services: [
    {
      title: '시스템비계',
      body: '외벽 도장이나 외장재 교체처럼 여러 층에 걸친 작업에 씁니다. 규격 자재를 조립해 층마다 발판과 난간을 설치하고 계단을 연결합니다.',
      image: photo('kind-system'),
      uses: ['외벽 도장', '외장재 교체', '5층 이상 건물'],
    },
    {
      title: '강관비계',
      body: '골목이 좁거나 외벽이 꺾인 곳에 씁니다. 현장에서 강관을 연결해 건물 모양과 작업 공간에 맞춥니다.',
      image: photo('kind-pipe'),
      uses: ['좁은 골목', '꺾인 벽', '낮은 건물'],
    },
    {
      title: '이동식 틀비계',
      body: '천장 조명 교체처럼 작업 위치를 자주 옮길 때 씁니다. 작업할 때는 바퀴를 잠그고 받침대를 펴서 바닥에 고정합니다.',
      image: photo('kind-mobile'),
      uses: ['천장 조명 교체', '실내 도장', '간판 작업'],
    },
    {
      title: '내부 작업 발판',
      body: '공장이나 강당의 천장·배관 공사에 씁니다. 여러 사람이 함께 작업할 수 있도록 천장 아래에 넓은 발판을 설치하고 바닥은 보호판으로 덮습니다.',
      image: photo('kind-inside'),
      uses: ['공장 천장', '로비와 강당', '배관 작업'],
    },
    {
      title: '가림막',
      body: '먼지나 낙하물이 주변으로 퍼지는 것을 줄이기 위해 비계 바깥을 천막으로 감쌉니다. 보행로와 맞닿은 구간에는 울타리를 설치합니다.',
      image: photo('kind-cover'),
      uses: ['길가 건물', '먼지 나는 공사', '이웃과 가까운 집'],
    },
  ],
  check: {
    title: 'Before we build',
    items: [
      { title: '보도·도로 점용', body: '비계 기둥이 보도나 도로를 차지할 경우 점용 허가가 필요한지 확인합니다.' },
      { title: '주변 전선', body: '전선과 비계 사이의 거리를 재고 보호 방법을 검토합니다.' },
      { title: '지반 상태', body: '흙바닥이나 경사지에서는 기둥 받침을 놓을 공간을 확인합니다.' },
      { title: '건물 사이 간격', body: '옆 건물과의 간격에 맞춰 발판 폭과 비계 종류를 정합니다.' },
    ],
  },
  contact: {
    title: 'Talk to us',
    body: '비계 종류가 고민이라면 현장 위치와 층수부터 말씀해 주세요.',
    image: photo('close'),
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/shop */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'shop',
    title: '4층 상가 외벽 공사',
    area: '서울 마포구',
    space: '소형 상가',
    kind: '시스템비계',
    size: 570,
    days: 28,
    summary:
      '1층 매장이 영업을 이어가는 동안 출입구 앞에는 손님이 오갈 통로를 확보합니다. 타일을 철거할 구간부터 층별로 발판을 설치합니다.',
    building: { width: 11, depth: 9, floors: 4, cover: false },
    photos: stages('shop'),
    published: true,
  },
  {
    id: 'villa',
    title: '벽돌 빌라 외벽 세척·도장',
    area: '서울 은평구',
    space: '빌라',
    kind: '시스템비계',
    size: 660,
    days: 18,
    summary:
      '주차 공간을 피해 기둥 위치를 정합니다. 벽돌을 세척하고 띠를 칠하는 동안 창문을 열 수 있도록 외벽과 비계 사이에 여유를 둡니다.',
    building: { width: 14, depth: 10, floors: 4, cover: false },
    photos: stages('villa'),
    published: true,
  },
  {
    id: 'school',
    title: '방학 중 학교 외벽 도장',
    area: '경기 부천시',
    space: '학교',
    kind: '시스템비계',
    size: 1000,
    days: 24,
    summary:
      '방학 시작 다음 날부터 개학 전까지 자재 반입과 비계 설치·해체 일정을 잡습니다. 긴 외벽을 따라 발판을 연결해 작업자가 옆으로 이동하며 칠할 수 있도록 합니다.',
    building: { width: 40, depth: 12, floors: 3, cover: false },
    photos: stages('school'),
    published: true,
  },
  {
    id: 'factory',
    title: '공장 천장재·조명 교체',
    area: '인천 남동구',
    space: '공장 내부',
    kind: '내부 작업 발판',
    size: 320,
    days: 12,
    summary:
      '기계를 옮긴 자리에 기둥을 세우고 천장 아래에 넓은 작업 발판을 연결합니다. 같은 발판에서 천장재와 조명을 함께 교체할 수 있습니다.',
    building: null,
    photos: stages('factory'),
    published: true,
  },
  {
    id: 'church',
    title: '교회 지붕 교체와 종탑 작업',
    area: '경기 양평군',
    space: '교회',
    kind: '시스템비계',
    size: 430,
    days: 16,
    summary:
      '경사진 지붕 끝에 맞춰 발판과 난간을 설치하고 종탑에는 별도로 비계를 세웁니다. 잔디를 보호하기 위해 기둥 아래에는 넓은 받침을 놓습니다.',
    building: { width: 12, depth: 20, floors: 2, cover: false },
    photos: stages('church'),
    published: true,
  },
]
