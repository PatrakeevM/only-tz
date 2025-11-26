export interface Event {
  year: string;
  title: string;
  content: string;
}

export interface Stage {
  yearStart: number;
  yearEnd: number;
  events: Event[];
}

export const stagesData: Stage[] = [
  {
    yearStart: 2015,
    yearEnd: 2017,
    events: [
      {
        year: "2015",
        title: "13 сентября",
        content:
          "13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды",
      },
      {
        year: "2016",
        title: "Телескоп «Хаббл»",
        content:
          "Телескоп «Хаббл» обнаружил самую удаленную из всех обнаруженных галактик, получившую обозначение GN-z11",
      },
      {
        year: "2017",
        title: "Компания Tesla",
        content:
          "Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi",
      },
    ],
  },
  {
    yearStart: 2018,
    yearEnd: 2020,
    events: [
      {
        year: "2018",
        title: "Событие 1",
        content: "Описание события 1 для 2018 года",
      },
      {
        year: "2019",
        title: "Событие 2",
        content: "Описание события 2 для 2019 года",
      },
      {
        year: "2020",
        title: "Событие 3",
        content: "Описание события 3 для 2020 года",
      },
    ],
  },
  {
    yearStart: 2021,
    yearEnd: 2022,
    events: [
      {
        year: "2021",
        title: "Событие 1",
        content: "Описание события 1 для 2021 года",
      },
      {
        year: "2022",
        title: "Событие 2",
        content: "Описание события 2 для 2022 года",
      },
    ],
  },
  {
    yearStart: 2023,
    yearEnd: 2025,
    events: [
      {
        year: "2023",
        title: "Событие 1",
        content: "Описание события 1 для 2023 года",
      },
      {
        year: "2024",
        title: "Событие 2",
        content: "Описание события 2 для 2024 года",
      },
      {
        year: "2025",
        title: "Событие 3",
        content: "Описание события 3 для 2025 года",
      },
    ],
  },
  {
    yearStart: 2026,
    yearEnd: 2027,
    events: [
      {
        year: "2026",
        title: "Событие 1",
        content: "Описание события 1 для 2026 года",
      },
      {
        year: "2027",
        title: "Событие 2",
        content: "Описание события 2 для 2027 года",
      },
    ],
  },
  {
    yearStart: 2028,
    yearEnd: 2030,
    events: [
      {
        year: "2028",
        title: "Событие 1",
        content: "Описание события 1 для 2028 года",
      },
      {
        year: "2029",
        title: "Событие 2",
        content: "Описание события 2 для 2029 года",
      },
      {
        year: "2030",
        title: "Событие 3",
        content: "Описание события 3 для 2030 года",
      },
    ],
  },
];

