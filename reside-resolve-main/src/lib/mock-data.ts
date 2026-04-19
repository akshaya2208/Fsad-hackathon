export type UserRole = 'student' | 'warden' | 'admin';

export type ComplaintStatus = 'pending' | 'in-progress' | 'resolved' | 'rejected';

export type ComplaintCategory = 'maintenance' | 'food' | 'cleanliness' | 'security' | 'water' | 'electricity' | 'internet' | 'other';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  status: ComplaintStatus;
  studentName: string;
  studentRoom: string;
  hostelBlock: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  hostelBlock?: string;
  roomNumber?: string;
}

export const mockComplaints: Complaint[] = [
  {
    id: 'C001',
    title: 'Broken ceiling fan in room',
    description: 'The ceiling fan in my room has stopped working since yesterday. It makes a grinding noise when turned on.',
    category: 'maintenance',
    status: 'pending',
    studentName: 'Rahul Sharma',
    studentRoom: 'A-204',
    hostelBlock: 'Block A',
    createdAt: '2026-03-25T10:30:00',
    updatedAt: '2026-03-25T10:30:00',
  },
  {
    id: 'C002',
    title: 'Water leakage in bathroom',
    description: 'There is a continuous water leak from the tap in the shared bathroom on the 3rd floor.',
    category: 'water',
    status: 'in-progress',
    studentName: 'Priya Patel',
    studentRoom: 'B-312',
    hostelBlock: 'Block B',
    assignedTo: 'Raju (Plumber)',
    createdAt: '2026-03-23T14:15:00',
    updatedAt: '2026-03-26T09:00:00',
  },
  {
    id: 'C003',
    title: 'Poor food quality at dinner',
    description: 'The dinner served on March 22 was undercooked and tasted stale. Multiple students fell sick.',
    category: 'food',
    status: 'resolved',
    studentName: 'Amit Kumar',
    studentRoom: 'A-105',
    hostelBlock: 'Block A',
    assignedTo: 'Mess Manager',
    createdAt: '2026-03-22T21:00:00',
    updatedAt: '2026-03-24T11:00:00',
  },
  {
    id: 'C004',
    title: 'No WiFi connectivity',
    description: 'WiFi has been down on the entire 2nd floor of Block C since morning.',
    category: 'internet',
    status: 'in-progress',
    studentName: 'Sneha Reddy',
    studentRoom: 'C-215',
    hostelBlock: 'Block C',
    assignedTo: 'IT Support',
    createdAt: '2026-03-27T08:00:00',
    updatedAt: '2026-03-27T12:00:00',
  },
  {
    id: 'C005',
    title: 'Broken window lock',
    description: 'The lock on my room window is broken and cannot be secured. This is a safety concern.',
    category: 'security',
    status: 'pending',
    studentName: 'Deepak Joshi',
    studentRoom: 'B-108',
    hostelBlock: 'Block B',
    createdAt: '2026-03-27T16:30:00',
    updatedAt: '2026-03-27T16:30:00',
  },
  {
    id: 'C006',
    title: 'Power outage in common room',
    description: 'The common room on the ground floor has had no electricity since last night.',
    category: 'electricity',
    status: 'rejected',
    studentName: 'Kavya Singh',
    studentRoom: 'A-301',
    hostelBlock: 'Block A',
    createdAt: '2026-03-20T19:00:00',
    updatedAt: '2026-03-21T10:00:00',
  },
  {
    id: 'C007',
    title: 'Dirty corridors not cleaned',
    description: 'The corridors on the 4th floor have not been cleaned for 3 days. Garbage is piling up.',
    category: 'cleanliness',
    status: 'pending',
    studentName: 'Rohan Mehta',
    studentRoom: 'C-401',
    hostelBlock: 'Block C',
    createdAt: '2026-03-28T07:00:00',
    updatedAt: '2026-03-28T07:00:00',
  },
];

export const mockUsers: User[] = [
  { id: 'U001', name: 'Rahul Sharma', email: 'rahul@hostel.edu', role: 'student', hostelBlock: 'Block A', roomNumber: 'A-204' },
  { id: 'U002', name: 'Priya Patel', email: 'priya@hostel.edu', role: 'student', hostelBlock: 'Block B', roomNumber: 'B-312' },
  { id: 'U003', name: 'Dr. Anand Verma', email: 'anand@hostel.edu', role: 'warden' },
  { id: 'U004', name: 'Admin User', email: 'admin@hostel.edu', role: 'admin' },
];

export const categoryLabels: Record<ComplaintCategory, string> = {
  maintenance: 'Maintenance',
  food: 'Food Quality',
  cleanliness: 'Cleanliness',
  security: 'Security',
  water: 'Water Supply',
  electricity: 'Electricity',
  internet: 'Internet/WiFi',
  other: 'Other',
};

export const categoryIcons: Record<ComplaintCategory, string> = {
  maintenance: '🔧',
  food: '🍽️',
  cleanliness: '🧹',
  security: '🔒',
  water: '💧',
  electricity: '⚡',
  internet: '📶',
  other: '📋',
};
