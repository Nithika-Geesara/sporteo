import type { VenueDashboardData, VenueProfileData } from '../types/venue-dashboard';

export const INITIAL_VENUE_DASHBOARD_DATA: VenueDashboardData = {
  activeFacilitiesCount: 3,
  todaysBookingsCount: 28,
  ongoingMaintenanceCount: 2,
  netRevenueLkrThousands: 342,
  approvals: [
    {
      id: 'apr-1',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: '26 Oct 2026',
      timeRange: '15.00 - 17.00',
      status: 'pending',
    },
    {
      id: 'apr-2',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: '26 Oct 2026',
      timeRange: '15.00 - 17.00',
      status: 'pending',
    },
    {
      id: 'apr-3',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: '26 Oct 2026',
      timeRange: '15.00 - 17.00',
      status: 'pending',
    },
    {
      id: 'apr-4',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: '26 Oct 2026',
      timeRange: '15.00 - 17.00',
      status: 'pending',
    },
    {
      id: 'apr-5',
      requesterName: 'N. Perera',
      initials: 'NP',
      venueName: 'Indoor Ground A',
      dateLabel: '27 Oct 2026',
      timeRange: '17.00 - 19.00',
      status: 'pending',
    },
    {
      id: 'apr-6',
      requesterName: 'S. Fernando',
      initials: 'SF',
      venueName: 'Swimming pool A',
      dateLabel: '27 Oct 2026',
      timeRange: '08.00 - 10.00',
      status: 'pending',
    },
  ],
  venues: [
    {
      id: 'venue-1',
      name: 'Badminton Court A',
      location: 'Colombo, Sri Lanka',
      sport: 'Badminton',
      rating: 4.8,
      reviewCount: 124,
      imageUrl:
        'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'venue-2',
      name: 'Indoor Ground A',
      location: 'Moratuwa, Sri Lanka',
      sport: 'Cricket',
      rating: 4.8,
      reviewCount: 124,
      imageUrl:
        'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'venue-3',
      name: 'Swimming pool A',
      location: 'Gampaha, Sri Lanka',
      sport: 'Swimming',
      rating: 4.8,
      reviewCount: 124,
      imageUrl:
        'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    },
  ],
};

export const CITY_SPORTS_ARENA_PROFILE: VenueProfileData = {
  id: 'city-sports-arena',
  name: 'City Sports Arena',
  subtitle: 'Premium Indoor Sports Facility • Downtown Area',
  gallery: [
    {
      id: 'gal-1',
      alt: 'Main indoor hardwood sports court',
      imageUrl:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'gal-2',
      alt: 'Modern athlete locker room and lounge',
      imageUrl:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'gal-3',
      alt: 'Indoor Olympic-sized swimming pool',
      imageUrl:
        'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    },
  ],
  locationLabel: 'Downtown Area • Av. Rio San Joaquin',
  aboutUs:
    "Welcome to City Sports Arena, the premier destination for athletes and enthusiasts alike. Our state-of-the-art facility features professional-grade courts, Olympic-sized pools, and advanced training equipment. Whether you're looking for a casual pickup game or a rigorous training session, we have the space and amenities to support your goals.",
  phone: '+1 (555) 019-2834',
  email: 'info@citysportsarena.com',
  openingHoursNote: 'Opening hours • Call to confirm availability',
  operatingHours: [
    { days: 'Mon - Fri', hours: '06:00 AM - 11:00 PM' },
    { days: 'Sat - Sun', hours: '08:00 AM - 10:00 PM' },
  ],
  rating: 4.9,
  reviewCount: 128,
  reviews: [
    {
      id: 'rev-1',
      authorName: 'Alex Johnson',
      initials: 'AJ',
      timeAgo: '2 days ago',
      rating: 5,
      comment:
        '"The facilities are top-notch. The staff is incredibly friendly and the equipment is always clean and well-maintained. Highly recommend for serious athletes!"',
    },
    {
      id: 'rev-2',
      authorName: 'Sarah Williams',
      initials: 'SW',
      timeAgo: '1 week ago',
      rating: 5,
      comment:
        '"The swimming pool is my favorite part. The water temperature is always perfect and the locker rooms are so clean. 10/10 would recommend."',
    },
  ],
  facilities: [
    {
      id: 'fac-1',
      name: 'Stadium LED Floodlights',
      description: 'High-lux professional arena lighting setup for evening/night games',
      priceLabel: '$25.00 / hour',
      priceAmount: 25,
    },
    {
      id: 'fac-2',
      name: 'Hydration & Chilled Towel Station',
      description: 'Unlimited electrolyte water refills and ice-chilled cotton towels.',
      priceLabel: '$15.00 / person',
      priceAmount: 15,
    },
  ],
};
