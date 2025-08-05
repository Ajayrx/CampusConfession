import { Heart, Laugh, Frown, Eye, Flame } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Confession, ReactionType, tagDisplayNames, tagColors } from '@/types/confession';
import { formatDistanceToNow } from 'date-fns';

interface ConfessionCardProps {
  confession: Confession;
  onReaction: (confessionId: string, reactionType: ReactionType) => void;
}

const reactionIcons = {
  heart: Heart,
  laugh: Laugh,
  cry: Frown,
  eyes: Eye,
  fire: Flame
};

const reactionColors = {
  heart: 'text-reaction-heart hover:bg-reaction-heart/20',
  laugh: 'text-reaction-laugh hover:bg-reaction-laugh/20',
  cry: 'text-reaction-cry hover:bg-reaction-cry/20',
  eyes: 'text-reaction-eyes hover:bg-reaction-eyes/20',
  fire: 'text-reaction-fire hover:bg-reaction-fire/20'
};

export function ConfessionCard({ confession, onReaction }: ConfessionCardProps) {
  const timeAgo = formatDistanceToNow(new Date(confession.timestamp), { addSuffix: true });
  const [isExpanded, setIsExpanded] = useState(false);
  
  const words = confession.content.split(' ');
  const shouldShowReadMore = words.length > 25;
  const displayContent = shouldShowReadMore && !isExpanded 
    ? words.slice(0, 25).join(' ') + '...'
    : confession.content;

  return (
    <Card className="bg-confession-card border-confession-border hover:bg-confession-card-hover transition-all duration-500 hover:shadow-xl hover:shadow-confession-primary/30 hover:scale-[1.02] transform group">
      <div className="p-6 relative overflow-hidden">
        {/* Cute decorative element */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-confession-gradient opacity-10 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-700"></div>
        {/* Header */}
        <div className="flex items-center mb-4 relative z-10">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 rounded-full bg-confession-gradient flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white/20 group-hover:rotate-12 transition-transform duration-300">
              {confession.pseudonym.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-confession-primary group-hover:text-confession-accent transition-colors duration-300">{confession.pseudonym}</p>
              <p className="text-xs text-muted-foreground">{timeAgo}</p>
            </div>
          </div>
          <div className="flex items-center">
            <Badge className={`${tagColors[confession.tag]} border shadow-sm group-hover:scale-105 transition-transform duration-300`}>
              #{tagDisplayNames[confession.tag]}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="mb-4 relative z-10">
          <p className="text-foreground leading-relaxed whitespace-pre-wrap text-base lg:text-lg group-hover:text-confession-text transition-colors duration-300 break-words overflow-hidden">
            {displayContent}
          </p>
          {shouldShowReadMore && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-confession-primary hover:text-confession-accent text-sm font-medium mt-2 transition-colors duration-200"
            >
              {isExpanded ? 'Read less' : 'Read more'}
            </button>
          )}
          {confession.imageURL && (
            <img 
              src={confession.imageURL} 
              alt="Confession attachment" 
              className="mt-3 rounded-lg max-w-full h-auto shadow-md group-hover:shadow-lg transition-shadow duration-300"
            />
          )}
        </div>

        {/* Reactions */}
        <div className="flex items-center gap-2 pt-3 border-t border-confession-border relative z-10">
          {Object.entries(reactionIcons).map(([type, Icon]) => (
            <Button
              key={type}
              variant="ghost"
              size="sm"
              className={`h-9 px-3 ${reactionColors[type as ReactionType]} transition-all duration-300 hover:scale-110 active:scale-95 rounded-full shadow-sm hover:shadow-md`}
              onClick={() => onReaction(confession.id, type as ReactionType)}
            >
              <Icon className="w-4 h-4 mr-1 group-hover:animate-pulse" />
              <span className="text-sm font-medium">
                {confession.reactions[type as ReactionType] || 0}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}