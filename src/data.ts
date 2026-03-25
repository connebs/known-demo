export type Session = {
  id: string;
  name: string;
  location: string;
  date: string;
  feedbackGiven: boolean;
  avatarUrl: string;
  backgroundUrl: string;
};

export const sessions: Session[] = [
  {
    id: '1',
    name: 'Alex',
    location: 'Bar Primi',
    date: 'Tonight, 8 PM',
    feedbackGiven: false,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    backgroundUrl: 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800&q=80',
  },
  {
    id: '2',
    name: 'Jordan',
    location: 'Blue Bottle Coffee',
    date: 'Yesterday, 7 PM',
    feedbackGiven: true,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    backgroundUrl: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80',
  },
  {
    id: '3',
    name: 'Sam',
    location: 'The Smith',
    date: 'Mar 22, 6:30 PM',
    feedbackGiven: false,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    backgroundUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  },
  {
    id: '4',
    name: 'Riley',
    location: 'Westlight',
    date: 'Mar 20, 8 PM',
    feedbackGiven: true,
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    backgroundUrl: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80',
  },
  {
    id: '5',
    name: 'Morgan',
    location: 'Dante',
    date: 'Mar 18, 7:30 PM',
    feedbackGiven: true,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    backgroundUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80',
  },
];

export function getSession(id: string): Session | undefined {
  return sessions.find((s) => s.id === id);
}
