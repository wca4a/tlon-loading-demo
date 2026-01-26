export interface Message {
  id: string;
  username: string;
  avatar: string;
  avatarColor: string;
  content: string;
  timestamp: string;
  time: string;
}

export const mockMessages: Message[] = [
  {
    id: '1',
    username: 'alice',
    avatar: 'A',
    avatarColor: '#3B82F6',
    content: 'Hey everyone! How are things going with the new feature?',
    timestamp: '2024-01-15T10:30:00Z',
    time: '10:30'
  },
  {
    id: '2',
    username: 'bob',
    avatar: 'B',
    avatarColor: '#10B981',
    content: 'Looking good so far! Just finished the wireframes.',
    timestamp: '2024-01-15T10:32:00Z',
    time: '10:32'
  },
  {
    id: '3',
    username: 'charlie',
    avatar: 'C',
    avatarColor: '#F59E0B',
    content: 'Nice work team. The user testing went really well yesterday.',
    timestamp: '2024-01-15T10:35:00Z',
    time: '10:35'
  },
  {
    id: '4',
    username: 'diana',
    avatar: 'D',
    avatarColor: '#EF4444',
    content: 'That\'s awesome! I love the direction we\'re heading.',
    timestamp: '2024-01-15T10:38:00Z',
    time: '10:38'
  },
  {
    id: '5',
    username: 'evan',
    avatar: 'E',
    avatarColor: '#8B5CF6',
    content: 'Should we schedule a sync for later today?',
    timestamp: '2024-01-15T10:40:00Z',
    time: '10:40'
  },
  {
    id: '6',
    username: 'fiona',
    avatar: 'F',
    avatarColor: '#06B6D4',
    content: 'Yes! I have some updates to share on the design system.',
    timestamp: '2024-01-15T10:42:00Z',
    time: '10:42'
  },
  {
    id: '7',
    username: 'george',
    avatar: 'G',
    avatarColor: '#84CC16',
    content: 'Perfect timing. I just pushed the latest changes to staging.',
    timestamp: '2024-01-15T10:45:00Z',
    time: '10:45'
  },
  {
    id: '8',
    username: 'helen',
    avatar: 'H',
    avatarColor: '#F97316',
    content: 'Great! I\'ll test it out and let you know how it looks.',
    timestamp: '2024-01-15T10:48:00Z',
    time: '10:48'
  },
  {
    id: '9',
    username: 'ian',
    avatar: 'I',
    avatarColor: '#EC4899',
    content: 'The performance improvements are looking solid.',
    timestamp: '2024-01-15T10:50:00Z',
    time: '10:50'
  },
  {
    id: '10',
    username: 'jane',
    avatar: 'J',
    avatarColor: '#14B8A6',
    content: 'Should we document these changes in our wiki?',
    timestamp: '2024-01-15T10:52:00Z',
    time: '10:52'
  },
  {
    id: '11',
    username: 'kevin',
    avatar: 'K',
    avatarColor: '#F59E0B',
    content: 'Absolutely! I can help with that documentation.',
    timestamp: '2024-01-15T10:55:00Z',
    time: '10:55'
  },
  {
    id: '12',
    username: 'laura',
    avatar: 'L',
    avatarColor: '#8B5CF6',
    content: 'The new UI components are working beautifully.',
    timestamp: '2024-01-15T10:58:00Z',
    time: '10:58'
  },
  {
    id: '13',
    username: 'mike',
    avatar: 'M',
    avatarColor: '#EF4444',
    content: 'I love how responsive everything feels now.',
    timestamp: '2024-01-15T11:00:00Z',
    time: '11:00'
  },
  {
    id: '14',
    username: 'nina',
    avatar: 'N',
    avatarColor: '#10B981',
    content: 'Ready to ship this to production?',
    timestamp: '2024-01-15T11:02:00Z',
    time: '11:02'
  },
  {
    id: '15',
    username: 'oscar',
    avatar: 'O',
    avatarColor: '#3B82F6',
    content: 'Let\'s do one more round of testing first.',
    timestamp: '2024-01-15T11:05:00Z',
    time: '11:05'
  },
  {
    id: '16',
    username: 'penny',
    avatar: 'P',
    avatarColor: '#F97316',
    content: 'Agreed! Better safe than sorry.',
    timestamp: '2024-01-15T11:07:00Z',
    time: '11:07'
  }
];

export const generateMoreMessages = (startId: number, count: number): Message[] => {
  const names = ['alex', 'sam', 'jordan', 'casey', 'riley', 'taylor', 'morgan', 'jamie'];
  const avatars = ['A', 'S', 'J', 'C', 'R', 'T', 'M', 'J'];
  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];
  const contents = [
    'Sounds like a plan!',
    'I agree with that approach.',
    'Let me know if you need any help.',
    'This is looking really promising.',
    'Good point, we should consider that.',
    'I\'ll get that done today.',
    'Thanks for the update!',
    'Looking forward to seeing the results.',
    'That makes sense to me.',
    'Great work everyone!'
  ];

  return Array.from({ length: count }, (_, i) => {
    const id = startId + i;
    const hour = Math.floor(Math.random() * 12) + 9; // 9-20 (9am-8pm)
    const minute = Math.floor(Math.random() * 60);
    const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    const nameIndex = Math.floor(Math.random() * names.length);
    
    return {
      id: id.toString(),
      username: names[nameIndex],
      avatar: avatars[nameIndex],
      avatarColor: colors[nameIndex],
      content: contents[Math.floor(Math.random() * contents.length)],
      timestamp: `2024-01-15T${time}:00Z`,
      time
    };
  });
};
