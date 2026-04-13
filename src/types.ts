export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'academic' | 'sports' | 'cultural' | 'holiday' | 'ptm' | 'fun';
  location?: string;
}

export interface PTMSlot {
  id: string;
  teacherName: string;
  subject: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  bookedBy?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  avatar?: string;
}
