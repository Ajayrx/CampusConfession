import { useState, useEffect } from 'react';
import { Confession, ConfessionTag, ReactionType } from '@/types/confession';
import { supabase } from '@/integrations/supabase/client';

// Mock data for demo - in real app this would come from backend
const mockConfessions: Confession[] = [
  {
    id: '1',
    pseudonym: 'AnxiousOwl492',
    content: 'Third semester and I still have no idea what I\'m doing with my life. Everyone else seems so confident about their career paths while I\'m here questioning every decision I\'ve ever made. Anyone else feeling completely lost? 😭',
    tag: 'ExamStress',
    timestamp: Date.now() - 1000 * 60 * 15, // 15 minutes ago
    reactions: { heart: 23, laugh: 5, cry: 18, eyes: 12, fire: 3 }
  },
  {
    id: '2',
    pseudonym: 'LonelyTiger689',
    content: 'There\'s this person in my CS class who always sits in the front row. They have the most beautiful smile and I\'ve been wanting to talk to them for months but I\'m too shy. How do people even approach their crushes without dying of embarrassment?',
    tag: 'Crush',
    timestamp: Date.now() - 1000 * 60 * 45, // 45 minutes ago
    reactions: { heart: 156, laugh: 23, cry: 8, eyes: 67, fire: 89 }
  },
  {
    id: '3',
    pseudonym: 'HungryBear203',
    content: 'Today the mess served something that looked like food but tasted like cardboard mixed with disappointment. I swear they\'re trying to make us appreciate home cooking even more. Miss you, mom\'s rajma chawal 😢',
    tag: 'MessFood',
    timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    reactions: { heart: 89, laugh: 234, cry: 45, eyes: 12, fire: 6 }
  },
  {
    id: '4',
    pseudonym: 'StressedPenguin777',
    content: 'Professor said "this will be easy" and now I\'m staring at this assignment like it\'s written in ancient hieroglyphics. Why do they always say it\'s easy when it clearly requires a PhD to understand? 📚💀',
    tag: 'ProfessorProblems',
    timestamp: Date.now() - 1000 * 60 * 60 * 4, // 4 hours ago
    reactions: { heart: 45, laugh: 123, cry: 67, eyes: 34, fire: 12 }
  },
  {
    id: '5',
    pseudonym: 'MidnightOwl445',
    content: 'Roommate brought their partner over AGAIN and I had to pretend to be asleep for 3 hours. Can\'t wait to get my own place... or at least some good noise-canceling headphones 🎧',
    tag: 'HostelLife',
    timestamp: Date.now() - 1000 * 60 * 60 * 6, // 6 hours ago
    reactions: { heart: 67, laugh: 189, cry: 23, eyes: 89, fire: 45 }
  }
];

export function useConfessions() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch confessions from Supabase
  const fetchConfessions = async () => {
    try {
      const { data, error } = await supabase
        .from('confessions')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      const formattedConfessions: Confession[] = data.map(item => ({
        id: item.id,
        pseudonym: item.pseudonym,
        content: item.content,
        tag: item.tag as ConfessionTag,
        timestamp: new Date(item.created_at).getTime(),
        reactions: item.reactions as any,
        imageURL: item.image_url
      }));
      
      setConfessions(formattedConfessions);
    } catch (error) {
      console.error('Error fetching confessions:', error);
      // Fallback to mock data if needed
      setConfessions(mockConfessions);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchConfessions();
  }, []);

  const addConfession = async (content: string, tag: ConfessionTag, pseudonym: string) => {
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('confessions')
        .insert([{
          pseudonym,
          content,
          tag,
          reactions: { heart: 0, laugh: 0, cry: 0, eyes: 0, fire: 0 }
        }])
        .select()
        .single();
      
      if (error) throw error;
      
      const newConfession: Confession = {
        id: data.id,
        pseudonym: data.pseudonym,
        content: data.content,
        tag: data.tag as ConfessionTag,
        timestamp: new Date(data.created_at).getTime(),
        reactions: data.reactions as any,
        imageURL: data.image_url
      };

      setConfessions(prev => [newConfession, ...prev]);
    } catch (error) {
      console.error('Error adding confession:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addReaction = async (confessionId: string, reactionType: ReactionType) => {
    try {
      // Optimistically update UI
      setConfessions(prev => 
        prev.map(confession => 
          confession.id === confessionId
            ? {
                ...confession,
                reactions: {
                  ...confession.reactions,
                  [reactionType]: confession.reactions[reactionType] + 1
                }
              }
            : confession
        )
      );

      // Update in database
      const confession = confessions.find(c => c.id === confessionId);
      if (confession) {
        const updatedReactions = {
          ...confession.reactions,
          [reactionType]: confession.reactions[reactionType] + 1
        };

        const { error } = await supabase
          .from('confessions')
          .update({ reactions: updatedReactions })
          .eq('id', confessionId);

        if (error) throw error;
      }
    } catch (error) {
      console.error('Error updating reaction:', error);
      // Revert optimistic update on error
      setConfessions(prev => 
        prev.map(confession => 
          confession.id === confessionId
            ? {
                ...confession,
                reactions: {
                  ...confession.reactions,
                  [reactionType]: confession.reactions[reactionType] - 1
                }
              }
            : confession
        )
      );
    }
  };

  const filterConfessions = (filter: ConfessionTag | 'all') => {
    if (filter === 'all') return confessions;
    return confessions.filter(confession => confession.tag === filter);
  };

  return {
    confessions,
    isLoading,
    addConfession,
    addReaction,
    filterConfessions
  };
}