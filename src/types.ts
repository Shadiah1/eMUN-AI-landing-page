export type TrackStep = {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  metric: string;
  badgeColor: string;
};

export type HealthMetric = {
  id: string;
  label: string;
  value: string;
  unit: string;
  status: 'optimal' | 'moderate' | 'warning';
  icon: string;
  detail: string;
  color: string;
};

export type ResearchMilestone = {
  period: string;
  title: string;
  partner: string;
  description: string;
  badge: string;
  highlights: string[];
};

export type PartnerCategory = 
  | 'patients_caregivers' 
  | 'clinicians' 
  | 'researchers_universities' 
  | 'hospitals' 
  | 'tech_partners' 
  | 'investors_health_orgs';

export type ChatMessage = {
  id: string;
  sender: 'user' | 'doctor';
  text: string;
  timestamp: string;
  suggestions?: string[];
  actionPrompt?: string;
};
