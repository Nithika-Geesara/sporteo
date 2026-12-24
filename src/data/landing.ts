import cricketIcon from '../assets/figma/sport-cricket.png';
import badmintonIcon from '../assets/figma/sport-badminton.png';
import footballIcon from '../assets/figma/sport-football.png';
import rugbyIcon from '../assets/figma/sport-rugby.png';

export interface NavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

export interface EcosystemRoleCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  to: string;
}

export interface SportCategoryItem {
  id: string;
  name: string;
  icon: string;
  to: string;
}

export interface FooterColumn {
  id: string;
  links: NavItem[];
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#ecosystem' },
  { label: 'Explore Coaches', href: '/discover', isRoute: true },
  { label: 'Sport clubs', href: '/access', isRoute: true },
  { label: 'Contact us', href: '#footer' },
];

export const ECOSYSTEM_CARDS: EcosystemRoleCard[] = [
  {
    id: 'players',
    title: 'PLAYERS',
    description: 'Find verified coaches and book courts',
    ctaLabel: 'FIND YOUR GAME',
    to: '/discover',
  },
  {
    id: 'coaches',
    title: 'COACHES',
    description: 'Run courses, slots and earnings',
    ctaLabel: 'GROW YOUR IMPACT',
    to: '/coaching',
  },
  {
    id: 'sport-clubs',
    title: 'SPORT CLUBS',
    description: 'Recruit teams and organize matches',
    ctaLabel: 'BUILD YOUR TEAM',
    to: '/access',
  },
  {
    id: 'venue-owners',
    title: 'VENUE OWNERS',
    description: 'Protect calendars and get payouts',
    ctaLabel: 'BOOK WITH CONFIDENCE',
    to: '/venues',
  },
];

export const SPORT_CATEGORIES: SportCategoryItem[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    icon: cricketIcon,
    to: '/discover',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    icon: badmintonIcon,
    to: '/discover',
  },
  {
    id: 'football',
    name: 'Football',
    icon: footballIcon,
    to: '/discover',
  },
  {
    id: 'rugby',
    name: 'Rugby',
    icon: rugbyIcon,
    to: '/discover',
  },
];

const DEFAULT_FOOTER_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Home', href: '#home' },
  { label: 'Home', href: '#home' },
  { label: 'Home', href: '#home' },
  { label: 'Home', href: '#home' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  { id: 'menu-1', links: DEFAULT_FOOTER_LINKS },
  { id: 'menu-2', links: DEFAULT_FOOTER_LINKS },
  { id: 'menu-3', links: DEFAULT_FOOTER_LINKS },
];
