import { useState } from 'react';
import { Send, RefreshCw, Tag } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ConfessionTag, tagDisplayNames } from '@/types/confession';
import { getPseudonymFromStorage, regeneratePseudonym } from '@/utils/pseudonymGenerator';

interface PostComposerProps {
  onSubmit: (content: string, tag: ConfessionTag, pseudonym: string) => void;
  isLoading?: boolean;
  onClose?: () => void;
}

export function PostComposer({ onSubmit, isLoading, onClose }: PostComposerProps) {
  const [content, setContent] = useState('');
  const [selectedTag, setSelectedTag] = useState<ConfessionTag | ''>('');
  const [pseudonym, setPseudonym] = useState(getPseudonymFromStorage);

  const handleSubmit = () => {
    if (!content.trim() || !selectedTag) return;
    
    onSubmit(content.trim(), selectedTag, pseudonym);
    setContent('');
    setSelectedTag('');
  };

  const handleRegeneratePseudonym = () => {
    const newPseudonym = regeneratePseudonym();
    setPseudonym(newPseudonym);
  };

  const tagOptions = Object.entries(tagDisplayNames) as [ConfessionTag, string][];

  return (
    <Card className="bg-confession-card border-confession-border sticky top-4 z-10">
      <div className="p-4 sm:p-6">
        <div className="space-y-4">
            {/* Pseudonym Preview */}
            <div className="flex items-center justify-between p-3 bg-confession-card-hover rounded-lg border border-confession-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-confession-gradient flex items-center justify-center text-white font-bold text-sm">
                  {pseudonym.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">You'll appear as</p>
                  <p className="font-semibold text-confession-primary">{pseudonym}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRegeneratePseudonym}
                className="text-confession-secondary hover:text-confession-accent"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>

            {/* Tag Selection */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Choose a topic
              </label>
              <Select value={selectedTag} onValueChange={(value) => setSelectedTag(value as ConfessionTag)}>
                <SelectTrigger className="bg-confession-card-hover border-confession-border">
                  <SelectValue placeholder="Select a tag..." />
                </SelectTrigger>
                <SelectContent className="bg-confession-card border-confession-border">
                  {tagOptions.map(([tag, displayName]) => (
                    <SelectItem key={tag} value={tag} className="hover:bg-confession-card-hover">
                      #{displayName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Content Input */}
            <div>
              <Textarea
                placeholder="What's on your mind? Share anonymously..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[120px] bg-confession-card-hover border-confession-border resize-none text-foreground placeholder:text-muted-foreground"
                maxLength={1000}
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-muted-foreground">
                  {content.length}/1000 characters
                </span>
                {selectedTag && (
                  <Badge variant="outline" className="text-confession-secondary border-confession-secondary">
                    #{tagDisplayNames[selectedTag]}
                  </Badge>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={onClose}
                variant="ghost"
                className="flex-1 text-sm sm:text-base"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!content.trim() || !selectedTag || isLoading}
                className="flex-1 bg-confession-gradient hover:bg-confession-gradient-accent text-white text-sm sm:text-base"
              >
                <Send className="w-4 h-4 mr-2" />
                {isLoading ? 'Posting...' : 'Post Confession'}
              </Button>
            </div>
        </div>
      </div>
    </Card>
  );
}