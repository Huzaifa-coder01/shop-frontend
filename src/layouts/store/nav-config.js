import { paths } from 'src/routes/paths';

export const STORE_NAV = [
  { title: 'Home', href: paths.shop.root },
  { title: 'All Fabrics', href: paths.shop.products },
  { title: '2 Piece', href: paths.shop.category('2-piece') },
  { title: '3 Piece', href: paths.shop.category('3-piece') },
  { title: 'Lawn', href: paths.shop.category('lawn'), group: 'Summer' },
  { title: 'Cotton', href: paths.shop.category('cotton'), group: 'Summer' },
  { title: 'Chiffon Dupatta', href: paths.shop.category('chiffon-dupattas'), group: 'Summer' },
  { title: 'Replica', href: paths.shop.category('replica'), group: 'Summer' },
  { title: 'Khaddar', href: paths.shop.category('khaddar'), group: 'Winter' },
  { title: 'Linen', href: paths.shop.category('linen'), group: 'Winter' },
  { title: 'Reshmi', href: paths.shop.category('reshmi'), group: 'Winter' },
  { title: 'New Arrivals', href: paths.shop.category('new-arrivals') },
  { title: 'Sale', href: paths.shop.category('sale'), highlight: true },
];

const navGroup = (season) => STORE_NAV.filter((item) => item.group === season).map(({ title, href }) => ({ title, href }));

// Desktop header: fabrics are grouped by season so everything fits on one row
export const MAIN_NAV = [
  { title: 'New Arrivals', href: paths.shop.category('new-arrivals') },
  { title: '2 Piece', href: paths.shop.category('2-piece') },
  { title: '3 Piece', href: paths.shop.category('3-piece') },
  { title: 'Summer', href: paths.shop.category('summer'), children: navGroup('Summer') },
  { title: 'Winter', href: paths.shop.category('winter'), children: navGroup('Winter') },
  { title: 'All Fabrics', href: paths.shop.products },
  { title: 'Sale', href: paths.shop.category('sale'), highlight: true },
];

export const FOOTER_LINKS = [
  {
    heading: 'Shop',
    items: [
      { title: 'All Fabrics', href: paths.shop.products },
      { title: 'New Arrivals', href: paths.shop.category('new-arrivals') },
      { title: 'Summer Collection', href: paths.shop.category('summer') },
      { title: 'Winter Collection', href: paths.shop.category('winter') },
      { title: 'Sale', href: paths.shop.category('sale') },
    ],
  },
  {
    heading: 'Suits',
    items: [
      { title: '2 Piece', href: paths.shop.category('2-piece') },
      { title: '3 Piece', href: paths.shop.category('3-piece') },
      { title: 'Lawn', href: paths.shop.category('lawn') },
      { title: 'Khaddar', href: paths.shop.category('khaddar') },
      { title: 'Reshmi', href: paths.shop.category('reshmi') },
    ],
  },
  {
    heading: 'Help',
    items: [
      { title: 'My Cart', href: paths.shop.cart },
      { title: 'Wishlist', href: paths.shop.wishlist },
      { title: 'Track My Order', href: paths.shop.trackOrder },
      { title: 'Checkout', href: paths.shop.checkout },
    ],
  },
];
