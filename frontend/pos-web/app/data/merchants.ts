import type { Merchant } from "../types/pos";

export const merchants: Merchant[] = [
  {
    id: 1101,
    name: "달빛포차",
    category: "FDS",
    mccCode: "5813",
    address: "서울시 마포구 홍익로 12",
    ownerName: "김도윤",
    receipts: [
      {
        id: "fds-01",
        datetime: "2026-03-22T00:35:00+09:00",
        items: [
          { name: "소주", price: 5000 },
          { name: "감바스", price: 18000 },
        ],
      },
      {
        id: "fds-02",
        datetime: "2026-03-23T01:10:00+09:00",
        items: [
          { name: "맥주", price: 6000 },
          { name: "닭강정", price: 17000 },
        ],
      },
    ],
  },
  {
    id: 1102,
    name: "야시장주점",
    category: "FDS",
    mccCode: "5813",
    address: "서울시 종로구 수표로 55",
    ownerName: "이수민",
    receipts: [
      {
        id: "fds-03",
        datetime: "2026-03-21T23:50:00+09:00",
        items: [
          { name: "하이볼", price: 9000 },
          { name: "모둠꼬치", price: 22000 },
        ],
      },
      {
        id: "fds-04",
        datetime: "2026-03-20T00:20:00+09:00",
        items: [
          { name: "생맥주", price: 5500 },
          { name: "치즈볼", price: 12000 },
        ],
      },
    ],
  },
  {
    id: 1103,
    name: "심야막걸리",
    category: "FDS",
    mccCode: "5813",
    address: "서울시 강남구 봉은사로 102",
    ownerName: "박지우",
    receipts: [
      {
        id: "fds-05",
        datetime: "2026-03-19T00:48:00+09:00",
        items: [
          { name: "막걸리", price: 8000 },
          { name: "파전", price: 16000 },
        ],
      },
      {
        id: "fds-06",
        datetime: "2026-03-18T01:05:00+09:00",
        items: [
          { name: "동동주", price: 9000 },
          { name: "해물파전", price: 19000 },
        ],
      },
    ],
  },
  {
    id: 1104,
    name: "밤샘호프",
    category: "FDS",
    mccCode: "5813",
    address: "서울시 성동구 왕십리로 20",
    ownerName: "정하은",
    receipts: [
      {
        id: "fds-07",
        datetime: "2026-03-23T02:15:00+09:00",
        items: [
          { name: "흑맥주", price: 7000 },
          { name: "치킨", price: 21000 },
        ],
      },
      {
        id: "fds-08",
        datetime: "2026-03-22T00:05:00+09:00",
        items: [
          { name: "라거", price: 6500 },
          { name: "감자튀김", price: 11000 },
        ],
      },
    ],
  },
  {
    id: 1105,
    name: "새벽포장마차",
    category: "FDS",
    mccCode: "5813",
    address: "서울시 용산구 한강대로 40",
    ownerName: "최민재",
    receipts: [
      {
        id: "fds-09",
        datetime: "2026-03-17T00:12:00+09:00",
        items: [
          { name: "소맥", price: 7000 },
          { name: "오뎅탕", price: 15000 },
        ],
      },
      {
        id: "fds-10",
        datetime: "2026-03-16T01:30:00+09:00",
        items: [
          { name: "맥주", price: 6000 },
          { name: "계란말이", price: 13000 },
        ],
      },
    ],
  },
  {
    id: 2101,
    name: "장터국밥",
    category: "NORMAL",
    mccCode: "5812",
    address: "서울시 중구 퇴계로 18",
    ownerName: "한지훈",
    receipts: [
      {
        id: "nor-01",
        datetime: "2026-03-22T12:10:00+09:00",
        items: [
          { name: "국밥", price: 9000 },
          { name: "공기밥", price: 1000 },
        ],
      },
      {
        id: "nor-02",
        datetime: "2026-03-22T12:45:00+09:00",
        items: [
          { name: "순대국밥", price: 10000 },
        ],
      },
      {
        id: "nor-03",
        datetime: "2026-03-23T13:05:00+09:00",
        items: [
          { name: "돼지국밥", price: 9500 },
          { name: "김치", price: 0 },
        ],
      },
      {
        id: "nor-04",
        datetime: "2026-03-23T13:40:00+09:00",
        items: [
          { name: "내장국밥", price: 11000 },
        ],
      },
    ],
  },
  {
    id: 2102,
    name: "시장식당",
    category: "NORMAL",
    mccCode: "5812",
    address: "서울시 서대문구 통일로 199",
    ownerName: "김예린",
    receipts: [
      {
        id: "nor-05",
        datetime: "2026-03-21T11:40:00+09:00",
        items: [
          { name: "제육볶음", price: 9500 },
          { name: "공기밥", price: 1000 },
        ],
      },
      {
        id: "nor-06",
        datetime: "2026-03-21T12:20:00+09:00",
        items: [
          { name: "된장찌개", price: 8500 },
        ],
      },
      {
        id: "nor-07",
        datetime: "2026-03-22T12:05:00+09:00",
        items: [
          { name: "김치찌개", price: 9000 },
          { name: "계란말이", price: 6000 },
        ],
      },
      {
        id: "nor-08",
        datetime: "2026-03-22T13:15:00+09:00",
        items: [
          { name: "불고기백반", price: 11000 },
        ],
      },
    ],
  },
  {
    id: 2103,
    name: "한강분식",
    category: "NORMAL",
    mccCode: "5812",
    address: "서울시 영등포구 여의나루로 77",
    ownerName: "오세진",
    receipts: [
      {
        id: "nor-09",
        datetime: "2026-03-20T12:05:00+09:00",
        items: [
          { name: "떡볶이", price: 4500 },
          { name: "순대", price: 5000 },
        ],
      },
      {
        id: "nor-10",
        datetime: "2026-03-20T12:30:00+09:00",
        items: [
          { name: "김밥", price: 3500 },
          { name: "어묵", price: 3000 },
        ],
      },
      {
        id: "nor-11",
        datetime: "2026-03-21T11:55:00+09:00",
        items: [
          { name: "라면", price: 4500 },
          { name: "주먹밥", price: 3000 },
        ],
      },
      {
        id: "nor-12",
        datetime: "2026-03-21T13:10:00+09:00",
        items: [
          { name: "우동", price: 5000 },
        ],
      },
    ],
  },
  {
    id: 2104,
    name: "바른백반",
    category: "NORMAL",
    mccCode: "5812",
    address: "서울시 송파구 올림픽로 120",
    ownerName: "정유나",
    receipts: [
      {
        id: "nor-13",
        datetime: "2026-03-22T11:50:00+09:00",
        items: [
          { name: "불백", price: 10500 },
          { name: "미소된장국", price: 0 },
        ],
      },
      {
        id: "nor-14",
        datetime: "2026-03-22T12:35:00+09:00",
        items: [
          { name: "고등어구이", price: 11000 },
        ],
      },
      {
        id: "nor-15",
        datetime: "2026-03-23T12:20:00+09:00",
        items: [
          { name: "오징어볶음", price: 10000 },
          { name: "공기밥", price: 1000 },
        ],
      },
      {
        id: "nor-16",
        datetime: "2026-03-23T13:00:00+09:00",
        items: [
          { name: "닭갈비", price: 11500 },
        ],
      },
    ],
  },
  {
    id: 2105,
    name: "오늘한끼",
    category: "NORMAL",
    mccCode: "5812",
    address: "서울시 강서구 마곡중앙로 33",
    ownerName: "문하린",
    receipts: [
      {
        id: "nor-17",
        datetime: "2026-03-19T12:15:00+09:00",
        items: [
          { name: "돈까스", price: 9800 },
          { name: "샐러드", price: 4000 },
        ],
      },
      {
        id: "nor-18",
        datetime: "2026-03-19T12:50:00+09:00",
        items: [
          { name: "카레라이스", price: 9000 },
        ],
      },
      {
        id: "nor-19",
        datetime: "2026-03-20T12:25:00+09:00",
        items: [
          { name: "비빔밥", price: 9500 },
          { name: "된장국", price: 0 },
        ],
      },
      {
        id: "nor-20",
        datetime: "2026-03-20T13:05:00+09:00",
        items: [
          { name: "육개장", price: 10000 },
        ],
      },
    ],
  },
];
