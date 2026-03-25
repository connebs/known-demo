export type Session = {
  id: string;
  name: string;
  location: string;
  date: string;
  feedbackGiven: boolean;
};

export const sessions: Session[] = [
  { id: '1', name: 'Alex', location: 'Bar Primi', date: 'Tonight, 8 PM', feedbackGiven: false },
  { id: '2', name: 'Jordan', location: 'Blue Bottle Coffee', date: 'Yesterday, 7 PM', feedbackGiven: true },
  { id: '3', name: 'Sam', location: 'The Smith', date: 'Mar 22, 6:30 PM', feedbackGiven: false },
  { id: '4', name: 'Riley', location: 'Westlight', date: 'Mar 20, 8 PM', feedbackGiven: true },
  { id: '5', name: 'Morgan', location: 'Dante', date: 'Mar 18, 7:30 PM', feedbackGiven: true },
];

export function getSession(id: string): Session | undefined {
  return sessions.find((s) => s.id === id);
}
