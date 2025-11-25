import { ServiceItem, StaffMember, OperatingHours, NavItem } from './types';

export const PHONE_NUMBER = "239-561-1949";
export const PHONE_HREF = "tel:2395611949";
export const EMAIL_ADDRESS = "projectdentistscare@hotmail.com"; // Verified from partner listing
export const ADDRESS_DISPLAY = "2041 McGregor Blvd. Fort Myers, FL 33901";
export const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=2041+McGregor+Blvd+Fort+Myers+FL+33901";

// Note regarding the address discrepancy
export const ADDRESS_NOTE = "Note: Address currently listed in some directories as 2051 McGregor Blvd. We are located at 2041 McGregor Blvd.";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Team', path: '/team' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'exams',
    title: 'Routine Exams',
    summary: 'Check with us for eligibility and scheduling.',
    bullets: ['Comprehensive oral exam', 'Basic X-rays', 'Treatment planning'],
    isAvailable: true
  },
  {
    id: 'extractions',
    title: 'Extractions',
    summary: 'Simple and surgical extractions performed with compassionate care.',
    bullets: ['Simple & complex extractions', 'Local anesthesia', 'Infection follow-up'],
    isAvailable: true
  },
  {
    id: 'dentures',
    title: 'Dentures & Partials',
    summary: 'Full and partial dentures available now.',
    bullets: ['Impressions and fittings', 'Adjustments', 'Follow-up repair'],
    isAvailable: true
  },
  {
    id: 'emergency',
    title: 'Emergency Dentistry',
    summary: 'Exam, X-ray, and prescription antibiotics when needed.',
    bullets: ['Urgent pain relief', 'Infection control', 'Referral when necessary'],
    isAvailable: true
  },
  {
    id: 'fillings',
    title: 'Fillings',
    summary: 'White and silver fillings; cosmetic bonding for front teeth.',
    bullets: ['Composite & amalgam', 'Bonding', 'Post & pin services when necessary'],
    isAvailable: true
  },
  {
    id: 'hygiene',
    title: 'Dental Hygiene',
    summary: 'Hygiene services are currently being developed.',
    bullets: ['Scaling & polishing (Waitlist)', 'Oral health education'],
    isAvailable: false,
    comingSoon: true
  }
];

export const STAFF: StaffMember[] = [
  {
    id: 'nickey',
    name: 'Nickey',
    role: 'Administrator',
    bio: 'Clinic administrator responsible for patient intake, scheduling, and volunteer coordination. Dedicated to ensuring every patient feels heard and cared for.',
    imageUrl: 'https://picsum.photos/id/64/400/400' // Placeholder female portrait
  },
  {
    id: 'kim',
    name: 'Kim',
    role: 'Patient Services',
    bio: 'Manages the front desk and patient services, welcoming our community with a smile and helping verify eligibility for low-cost care.',
    imageUrl: 'https://picsum.photos/id/65/400/400' // Placeholder female portrait
  }
];

export const HOURS: OperatingHours[] = [
  { day: 'Monday', hours: '9:00 AM – 3:00 PM' },
  { day: 'Tuesday', hours: '9:00 AM – 3:00 PM' },
  { day: 'Wednesday', hours: '9:00 AM – 5:00 PM' },
  { day: 'Thursday', hours: '9:00 AM – 3:00 PM' },
  { day: 'Friday', hours: '9:00 AM – 12:00 PM' },
  { day: 'Sat-Sun', hours: 'Closed' },
];