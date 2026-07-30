import { NavLink } from '../models/nav-link.model';

export const Nav_links: NavLink[] = [
  { path: '/homepage', label: 'nav.home' },
  { path: '/about', label: 'nav.about' },
  { path: '#contact', label: 'nav.contact', isAnchor: true },
  { path: '/blog', label: 'nav.blog' },
];

export const Action_links: NavLink[] = [
  { path: '#', icon: 'icons/favorites_ic.png', label: 'nav.favorites' },
  { path: '#', icon: 'icons/cart_ic.png', label: 'nav.cart' },
  { path: '#', icon: 'icons/user_ic.png', label: 'nav.user' },
];