export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  isAvailable: boolean;
  comingSoon?: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
}

export interface OperatingHours {
  day: string;
  hours: string;
}

export interface NavItem {
  label: string;
  path: string;
}