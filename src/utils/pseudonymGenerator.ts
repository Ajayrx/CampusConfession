const adjectives = [
  'Sleepy', 'Witty', 'Awkward', 'Lonely', 'Confused', 'Mysterious', 'Wandering', 'Silent',
  'Dreamy', 'Restless', 'Curious', 'Anxious', 'Brave', 'Clever', 'Gentle', 'Hidden',
  'Lost', 'Quiet', 'Wild', 'Wise', 'Bold', 'Calm', 'Fierce', 'Free', 'Happy',
  'Moody', 'Noble', 'Quick', 'Shy', 'Zesty', 'Chill', 'Crazy', 'Deep', 'Epic'
];

const animals = [
  'Tiger', 'Fox', 'Penguin', 'Wolf', 'Cobra', 'Eagle', 'Panda', 'Dolphin',
  'Owl', 'Bear', 'Rabbit', 'Lion', 'Monkey', 'Shark', 'Elephant', 'Deer',
  'Cat', 'Dog', 'Bird', 'Fish', 'Horse', 'Turtle', 'Snake', 'Frog',
  'Duck', 'Goose', 'Mouse', 'Rat', 'Pig', 'Cow', 'Sheep', 'Goat'
];

export function generatePseudonym(): string {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const animal = animals[Math.floor(Math.random() * animals.length)];
  const number = Math.floor(Math.random() * 900) + 100; // 3-digit number
  
  return `${adjective}${animal}${number}`;
}

export function getPseudonymFromStorage(): string {
  if (typeof window === 'undefined') return generatePseudonym();
  
  const stored = localStorage.getItem('campusConfessionsPseudonym');
  if (stored) {
    return stored;
  }
  
  const newPseudonym = generatePseudonym();
  localStorage.setItem('campusConfessionsPseudonym', newPseudonym);
  return newPseudonym;
}

export function regeneratePseudonym(): string {
  const newPseudonym = generatePseudonym();
  if (typeof window !== 'undefined') {
    localStorage.setItem('campusConfessionsPseudonym', newPseudonym);
  }
  return newPseudonym;
}