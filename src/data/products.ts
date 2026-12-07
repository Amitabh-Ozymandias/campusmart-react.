
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  // STATIONERY
  {
    id: "prod-notebook",
    categoryId: "stationery",
    name: "Ruled Notebook Pack",
    price: 120,
    originalPrice: 150,
    badge: "20% OFF",
    quantity: "100 pages",
    image:
      "https://i.etsystatic.com/15396874/r/il/5bddae/6230894089/il_794xN.6230894089_4prg.jpg",
  },
  {
    id: "prod-gel-pens",
    categoryId: "stationery",
    name: "Gel Pens Set",
    price: 60,
    quantity: "5 pens",
    image:
      "https://casaideasco.vtexassets.com/arquivos/ids/427269/3216418000014_3.jpg?v=638818023447400000",
  },
  {
    id: "prod-sticky-notes",
    categoryId: "stationery",
    name: "Sticky Notes",
    price: 40,
    quantity: "3 pads",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D70%2Cmetadata%3Dnone%2Cw%3D1080/da/cms-assets/cms/product/c85de3ce-757f-46ae-98ee-329e61eacdb0.png?bg_token=color.background.quaternary",
  },

  // SNACKS
  {
    id: "prod-granola",
    categoryId: "snacks",
    name: "Granola Bars",
    price: 90,
    originalPrice: 115,
    badge: "POPULAR",
    quantity: "6 bars",
    image:
      "https://eu.madegoodfoods.com/cdn/shop/files/01_MixedBerry_ENG_1080x.jpg?v=1708988926",
  },
  {
    id: "prod-chickpeas",
    categoryId: "snacks",
    name: "Roasted Chickpeas",
    price: 50,
    quantity: "200 g",
    image:
      "https://eu.madegoodfoods.com/cdn/shop/files/01_MixedBerry_ENG_1080x.jpg?v=1708988926",
  },
  {
    id: "prod-noodles",
    categoryId: "snacks",
    name: "Instant Noodles Cup",
    price: 35,
    quantity: "1 cup",
    image:
      "https://img06.weeecdn.com/description/image/052/098/1B83151BD04E8346.png",
  },

  // STUDY GEAR
  {
    id: "prod-desk-organizer",
    categoryId: "study-gear",
    name: "Desk Organizer",
    price: 299,
    quantity: "1 piece",
    image:
      "https://www.blueginkgoshop.com/cdn/shop/files/DO_MainWhite.png?v=1776671911",
  },
  {
    id: "prod-table-lamp",
    categoryId: "study-gear",
    name: "LED Table Lamp",
    price: 599,
    originalPrice: 799,
    badge: "25% OFF",
    quantity: "1 piece",
    image:
      "https://digitalcontent.api.tesco.com/v2/media/marketplace/9a6c2c66-5423-4e09-a214-d41dd51d4bd5/22127424a2d648dd8d27e00ced0a3df0_866445197.jpeg?h=960&w=960",
  },

  // BOTTLES
  {
    id: "prod-steel-bottle",
    categoryId: "bottles",
    name: "Steel Water Bottle",
    price: 349,
    originalPrice: 449,
    badge: "BESTSELLER",
    quantity: "750 ml",
    image:
      "https://stationsense.co.za/cdn/shop/files/2F13C377-B94F-46A6-972B-8669E046F62C.jpg?v=1747306496",
  },
  {
    id: "prod-sipper",
    categoryId: "bottles",
    name: "Sipper Bottle",
    price: 249,
    quantity: "500 ml",
    image:
      "https://groceries.morrisons.com/images-v3/4b85987b-1398-4173-a0c1-3546047c9d74/162a19e4-2665-4647-8c61-8b3c94e86b86/1280x1280.jpg",
  },

  // ROOM ESSENTIALS
  {
    id: "prod-extension-board",
    categoryId: "room-essentials",
    name: "Extension Board",
    price: 449,
    quantity: "1 piece",
    image:
      "https://cdn.grofers.com/da/cms-assets/cms/product/b2c3e0fe-2a03-4fd0-aa04-6a835b8ea45e.jpg",
  },
  {
    id: "prod-laundry-basket",
    categoryId: "room-essentials",
    name: "Laundry Basket",
    price: 399,
    quantity: "1 piece",
    image:
      "https://www.woodies.ie/media/catalog/product/cache/8d4d2075b1a30681853bef5bdc41b164/1/0/1080677_20260123_100039_242022_bf708942.jpg",
  },

  // BOOKS
  {
    id: "prod-dsa-handbook",
    categoryId: "books",
    name: "Algorithms Pocket Guide",
    price: 279,
    originalPrice: 350,
    badge: "STUDENT PICK",
    quantity: "1 book",
    image:
      "https://i.etsystatic.com/15396874/r/il/5bddae/6230894089/il_794xN.6230894089_4prg.jpg",
  },
  {
    id: "prod-lab-manual",
    categoryId: "books",
    name: "Engineering Lab Journal",
    price: 165,
    quantity: "200 pages",
    image:
      "https://i.etsystatic.com/15396874/r/il/5bddae/6230894089/il_794xN.6230894089_4prg.jpg",
  },
];
