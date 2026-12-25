
const events = [
  {
    id: 1,
    title: "Web Development Workshop",
    description: "Learn the basics of HTML, CSS, and React by building your first website with other beginners.",
    location: "Addis Ababa",
    category: "Technology",
    date: "2027-01-10"
  },
  {
    id: 2,
    title: "Campus Music Festival",
    description: "Enjoy an exciting day of live performances, music, and entertainment with students.",
    location: "Bishoftu",
    category: "Music",
    date: "2027-01-12"
  },
  {
    id: 3,
    title: "Student Entrepreneurship Meetup",
    description: "Meet young entrepreneurs, exchange business ideas, and learn how to start a small business.",
    location: "Adama",
    category: "Business",
    date: "2027-01-14"
  },
  {
    id: 4,
    title: "Digital Skills Training",
    description: "Improve your computer skills and discover useful digital tools for education and work.",
    location: "Hawassa",
    category: "Education",
    date: "2027-01-16"
  },
  {
    id: 5,
    title: "Creative Arts Exhibition",
    description: "Explore paintings, photography, and creative projects made by talented young artists.",
    location: "Dire Dawa",
    category: "Art",
    date: "2027-01-18"
  },
  {
    id: 6,
    title: "Community Clean-Up Day",
    description: "Join volunteers to clean public spaces and make our community healthier and more beautiful.",
    location: "Bahir Dar",
    category: "Community",
    date: "2027-01-20"
  }
];

export async function getEvents() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const savedEvents = JSON.parse(
        localStorage.getItem('events') || '[]'
      );

      resolve([...savedEvents, ...events]);
    }, 500);
  });
}