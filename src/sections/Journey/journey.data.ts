// Courses shown on the timeline. Oldest first: the page shows them in this order.

export const journey = [
  { year: '2023', title: 'Introduction to Programming', place: 'Online course', note: 'First steps with Python.' },
  { year: '2024', title: 'Data Structures and Algorithms', place: 'University', note: 'Lists, trees, graphs, and complexity.' },
  { year: '2025', title: 'Web Development', place: 'Online course', note: 'HTML, CSS, JavaScript, then React.' },
]

export type Course = (typeof journey)[number]
