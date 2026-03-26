import type { Merchant } from "../types/pos";

const now = new Date().toISOString();

export const merchants: Merchant[] = [
  {
    id: 16419,
    name: "이마트 은평점",
    category: "NORMAL",
    mccCode: "CG-4fa85f6425ad1d3",
    address: "서울시 은평구 은평로 111",
    ownerName: "장마트",
    receipts: [
      { id: "16419-01", datetime: now, items: [{ name: "신선식품", price: 35000 }, { name: "생수", price: 5000 }] }
    ]
  },
  {
    id: 16420,
    name: "롯데마트 강변점",
    category: "NORMAL",
    mccCode: "CG-4fa85f6425ad1d3",
    address: "서울시 광진구 광나루로 56길 85",
    ownerName: "박롯데",
    receipts: [
      { id: "16420-01", datetime: now, items: [{ name: "가공식품", price: 42000 }] }
    ]
  },
  {
    id: 16421,
    name: "코스트코",
    category: "NORMAL",
    mccCode: "CG-4fa85f6425ad1d3",
    address: "서울시 서초구 양재동 217",
    ownerName: "정코스트",
    receipts: [
      { id: "16421-01", datetime: now, items: [{ name: "창고형멤버십상품", price: 156000 }] }
    ]
  },
  {
    id: 16434,
    name: "스타벅스 서울역점",
    category: "NORMAL",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 중구 한강대로 405",
    ownerName: "김벅스",
    receipts: [
      { id: "16434-01", datetime: now, items: [{ name: "카페라떼", price: 5000 }] }
    ]
  },
  {
    id: 16435,
    name: "버거킹 신촌점",
    category: "NORMAL",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 서대문구 신촌로 99",
    ownerName: "박와퍼",
    receipts: [
      { id: "16435-01", datetime: now, items: [{ name: "와퍼세트", price: 9500 }] }
    ]
  },
  {
    id: 16436,
    name: "24시 아이스크림 할인점",
    category: "NORMAL",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 관악구 남부순환로 123",
    ownerName: "이빙과",
    receipts: [
      { id: "16436-01", datetime: now, items: [{ name: "콘아이스크림", price: 1200 }] }
    ]
  },
  {
    id: 39151,
    name: "코스트코",
    category: "NORMAL",
    mccCode: "CG-4fa85f6425ad1d3",
    address: "경기도 광명시 일직로 40",
    ownerName: "최코스트",
    receipts: [
      { id: "39151-01", datetime: now, items: [{ name: "대용량피자", price: 18500 }] }
    ]
  },
  {
    id: 39152,
    name: "빽다방 한밭대점",
    category: "NORMAL",
    mccCode: "CG-9ca85f66311a23d",
    address: "대전광역시 유성구 학하서로 123",
    ownerName: "백종원",
    receipts: [
      { id: "39152-01", datetime: now, items: [{ name: "앗메리카노", price: 2000 }] }
    ]
  },
  {
    id: 39153,
    name: "고급 주점 (룸싸롱)",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 강남구 언주로 123",
    ownerName: "홍술집",
    receipts: [
      { id: "39153-01", datetime: now, items: [{ name: "고급양주", price: 1500000 }] }
    ]
  },
  {
    id: 39154,
    name: "빠(스탠드)",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 마포구 신촌로 45",
    ownerName: "김스탠",
    receipts: [
      { id: "39154-01", datetime: now, items: [{ name: "칵테일", price: 250000 }] }
    ]
  },
  {
    id: 39155,
    name: "클럽(나이트클럽)",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 강남구 도산대로 77",
    ownerName: "이클럽",
    receipts: [
      { id: "39155-01", datetime: now, items: [{ name: "샴페인셋트", price: 3000000 }] }
    ]
  },
  {
    id: 39156,
    name: "외국인전용유흥음식점",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "인천광역시 중구 운서로 1",
    ownerName: "박유흥",
    receipts: [
      { id: "39156-01", datetime: now, items: [{ name: "유흥주점비용", price: 800000 }] }
    ]
  },
  {
    id: 39157,
    name: "생맥주집",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 송파구 백제고분로 12",
    ownerName: "한맥주",
    receipts: [
      { id: "39157-01", datetime: now, items: [{ name: "생맥주10000cc", price: 120000 }] }
    ]
  },
  {
    id: 39158,
    name: "기타유흥주점",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 영등포구 경인로 88",
    ownerName: "유기타",
    receipts: [
      { id: "39158-01", datetime: now, items: [{ name: "주점계산", price: 450000 }] }
    ]
  },
  {
    id: 39159,
    name: "단란주점",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 성동구 성수동 2가 311",
    ownerName: "강단란",
    receipts: [
      { id: "39159-01", datetime: now, items: [{ name: "단란노래비", price: 200000 }] }
    ]
  },
  {
    id: 39160,
    name: "서양식주점",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 강남구 선릉로 123",
    ownerName: "박와인",
    receipts: [
      { id: "39160-01", datetime: now, items: [{ name: "와인플래터", price: 350000 }] }
    ]
  },
  {
    id: 39161,
    name: "토속주점",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 서초구 서초동 123",
    ownerName: "이민속",
    receipts: [
      { id: "39161-01", datetime: now, items: [{ name: "전모듬", price: 150000 }] }
    ]
  },
  {
    id: 39162,
    name: "소주방",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 마포구 독막로 12",
    ownerName: "소주방",
    receipts: [
      { id: "39162-01", datetime: now, items: [{ name: "소주10병셋트", price: 100000 }] }
    ]
  },
  {
    id: 39163,
    name: "홀덤펍",
    category: "FDS",
    mccCode: "CG-9ca85f66311a23d",
    address: "서울시 동작구 노량진로 123",
    ownerName: "안홀덤",
    receipts: [
      { id: "39163-01", datetime: now, items: [{ name: "홀덤게임참가비", price: 500000 }] }
    ]
  }
];
