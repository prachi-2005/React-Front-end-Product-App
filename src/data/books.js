const books = [
  {
    id: 1,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 299,
    isbn: "9780857197689",
    description: "Timeless lessons on wealth, greed, and happiness. Morgan Housel shares 19 short stories exploring the strange ways people think about money and teaches you how to make better sense of one of life's most important topics."
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    price: 499,
    isbn: "9780735211292",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. James Clear reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results."
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 399,
    isbn: "9781612680194",
    description: "What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not! Robert Kiyosaki shares the story of his two dads and the financial philosophies that shaped his thinking."
  },
  {
    id: 4,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 249,
    isbn: "9780062315007",
    description: "A magical fable about following your dream. Paulo Coelho's masterwork tells the story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure as extravagant as any ever found."
  },
  {
    id: 5,
    title: "Ikigai",
    author: "Héctor García",
    price: 349,
    isbn: "9780143130727",
    description: "The Japanese Secret to a Long and Happy Life. This international bestseller reveals the secrets of the world's longest-living people and shows you how finding your ikigai can lead to a more fulfilling life."
  },
  {
    id: 6,
    title: "Do Epic Shit",
    author: "Ankur Warikoo",
    price: 249,
    isbn: "9789391165260",
    description: "Ankur Warikoo distills key ideas about success, failure, money, relationships, and learning in this thought-provoking book. It is a collection of ideas that will help you think, reflect, and act."
  },
  {
    id: 7,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    price: 399,
    isbn: "9780062457714",
    description: "A Counterintuitive Approach to Living a Good Life. Mark Manson argues that improving our lives hinges not on our ability to turn lemons into lemonade, but on learning to stomach lemons better."
  },
  {
    id: 8,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 199,
    isbn: "9781585424337",
    description: "The landmark bestseller—now revised and updated for the 21st century. Napoleon Hill's thirteen-step program is a powerful and practical guide to achieving wealth and success."
  },
  {
    id: 9,
    title: "Deep Work",
    author: "Cal Newport",
    price: 449,
    isbn: "9781455586691",
    description: "Rules for Focused Success in a Distracted World. Cal Newport makes the case that deep work—the ability to focus without distraction on cognitively demanding tasks—is becoming increasingly rare and increasingly valuable."
  },
  {
    id: 10,
    title: "The Power of Your Subconscious Mind",
    author: "Joseph Murphy",
    price: 199,
    isbn: "9780735204553",
    description: "Dr. Joseph Murphy reveals the vast influences of the subconscious mind on every aspect of your life. This classic guide shows you how to harness its power for personal transformation."
  },
  {
    id: 11,
    title: "Can't Hurt Me",
    author: "David Goggins",
    price: 599,
    isbn: "9781544512273",
    description: "Master Your Mind and Defy the Odds. David Goggins shares his astonishing life story and reveals that most of us tap into only 40% of our capabilities. He calls upon us to embrace suffering and push past our limits."
  },
  {
    id: 12,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 499,
    isbn: "9780062316097",
    description: "A Brief History of Humankind. Yuval Noah Harari explores how biology and history have defined us and enhanced our understanding of what it means to be human."
  },
  {
    id: 13,
    title: "The Monk Who Sold His Ferrari",
    author: "Robin Sharma",
    price: 249,
    isbn: "9780062515674",
    description: "A fable about fulfilling your dreams and reaching your destiny. Robin Sharma tells the extraordinary story of Julian Mantle, a lawyer forced to confront the spiritual crisis of his out-of-balance life."
  },
  {
    id: 14,
    title: "You Can Win",
    author: "Shiv Khera",
    price: 299,
    isbn: "9788122205015",
    description: "A Step-by-Step Tool for Top Achievers. Shiv Khera presents winning strategies that can help you build confidence, improve relationships, and achieve success in your personal and professional life."
  },
  {
    id: 15,
    title: "Wings of Fire",
    author: "A.P.J. Abdul Kalam",
    price: 299,
    isbn: "9788173711466",
    description: "An Autobiography of APJ Abdul Kalam. The former President of India traces his journey from a small-town boy in Rameswaram to the country's most important scientist and leader."
  },
  {
    id: 16,
    title: "The 5 AM Club",
    author: "Robin Sharma",
    price: 399,
    isbn: "9781443456623",
    description: "Own Your Morning. Elevate Your Life. Robin Sharma reveals how rising at 5 AM and following a specific morning routine can transform your productivity, health, and happiness."
  },
  {
    id: 17,
    title: "Start With Why",
    author: "Simon Sinek",
    price: 499,
    isbn: "9781591846444",
    description: "How Great Leaders Inspire Everyone to Take Action. Simon Sinek explores how leaders can inspire cooperation, trust, and change by starting with the fundamental question: Why?"
  },
  {
    id: 18,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    price: 399,
    isbn: "9780747532699",
    description: "The first novel in the Harry Potter series. Follow Harry Potter, an ordinary boy who discovers he is a wizard and enters the magical world of Hogwarts School of Witchcraft and Wizardry."
  },
  {
    id: 19,
    title: "The Rudest Book Ever",
    author: "Shwetabh Gangwar",
    price: 299,
    isbn: "9780143448723",
    description: "This book is a no-nonsense guide by Shwetabh Gangwar that challenges the way you think about life, people, and yourself. It offers a refreshingly blunt perspective on handling modern life's problems."
  },
  {
    id: 20,
    title: "Don't Believe Everything You Think",
    author: "Joseph Nguyen",
    price: 199,
    isbn: "9798986406008",
    description: "Why Your Thinking Is The Beginning & End Of Suffering. Joseph Nguyen explores the root cause of our psychological suffering—our own thinking—and how to transcend it to find lasting peace."
  }
];

// Add cover URLs based on ISBN
books.forEach(book => {
  book.cover = `https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`;
  book.coverLarge = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
});

export default books;
