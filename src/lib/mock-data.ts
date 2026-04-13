import { SchoolEvent, Teacher, PTMSlot } from '../types';

export const mockEvents: SchoolEvent[] = [
  {
    id: '1',
    title: 'Annual Sports Day',
    description: 'A day full of athletic events and team competitions.',
    date: new Date(2026, 3, 20),
    type: 'sports',
    location: 'School Ground',
  },
  {
    id: '2',
    title: 'Spring Parent-Teacher Meeting',
    description: 'Quarterly PTM to discuss student progress.',
    date: new Date(2026, 3, 25),
    type: 'ptm',
    location: 'Respective Classrooms',
  },
  {
    id: '3',
    title: 'Science Fair 2026',
    description: 'Students showcasing their innovative science projects.',
    date: new Date(2026, 4, 5),
    type: 'academic',
    location: 'Main Hall',
  },
  {
    id: '4',
    title: 'Inter-School Debate',
    description: 'Regional debate competition hosted by our school.',
    date: new Date(2026, 4, 12),
    type: 'cultural',
    location: 'Auditorium',
  },
  {
    id: '5',
    title: 'Summer Vacation Starts',
    description: 'School closes for summer break.',
    date: new Date(2026, 4, 25),
    type: 'holiday',
  },
  {
    id: '6',
    title: 'School Fun Day!',
    description: 'A day of joy, games, magic shows, and food stalls for all students and parents.',
    date: new Date(2026, 3, 30),
    type: 'fun',
    location: 'School Campus',
  },
];

export const mockTeachers: Teacher[] = [
  { id: 't1', name: 'Dr. Sarah Wilson', subject: 'Mathematics', avatar: 'https://picsum.photos/seed/sarah/100/100' },
  { id: 't2', name: 'Mr. James Chen', subject: 'Physics', avatar: 'https://picsum.photos/seed/james/100/100' },
  { id: 't3', name: 'Ms. Emily Brown', subject: 'English Literature', avatar: 'https://picsum.photos/seed/emily/100/100' },
  { id: 't4', name: 'Dr. Robert Miller', subject: 'Chemistry', avatar: 'https://picsum.photos/seed/robert/100/100' },
];

export const mockPTMSlots: PTMSlot[] = [
  { id: 's1', teacherName: 'Dr. Sarah Wilson', subject: 'Mathematics', startTime: '09:00 AM', endTime: '09:15 AM', isBooked: false },
  { id: 's2', teacherName: 'Dr. Sarah Wilson', subject: 'Mathematics', startTime: '09:15 AM', endTime: '09:30 AM', isBooked: true, bookedBy: 'Parent of Alex' },
  { id: 's3', teacherName: 'Mr. James Chen', subject: 'Physics', startTime: '10:00 AM', endTime: '10:15 AM', isBooked: false },
  { id: 's4', teacherName: 'Ms. Emily Brown', subject: 'English', startTime: '11:00 AM', endTime: '11:15 AM', isBooked: false },
];
