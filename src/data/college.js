export const collegeInfo = {
  name: 'Gov. Nursing Medical College',
  tagline: 'Excellence in Nursing Education & Community Care',
  address: {
    line1: '123 Healthway Road',
    line2: 'Near City General Hospital',
    city: 'Your City',
    state: 'Your State',
    zip: '123456',
    country: 'India'
  },
  contacts: {
    phone: '+91-98765-43210',
    email: 'info@nursingcollege.edu.in',
    admissionsEmail: 'admissions@nursingcollege.edu.in',
    officeHours: 'Mon–Fri, 9:00 AM – 5:00 PM'
  },
  surroundings: [
    'Proximity to multi-specialty hospitals for clinical exposure',
    'Green campus with student-friendly amenities',
    'Well-connected by public transport'
  ]
};

export const surroundings = collegeInfo.surroundings;

export const departments = [
  { id: 'foundations', name: 'Nursing Foundations', description: 'Basics of nursing practices and procedures.' },
  { id: 'community', name: 'Community Health Nursing', description: 'Public health and community engagement.' },
  { id: 'medical-surgical', name: 'Medical-Surgical Nursing', description: 'Adult health and critical care.' },
  { id: 'obg', name: 'Obstetrics & Gynecological Nursing', description: 'Maternal and women’s health.' },
  { id: 'pediatrics', name: 'Child Health Nursing', description: 'Pediatric care and development.' },
  { id: 'psychiatric', name: 'Mental Health Nursing', description: 'Psychiatric nursing and counseling.' }
];

export const programs = [
  { id: 'bsc', name: 'B.Sc. Nursing', duration: '4 Years', intake: 60 },
  { id: 'post-basic', name: 'Post Basic B.Sc. Nursing', duration: '2 Years', intake: 30 },
  { id: 'msc', name: 'M.Sc. Nursing', duration: '2 Years', intake: 20 }
];

export const galleryImages = [
  { id: 1, alt: 'Campus Entrance', src: '/assets/c2.jpg' },
  { id: 2, alt: 'Skills Lab', src: '/assets/n1.jpg' },
  { id: 3, alt: 'Library', src: '/assets/c4.jpg' },
  { id: 4, alt: 'Auditorium', src: '/assets/ad1.jpg' },
  { id: 5, alt: 'Hostel Exterior', src: '/assets/hs1.jpg' },
  { id: 6, alt: 'Clinical Exposure', src: '/assets/ci1.webp' }
];

export const facultyList = [
  { id: 1, name: 'Dr. A. Sharma', role: 'Principal', dept: 'Administration', photo: '/assets/dr1.jpg', email: 'a.sharma@nursingcollege.edu.in' },
  { id: 2, name: 'Prof. S. Rao', role: 'HOD', dept: 'Nursing Foundations', photo: '/assets/t1.jpg', email: 's.rao@nursingcollege.edu.in' },
  { id: 3, name: 'Ms. P. Nair', role: 'Assistant Professor', dept: 'Community Health', photo: '/assets/t3.jpg', email: 'p.nair@nursingcollege.edu.in' },
  { id: 4, name: 'Mr. R. Singh', role: 'Lecturer', dept: 'Medical-Surgical', photo: '/assets/t4.jpg', email: 'r.singh@nursingcollege.edu.in' },
  { id: 5, name: 'Ms. K. Das', role: 'Tutor', dept: 'Obstetrics & Gynecology', photo: '/assets/t2.jpeg', email: 'k.das@nursingcollege.edu.in' },
  { id: 6, name: 'Ms. J. Paul', role: 'Tutor', dept: 'Pediatrics', photo: '/assets/dr2.jpg', email: 'j.paul@nursingcollege.edu.in' }
];

export const dailyActivities = [
  { id: 1, title: 'Clinical Rounds', time: '08:00 AM', location: 'Ward A' },
  { id: 2, title: 'Skills Lab (IV Cannulation)', time: '11:00 AM', location: 'Lab 2' }
];

export const upcomingEvents = [
  { id: 3, title: 'First Aid Workshop', date: 'Oct 15', location: 'Auditorium' },
  { id: 4, title: 'Community Health Camp', date: 'Oct 22', location: 'Village Clinic' }
];

export const newsList = [
  { id: 1, title: 'Admissions Open 2025', urgent: true, date: 'Today' },
  { id: 2, title: 'Workshop: Advanced Cardiac Life Support', urgent: false, date: 'Oct 18' },
  { id: 3, title: 'Internship Placements Announced', urgent: false, date: 'Oct 20' }
];

export const documents = [
  { id: 1, name: 'Prospectus 2025', url: '/docs/prospectus-2025.pdf' },
  { id: 2, name: 'Academic Calendar', url: '/docs/academic-calendar.pdf' },
  { id: 3, name: 'Fee Structure', url: '/docs/fee-structure.pdf' }
];

