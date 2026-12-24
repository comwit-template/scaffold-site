/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 설치 종류, 현장 기록처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  nav: {
    services: '설치 종류',
    works: '현장 기록',
    contact: '견적 문의',
  },
  /** 구역마다 크게 쓰는 짧은 영어. 뜻은 아래에 한국어로 함께 적는다. */
  titles: {
    build: 'Build yours',
    services: 'Scaffolds',
    method: 'Rough area',
    works: 'On site',
    contact: 'Get a quote',
  },
  /** 현장 사진의 단계. 첫 장 위로 가운데 장이 올라오고, 마지막 장은 따로 본다. */
  stages: ['설치 전', '설치', '해체 뒤'],
  build: {
    width: '폭',
    depth: '깊이',
    floors: '층수',
    cover: '가림막',
    area: '설치 면적',
    lead: '건물 크기를 고르면 비계가 한 층씩 올라가요',
    invite: '우리 건물에 세워 보기',
    method: '면적은 이렇게 어림해요',
    check: '견적 전에 현장에서 봐요',
    ask: '이 크기로 문의',
    size: '건물 크기',
  },
  work: {
    kind: '설치 종류',
    space: '건물',
    size: '설치 면적',
    sizeUnit: 'm²',
    days: '세워 둔 기간',
  },
  form: {
    kind: { label: '어떤 비계가 필요하세요?', unknown: '잘 모르겠어요' },
    building: { label: '건물은 얼마나 큰가요?', unknown: '크기를 잘 몰라요' },
    space: {
      label: '어떤 건물이에요?',
      options: ['상가', '빌라·주택', '학교', '공장·창고', '교회', '그 밖'],
    },
    area: { label: '현장 지역', placeholder: '예: 서울 은평구' },
    date: { label: '세우는 날', unknown: '아직 안 정했어요' },
    period: {
      label: '세워 둘 기간',
      options: ['2주까지', '한 달쯤', '두 달쯤', '더 오래', '아직 몰라요'],
    },
    note: { label: '더 알려 줄 것', placeholder: '예: 건물 뒤쪽은 옆집과 1m 떨어져 있어요' },
    photos: {
      label: '현장 사진이나 도면',
      hint: '건물 전체와 바닥이 보이면 좋아요. 5장까지 넣을 수 있어요.',
    },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  license: {
    label: '구조물해체·비계공사업 등록번호',
    /** 견본에서만 보이는 자리표시. */
    empty: '(받은 뒤 적는 자리)',
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '연락처, 현장 지역, 건물 크기, 현장 사진'],
      ['쓰는 곳', '견적 상담과 현장 방문 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
