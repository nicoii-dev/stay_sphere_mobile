export interface MaintenanceTicketData {
  id: string;
  category: string;
  description: string;
  status: 'open' | 'in_progress' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'emergency';
  createdAt: string;
  updatedAt: string;
  images: string[];
  accessInstructions: string;
  permissionToEnter: boolean;
}

export const maintenanceCategories = [
  'Alarm/Emergency',
  'Appliance',
  'Common Area',
  'Electrical',
  'Elevators',
  'Exterior Building',
  'Flooring',
  'Garage/Car Port',
  'HVAC',
  'Intercom',
  'Interior',
  'Lighting',
  'Plumbing',
  'Security',
  'Pest Control',
];

export const maintenanceTickets: MaintenanceTicketData[] = [
  {
    id: '1',
    category: 'Plumbing',
    description: 'Leaking faucet in the master bathroom. Water is pooling around the sink area.',
    status: 'open',
    priority: 'medium',
    createdAt: '2026-06-28T10:30:00Z',
    updatedAt: '2026-06-28T10:30:00Z',
    images: ['https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400'],
    accessInstructions: 'Use the main entrance code 1234',
    permissionToEnter: true,
  },
  {
    id: '2',
    category: 'Electrical',
    description: 'Power outlet in the living room is not working. Circuit breaker keeps tripping.',
    status: 'in_progress',
    priority: 'high',
    createdAt: '2026-06-25T14:00:00Z',
    updatedAt: '2026-06-27T09:00:00Z',
    images: ['https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400'],
    accessInstructions: '',
    permissionToEnter: false,
  },
  {
    id: '3',
    category: 'Appliance',
    description: 'Dishwasher is not draining properly. Water remains at the bottom after cycle.',
    status: 'closed',
    priority: 'medium',
    createdAt: '2026-06-20T08:00:00Z',
    updatedAt: '2026-06-22T16:00:00Z',
    images: [],
    accessInstructions: 'Building management has access',
    permissionToEnter: true,
  },
  {
    id: '4',
    category: 'HVAC',
    description: 'AC unit is making loud noise and not cooling the apartment.',
    status: 'open',
    priority: 'high',
    createdAt: '2026-06-29T11:00:00Z',
    updatedAt: '2026-06-29T11:00:00Z',
    images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400'],
    accessInstructions: 'Will be home all day',
    permissionToEnter: false,
  },
  {
    id: '5',
    category: 'Lighting',
    description: 'Hallway light on the 3rd floor is flickering and needs replacement.',
    status: 'in_progress',
    priority: 'low',
    createdAt: '2026-06-26T15:30:00Z',
    updatedAt: '2026-06-27T10:00:00Z',
    images: [],
    accessInstructions: '',
    permissionToEnter: true,
  },
  {
    id: '6',
    category: 'Alarm/Emergency',
    description: 'Smoke detector in the kitchen is beeping intermittently.',
    status: 'closed',
    priority: 'emergency',
    createdAt: '2026-06-18T22:00:00Z',
    updatedAt: '2026-06-18T23:30:00Z',
    images: [],
    accessInstructions: 'Emergency access granted',
    permissionToEnter: true,
  },
];
