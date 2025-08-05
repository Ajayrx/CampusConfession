export type ConfessionTag = 
  | 'ExamStress'
  | 'HostelLife' 
  | 'RelationshipDrama'
  | 'MessFood'
  | 'Crush'
  | 'PlacementPressure'
  | 'Funny'
  | 'TrueStory'
  | 'MentalHealth'
  | 'ProfessorProblems'
  | 'FriendshipGoals'
  | 'CollegeMemes'
  | 'LateNightThoughts'
  | 'Homesick';

export type ReactionType = 'heart' | 'laugh' | 'cry' | 'eyes' | 'fire';

export interface Reactions {
  heart: number;
  laugh: number;
  cry: number;
  eyes: number;
  fire: number;
}

export interface Confession {
  id: string;
  pseudonym: string;
  content: string;
  tag: ConfessionTag;
  timestamp: number;
  reactions: Reactions;
  imageURL?: string;
}

export const tagDisplayNames: Record<ConfessionTag, string> = {
  ExamStress: 'Exam Stress',
  HostelLife: 'Hostel Life',
  RelationshipDrama: 'Relationship Drama',
  MessFood: 'Mess Food',
  Crush: 'Crush',
  PlacementPressure: 'Placement Pressure',
  Funny: 'Funny',
  TrueStory: 'True Story',
  MentalHealth: 'Mental Health',
  ProfessorProblems: 'Professor Problems',
  FriendshipGoals: 'Friendship Goals',
  CollegeMemes: 'College Memes',
  LateNightThoughts: 'Late Night Thoughts',
  Homesick: 'Homesick'
};

export const tagColors: Record<ConfessionTag, string> = {
  ExamStress: 'bg-red-500/20 text-red-400 border-red-500/30',
  HostelLife: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  RelationshipDrama: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  MessFood: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Crush: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  PlacementPressure: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Funny: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  TrueStory: 'bg-green-500/20 text-green-400 border-green-500/30',
  MentalHealth: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  ProfessorProblems: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  FriendshipGoals: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  CollegeMemes: 'bg-lime-500/20 text-lime-400 border-lime-500/30',
  LateNightThoughts: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  Homesick: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
};