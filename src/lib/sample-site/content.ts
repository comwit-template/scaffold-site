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
  { label: '설치', image: photo(`${place}-during`) },
  { label: '해체 뒤', image: photo(`${place}-after`) },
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
    line: '건물 높이에 맞춰 층마다 비계를 세웁니다',
    wide: { image: heroPhoto('hero-wide', 1536, 1024), front: heroPhoto('hero-wide-front', 1536, 1024) },
    tall: { image: heroPhoto('hero-tall', 1024, 1536), front: heroPhoto('hero-tall-front', 1024, 1536) },
  },
  scaffold: {
    // 층 높이 3m, 벽에서 비계 바깥까지 0.9m 로 어림한다. 업체의 기준에 맞게 관리자에서 고친다.
    floorHeight: 3,
    gap: 0.9,
    limit: { width: 40, depth: 30, floors: 10 },
    start: { width: 12, depth: 9, floors: 5, cover: false },
    note: '어림한 면적이에요. 가격은 현장을 보고 정해요.',
  },
  services: [
    {
      title: '시스템비계',
      body: '기둥과 가로대, 발판의 크기가 정해져 있어 칸이 고르게 섭니다. 층마다 발판과 난간, 오르내리는 계단이 함께 들어갑니다.',
      image: photo('kind-system'),
      uses: ['외벽 도장', '외장재 교체', '4층 넘는 건물'],
    },
    {
      title: '강관비계',
      body: '파이프를 현장에서 하나씩 조여 세웁니다. 골목이 좁거나 건물 모양이 반듯하지 않은 곳에도 맞출 수 있습니다.',
      image: photo('kind-pipe'),
      uses: ['좁은 골목', '꺾인 벽', '낮은 건물'],
    },
    {
      title: '이동식 틀비계',
      body: '바퀴를 달아 옮겨 가며 씁니다. 작업할 때는 바퀴를 잠그고 받침대를 펴서 바닥에 고정합니다.',
      image: photo('kind-mobile'),
      uses: ['천장 등 교체', '실내 도장', '간판 작업'],
    },
    {
      title: '내부 작업 발판',
      body: '높은 천장 바로 아래에 넓은 발판을 깝니다. 여러 사람이 함께 움직일 수 있고 바닥은 판을 대어 보호합니다.',
      image: photo('kind-inside'),
      uses: ['공장 천장', '로비와 강당', '배관 작업'],
    },
    {
      title: '가림막',
      body: '비계 바깥에 천막을 둘러 먼지와 떨어지는 것을 막습니다. 길에 닿는 아래쪽에는 단단한 울타리를 세웁니다.',
      image: photo('kind-cover'),
      uses: ['길가 건물', '먼지 나는 공사', '이웃과 가까운 집'],
    },
  ],
  check: {
    title: 'Before we build',
    items: [
      { title: '건물 앞 길', body: '인도나 도로에 기둥이 내려오면 점용 허가가 필요한지 먼저 알아봐요.' },
      { title: '가까운 전선', body: '건물 옆을 지나는 전선이 있으면 거리를 재고 보호할 방법을 정해요.' },
      { title: '기둥이 설 바닥', body: '흙이나 경사진 바닥에는 받침을 넓게 깔아야 해서 자리를 살펴요.' },
      { title: '옆 건물과의 틈', body: '틈이 좁으면 발판 폭과 비계 종류가 달라져요.' },
    ],
  },
  contact: {
    title: 'Talk to us',
    body: '현장 지역과 층수만 알려 주세요.',
    image: photo('close'),
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/shop */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'shop',
    title: '외벽을 새로 한 4층 상가',
    area: '서울 마포구',
    space: '소형 상가',
    kind: '시스템비계',
    size: 570,
    days: 28,
    summary:
      '1층 가게가 문을 여는 동안 공사해야 했습니다. 가게 앞은 기둥 사이를 비워 손님이 드나들게 하고, 헌 타일을 떼는 쪽부터 층마다 발판을 채웠습니다.',
    building: { width: 11, depth: 9, floors: 4, cover: false },
    photos: stages('shop'),
    published: true,
  },
  {
    id: 'villa',
    title: '빗물 자국을 지운 벽돌 빌라',
    area: '서울 은평구',
    space: '빌라',
    kind: '시스템비계',
    size: 660,
    days: 18,
    summary:
      '주차하는 자리에 기둥이 서지 않게 간격을 다시 잡았습니다. 벽돌을 씻고 띠를 칠하는 동안 창문을 열 수 있게 벽에서 거리를 두고 세웠습니다.',
    building: { width: 14, depth: 10, floors: 4, cover: false },
    photos: stages('villa'),
    published: true,
  },
  {
    id: 'school',
    title: '방학에 맞춰 칠한 학교 외벽',
    area: '경기 부천시',
    space: '학교',
    kind: '시스템비계',
    size: 1000,
    days: 24,
    summary:
      '방학이 시작한 다음 날 자재를 들이고 개학 전에 모두 걷었습니다. 긴 벽을 따라 같은 간격으로 세워서 칠하는 사람이 끊기지 않고 옆으로 움직였습니다.',
    building: { width: 40, depth: 12, floors: 3, cover: false },
    photos: stages('school'),
    published: true,
  },
  {
    id: 'factory',
    title: '천장을 바꾼 공장 안 발판',
    area: '인천 남동구',
    space: '공장 내부',
    kind: '내부 작업 발판',
    size: 320,
    days: 12,
    summary:
      '기계를 뺀 자리에 기둥을 고르게 세우고 천장 바로 아래에 발판을 한 장처럼 이었습니다. 녹슨 천장판과 등을 한 번에 바꿀 수 있었습니다.',
    building: null,
    photos: stages('factory'),
    published: true,
  },
  {
    id: 'church',
    title: '지붕을 다시 덮은 작은 교회',
    area: '경기 양평군',
    space: '교회',
    kind: '시스템비계',
    size: 430,
    days: 16,
    summary:
      '가파른 지붕 끝에 맞춰 발판과 난간을 두고, 종탑은 꼭대기까지 따로 감았습니다. 잔디가 눌리지 않게 기둥 아래에는 넓은 받침을 깔았습니다.',
    building: { width: 12, depth: 20, floors: 2, cover: false },
    photos: stages('church'),
    published: true,
  },
]
