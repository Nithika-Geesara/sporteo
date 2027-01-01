import type {
  CalendarDay,
  CalendarMonth,
  CalendarSlotBooking,
  CalendarSlotId,
  CalendarWeek,
  MaintenanceRecord,
  VenueDashboardData,
  VenueProfileData,
} from '../types/venue-dashboard';

export function buildCalendarSlotKey(
  month: CalendarMonth,
  week: CalendarWeek,
  day: CalendarDay,
  slotId: CalendarSlotId,
): string {
  return `${month}:${week}:${day}:${slotId}`;
}

function createReservation(
  month: CalendarMonth,
  week: CalendarWeek,
  day: CalendarDay,
  slotId: CalendarSlotId,
  venueName: string,
  bookedBy: string,
): CalendarSlotBooking {
  return {
    slotKey: buildCalendarSlotKey(month, week, day, slotId),
    month,
    week,
    day,
    slotId,
    venueName,
    bookedBy,
    source: 'existing-reservation',
  };
}

export const INITIAL_CALENDAR_BOOKINGS: Record<string, CalendarSlotBooking> = (() => {
  const entries: CalendarSlotBooking[] = [
    // JAN Week 1 — exact booked/available grid layout from the Booking Calendar design
    createReservation('JAN', 1, 'MON', '08:00-09:00', 'Badminton Court A', 'R. Silva'),
    createReservation('JAN', 1, 'THU', '08:00-09:00', 'Badminton Court A', 'D. Bandara'),
    createReservation('JAN', 1, 'SAT', '08:00-09:00', 'Swimming pool A', 'A. Wijesinghe'),
    createReservation('JAN', 1, 'SUN', '08:00-09:00', 'Indoor Ground A', 'M. Senanayake'),

    createReservation('JAN', 1, 'TUE', '09:30-10:30', 'Badminton Court A', 'P. Gunasekara'),
    createReservation('JAN', 1, 'THU', '09:30-10:30', 'Indoor Ground A', 'C. Mendis'),
    createReservation('JAN', 1, 'FRI', '09:30-10:30', 'Swimming pool A', 'T. Ranasinghe'),

    createReservation('JAN', 1, 'WED', '11:00-12:00', 'Indoor Ground A', 'L. Rajapaksa'),
    createReservation('JAN', 1, 'FRI', '11:00-12:00', 'Badminton Court A', 'H. Wickramasinghe'),
    createReservation('JAN', 1, 'SAT', '11:00-12:00', 'Swimming pool A', 'S. Jayawardena'),

    createReservation('JAN', 1, 'TUE', '12:30-13:30', 'Badminton Court A', 'K. Dissanayake'),
    createReservation('JAN', 1, 'THU', '12:30-13:30', 'Indoor Ground A', 'V. Samarasinghe'),
    createReservation('JAN', 1, 'FRI', '12:30-13:30', 'Badminton Court A', 'N. Karunaratne'),

    createReservation('JAN', 1, 'TUE', '14:00-15:00', 'Swimming pool A', 'G. Pathirana'),

    createReservation('JAN', 1, 'MON', '15:30-16:30', 'Badminton Court A', 'U. De Silva'),
    createReservation('JAN', 1, 'WED', '15:30-16:30', 'Indoor Ground A', 'B. Herath'),
    createReservation('JAN', 1, 'THU', '15:30-16:30', 'Badminton Court A', 'E. Peiris'),
    createReservation('JAN', 1, 'SUN', '15:30-16:30', 'Swimming pool A', 'F. Rodrigo'),

    // Sample reservations for JAN Week 2
    createReservation('JAN', 2, 'MON', '09:30-10:30', 'Badminton Court A', 'R. Silva'),
    createReservation('JAN', 2, 'WED', '14:00-15:00', 'Indoor Ground A', 'M. Senanayake'),
    createReservation('JAN', 2, 'SAT', '08:00-09:00', 'Swimming pool A', 'A. Wijesinghe'),
  ];

  return Object.fromEntries(entries.map((entry) => [entry.slotKey, entry]));
})();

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
      dateLabel: 'JAN • Week 1 (TUE)',
      timeRange: '8.00 -9.00',
      month: 'JAN',
      week: 1,
      day: 'TUE',
      slotId: '08:00-09:00',
      status: 'pending',
    },
    {
      id: 'apr-2',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: 'JAN • Week 1 (WED)',
      timeRange: '9.30-10.30',
      month: 'JAN',
      week: 1,
      day: 'WED',
      slotId: '09:30-10:30',
      status: 'pending',
    },
    {
      id: 'apr-3',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: 'JAN • Week 1 (THU)',
      timeRange: '11.00-12.00',
      month: 'JAN',
      week: 1,
      day: 'THU',
      slotId: '11:00-12:00',
      status: 'pending',
    },
    {
      id: 'apr-4',
      requesterName: 'K. Jayasuriya',
      initials: 'KJ',
      venueName: 'Badminton Court A',
      dateLabel: 'JAN • Week 1 (FRI)',
      timeRange: '14.00 -15.00',
      month: 'JAN',
      week: 1,
      day: 'FRI',
      slotId: '14:00-15:00',
      status: 'pending',
    },
    {
      id: 'apr-5',
      requesterName: 'N. Perera',
      initials: 'NP',
      venueName: 'Indoor Ground A',
      dateLabel: 'JAN • Week 1 (MON)',
      timeRange: '11.00-12.00',
      month: 'JAN',
      week: 1,
      day: 'MON',
      slotId: '11:00-12:00',
      status: 'pending',
    },
    {
      id: 'apr-6',
      requesterName: 'S. Fernando',
      initials: 'SF',
      venueName: 'Swimming pool A',
      dateLabel: 'JAN • Week 1 (SAT)',
      timeRange: '15.30 -16.30',
      month: 'JAN',
      week: 1,
      day: 'SAT',
      slotId: '15:30-16:30',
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

export const INITIAL_MAINTENANCE_RECORDS: MaintenanceRecord[] = [
  {
    id: 'mnt-1',
    arenaName: 'Star Shuttle arena',
    reason: 'Badminton Net',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '08:00 AM - 05:00 PM',
    estimatedDays: '2 days',
    estimatedCost: 'LKR 18,500',
    employeeDetails: 'N. Bandara (Court Tech)',
    additionalDetails: 'Replacing tension cables and tournament-grade net posts on Court A.',
    status: 'ongoing',
  },
  {
    id: 'mnt-2',
    arenaName: 'Star Shuttle arena',
    reason: 'Badminton Net',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '09:00 AM - 04:00 PM',
    estimatedDays: '1 day',
    estimatedCost: 'LKR 12,000',
    employeeDetails: 'S. Perera (Maintenance Crew)',
    additionalDetails: 'Net alignment and wooden floor grip inspection on Court B.',
    status: 'ongoing',
  },
  {
    id: 'mnt-3',
    arenaName: 'Star Shuttle arena',
    reason: 'Badminton Net',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '08:30 AM - 03:30 PM',
    estimatedDays: '2 days',
    estimatedCost: 'LKR 15,000',
    employeeDetails: 'K. Fernando (Facility Lead)',
    additionalDetails: 'Replacing worn net tape and checking anchor bolts.',
    status: 'ongoing',
  },
  {
    id: 'mnt-4',
    arenaName: 'Star Shuttle arena',
    reason: 'Badminton Net',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '10:00 AM - 06:00 PM',
    estimatedDays: '3 days',
    estimatedCost: 'LKR 24,000',
    employeeDetails: 'R. Silva (Senior Technician)',
    additionalDetails: 'Full net system upgrade and court boundary repainting.',
    status: 'ongoing',
  },
  {
    id: 'mnt-5',
    arenaName: 'DashGo Court',
    reason: 'Air Condition',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '08:00 AM - 01:00 PM',
    estimatedDays: '1 day',
    estimatedCost: 'LKR 22,000',
    employeeDetails: 'M. Jayasinghe (HVAC Specialist)',
    additionalDetails: 'Completed condenser coil cleaning and refrigerant top-up.',
    status: 'completed',
  },
  {
    id: 'mnt-6',
    arenaName: 'DashGo Court',
    reason: 'Air Condition',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '09:00 AM - 02:00 PM',
    estimatedDays: '1 day',
    estimatedCost: 'LKR 19,500',
    employeeDetails: 'M. Jayasinghe (HVAC Specialist)',
    additionalDetails: 'Replaced air filters and calibrated indoor humidity sensor.',
    status: 'completed',
  },
  {
    id: 'mnt-7',
    arenaName: 'DashGo Court',
    reason: 'Air Condition',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '10:00 AM - 03:00 PM',
    estimatedDays: '1 day',
    estimatedCost: 'LKR 16,000',
    employeeDetails: 'D. Wijeratne (Electrical Tech)',
    additionalDetails: 'Serviced duct vents and checked thermostat relay.',
    status: 'completed',
  },
  {
    id: 'mnt-8',
    arenaName: 'DashGo Court',
    reason: 'Air Condition',
    startDateIso: '2026-10-26',
    dateLabel: '26 Oct 2026',
    workingHours: '08:00 AM - 12:30 PM',
    estimatedDays: '1 day',
    estimatedCost: 'LKR 14,500',
    employeeDetails: 'D. Wijeratne (Electrical Tech)',
    additionalDetails: 'Completed routine HVAC pressure and airflow verification.',
    status: 'completed',
  },
];
