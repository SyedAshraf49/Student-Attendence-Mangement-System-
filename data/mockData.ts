import { Student, AttendanceRecord, LeaveRequest, AttendanceStatus, LeaveStatus, TimetableEntry, Announcement, Notification, UserRole, User } from '../types';

const getDateString = (dayOffset: number): string => {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    return date.toISOString().slice(0, 10);
};

// --- AUTHENTICATION DATA ---

export const MOCK_USERS = [
    // Admin
    { id: 'admin1', name: 'Super Admin', email: 'admin@school.com', password: 'password', role: UserRole.ADMIN },
    
    // Teachers
    { id: 't1', name: 'Mr. Anderson', email: 'teacher1@school.com', password: 'password', role: UserRole.TEACHER },
    { id: 't2', name: 'Ms. Davis', email: 'teacher2@school.com', password: 'password', role: UserRole.TEACHER },

    // Students
    { id: 's1', name: 'John Doe', email: 'john@student.com', password: 'password', role: UserRole.STUDENT },
    { id: 's2', name: 'Jane Smith', email: 'jane@student.com', password: 'password', role: UserRole.STUDENT },
    { id: 's3', name: 'Peter Jones', email: 'peter@student.com', password: 'password', role: UserRole.STUDENT },
    { id: 's4', name: 'Mary Johnson', email: 'mary@student.com', password: 'password', role: UserRole.STUDENT },
    { id: 's5', name: 'David Williams', email: 'david@student.com', password: 'password', role: UserRole.STUDENT },

    // Parents
    { id: 'p1', name: 'Robert Doe', email: 'parent.john@school.com', password: 'password', role: UserRole.PARENT },
    { id: 'p2', name: 'Sarah Smith', email: 'parent.jane@school.com', password: 'password', role: UserRole.PARENT },
    { id: 'p3', name: 'Martha Jones', email: 'parent.peter@school.com', password: 'password', role: UserRole.PARENT },
    { id: 'p4', name: 'James Johnson', email: 'parent.mary@school.com', password: 'password', role: UserRole.PARENT },
    { id: 'p5', name: 'Patricia Williams', email: 'parent.david@school.com', password: 'password', role: UserRole.PARENT },
];

// --- APP DATA ---

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'John Doe', rollNumber: 'CS101-01', class: 'CS101', department: 'Computer Science', parentId: 'p1' },
  { id: 's2', name: 'Jane Smith', rollNumber: 'CS101-02', class: 'CS101', department: 'Computer Science', parentId: 'p2' },
  { id: 's3', name: 'Peter Jones', rollNumber: 'CS102-01', class: 'CS102', department: 'Computer Science', parentId: 'p3' },
  { id: 's4', name: 'Mary Johnson', rollNumber: 'EE201-01', class: 'EE201', department: 'Electrical Engineering', parentId: 'p4' },
  { id: 's5', name: 'David Williams', rollNumber: 'ME301-01', class: 'ME301', department: 'Mechanical Engineering', parentId: 'p5' },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  // Today
  { id: 'a1', studentId: 's1', date: getDateString(0), subject: 'Data Structures', status: AttendanceStatus.PRESENT, markedBy: 't1' },
  { id: 'a2', studentId: 's2', date: getDateString(0), subject: 'Data Structures', status: AttendanceStatus.ABSENT, markedBy: 't1' },
  { id: 'a3', studentId: 's3', date: getDateString(0), subject: 'Algorithms', status: AttendanceStatus.PRESENT, markedBy: 't1' },
  { id: 'a4', studentId: 's4', date: getDateString(0), subject: 'Circuit Theory', status: AttendanceStatus.PRESENT, markedBy: 't2' },
  { id: 'a5', studentId: 's5', date: getDateString(0), subject: 'Thermodynamics', status: AttendanceStatus.LATE, markedBy: 't2' },

  // Past
  { id: 'a6', studentId: 's1', date: getDateString(-1), subject: 'Data Structures', status: AttendanceStatus.PRESENT, markedBy: 't1' },
  { id: 'a7', studentId: 's2', date: getDateString(-1), subject: 'Data Structures', status: AttendanceStatus.LATE, markedBy: 't1' },
  { id: 'a8', studentId: 's1', date: getDateString(-2), subject: 'Algorithms', status: AttendanceStatus.ABSENT, markedBy: 't1' },
  { id: 'a9', studentId: 's4', date: getDateString(-1), subject: 'Circuit Theory', status: AttendanceStatus.PRESENT, markedBy: 't2' },
  { id: 'a10', studentId: 's5', date: getDateString(-1), subject: 'Thermodynamics', status: AttendanceStatus.PRESENT, markedBy: 't2' },
];

export const MOCK_LEAVE_REQUESTS: LeaveRequest[] = [
    { id: 'l1', studentId: 's2', startDate: getDateString(2), endDate: getDateString(2), reason: 'Family event', status: LeaveStatus.PENDING, parentStatus: LeaveStatus.APPROVED },
    { id: 'l2', studentId: 's4', startDate: getDateString(3), endDate: getDateString(4), reason: 'Medical appointment', status: LeaveStatus.APPROVED, parentStatus: LeaveStatus.APPROVED },
    { id: 'l3', studentId: 's1', startDate: getDateString(5), endDate: getDateString(5), reason: 'Not feeling well', status: LeaveStatus.REJECTED, parentStatus: LeaveStatus.REJECTED },
    { id: 'l4', studentId: 's5', startDate: getDateString(9), endDate: getDateString(10), reason: 'Personal reasons', status: LeaveStatus.PENDING, parentStatus: LeaveStatus.PENDING },
];

export const MOCK_TIMETABLE: TimetableEntry[] = [
  // Teacher 1 (t1) Schedule - CS Dept
  { id: 't1', day: 'Monday', time: '09:00 - 10:00', subject: 'Data Structures', class: 'CS101', teacherId: 't1' },
  { id: 't2', day: 'Monday', time: '10:00 - 11:00', subject: 'Algorithms', class: 'CS102', teacherId: 't1' },
  { id: 't3', day: 'Tuesday', time: '11:00 - 12:00', subject: 'Data Structures', class: 'CS101', teacherId: 't1' },
  
  // Teacher 2 (t2) Schedule - EE/ME Dept
  { id: 't4', day: 'Wednesday', time: '09:00 - 10:00', subject: 'Circuit Theory', class: 'EE201', teacherId: 't2' },
  { id: 't5', day: 'Thursday', time: '14:00 - 15:00', subject: 'Thermodynamics', class: 'ME301', teacherId: 't2' },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: 'an1', title: 'Mid-term Exams Schedule', content: 'The mid-term exams will commence from next Monday. Please check the notice board for the detailed schedule.', date: getDateString(-2), author: 'Admin' },
  { id: 'an2', title: 'Project Submission Deadline', content: 'The deadline for the Data Structures project has been extended by one week.', date: getDateString(-3), author: 'Mr. Anderson' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 's1', message: `Your leave request for ${getDateString(5)} has been rejected.`, read: false, date: new Date().toISOString() },
  { id: 'n2', userId: 's1', message: 'Attendance for Data Structures marked successfully.', read: true, date: new Date(Date.now() - 86400000).toISOString() },
  { id: 'n3', userId: 't1', message: 'Leave request from Jane Smith is pending.', read: false, date: new Date().toISOString() },
  { id: 'n4', userId: 'p1', message: "John's attendance is below 75%. Please take note.", read: false, date: new Date().toISOString() },
  { id: 'n5', userId: 'p1', message: "A new leave request from John requires your approval.", read: false, date: new Date(Date.now() - 172800000).toISOString() },
];