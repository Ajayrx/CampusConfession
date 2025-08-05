import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { PostComposer } from '@/components/PostComposer';
import { ConfessionCard } from '@/components/ConfessionCard';
import { ConfessionTag } from '@/types/confession';
import { useConfessions } from '@/hooks/useConfessions';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

const Index = () => {
  const [activeFilter, setActiveFilter] = useState<ConfessionTag | 'all'>('all');
  const [isPostingOpen, setIsPostingOpen] = useState(false);
  const { confessions, isLoading, addConfession, addReaction, filterConfessions } = useConfessions();
  const { toast } = useToast();

  const filteredConfessions = filterConfessions(activeFilter);

  const handleSubmitConfession = async (content: string, tag: ConfessionTag, pseudonym: string) => {
    try {
      await addConfession(content, tag, pseudonym);
      setIsPostingOpen(false); // Close posting section after successful post
      toast({
        title: "Confession posted!",
        description: "Your anonymous confession has been shared safely.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post confession. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleReaction = (confessionId: string, reactionType: any) => {
    addReaction(confessionId, reactionType);
  };

  // Handle header visibility on scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const updateHeaderVisibility = () => {
      const header = document.getElementById('header');
      if (!header) return;
      
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
      } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateHeaderVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateHeaderVisibility);
  }, []);

  return (
    <div className="min-h-screen bg-confession-background pt-[220px] sm:pt-[240px]">
      <Header 
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        totalConfessions={confessions.length}
      />

      {/* Floating Add Post Button with Modal */}
      <Dialog open={isPostingOpen} onOpenChange={setIsPostingOpen}>
        <DialogTrigger asChild>
          <button
            className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-confession-gradient rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-white text-xl hover:scale-110"
            aria-label="Create new confession"
          >
            📝
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-confession-card border-confession-border">
          <PostComposer 
            onSubmit={handleSubmitConfession}
            isLoading={isLoading}
            onClose={() => setIsPostingOpen(false)}
          />
        </DialogContent>
      </Dialog>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
          {filteredConfessions.length === 0 ? (
            <div className="text-center py-8 sm:py-12 break-inside-avoid">
              <div className="bg-confession-card rounded-2xl p-6 sm:p-8 border border-confession-border shadow-lg">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-full bg-confession-gradient flex items-center justify-center text-2xl sm:text-3xl shadow-lg">
                  ✨
                </div>
                <p className="text-muted-foreground text-base sm:text-lg font-medium">
                  {activeFilter === 'all' 
                    ? "No confessions yet. Be the first to share something cute!"
                    : `No confessions found for #${activeFilter}`
                  }
                </p>
              </div>
            </div>
          ) : (
            filteredConfessions.map((confession, index) => (
              <div 
                key={confession.id} 
                className="break-inside-avoid mb-4 sm:mb-6 animate-in fade-in-50 slide-in-from-bottom-4"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <ConfessionCard
                  confession={confession}
                  onReaction={handleReaction}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
