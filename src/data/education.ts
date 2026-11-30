export const education = {
  school: 'Western University',
  degree: 'Honours Specialization in Computer Science',
  years: '2024 to 2028 (expected), now in third year',
  place: 'London, Canada',
  gpa: '3.7 / 4.0',
  honours: ['Dean’s List 2024', 'Dean’s List 2025', 'Scholarship of Distinction'],
  /** Courses taken, by year. Codes match the Western calendar. */
  coursework: [
    {
      year: 'Year 1',
      courses: [
        { code: 'CS 1020', title: 'Foundations of Computer Science' },
        { code: 'CS 1027', title: 'Computer Science Fundamentals II' },
        { code: 'CS 1033', title: 'Multimedia and Communications I' },
        { code: 'Calculus 1000', title: 'Calculus I' },
        { code: 'Math 1600', title: 'Linear Algebra I' },
      ],
    },
    {
      year: 'Year 2',
      courses: [
        { code: 'CS 2208', title: 'Fundamentals of Computer Organization' },
        { code: 'CS 2209', title: 'Applied Logic for Computer Science' },
        { code: 'CS 2210', title: 'Data Structures and Algorithms' },
        { code: 'CS 2211', title: 'Software Tools and Systems Programming' },
        { code: 'CS 2212', title: 'Introduction to Software Engineering' },
        { code: 'CS 2214', title: 'Discrete Structures for Computing' },
        { code: 'Stats 2244', title: 'Statistics for Science' },
      ],
    },
    {
      year: 'Year 3',
      courses: [
        { code: 'CS 3305', title: 'Operating Systems' },
        { code: 'CS 3307', title: 'Object-Oriented Design and Analysis' },
        { code: 'CS 3331', title: 'Foundations of Computer Science I' },
        { code: 'CS 3350', title: 'Computer Organization' },
      ],
    },
  ],
  certifications: ['CompTIA Security+', 'Machine Learning Specialization (DeepLearning.AI)', 'CS50x (Harvard)'],
} as const
