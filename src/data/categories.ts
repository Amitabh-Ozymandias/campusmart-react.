export type Category = {
  id: string;
  name: string;
  image: string;
};


export const CATEGORIES = [
  {
    id: "stationery",
    name: "Stationery",
    image: require("@/assets/category/stationery.png"),
    backgroundColor: "#CCFBF1",
  },
  {
    id: "snacks",
    name: "Snacks",
    image: require("@/assets/category/snacks.png"),
    backgroundColor: "#FFEDD5",
  },
  {
    id: "study-gear",
    name: "Study Gear",
    image: require("@/assets/category/study-gear.png"),
    backgroundColor: "#E0F2FE",
  },
  {
    id: "bottles",
    name: "Bottles",
    image: require("@/assets/category/bottles.png"),
    backgroundColor: "#FEF3C7",
  },
  {
    id: "room-essentials",
    name: "Room Essentials",
    image: require("@/assets/category/room-essentials.png"),
    backgroundColor: "#DCFCE7",
  },
  {
    id: "books",
    name: "Books",
    image: require("@/assets/category/books.png"),
    backgroundColor: "#E2E8F0",
  },
];
