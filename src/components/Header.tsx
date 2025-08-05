import { MessageSquare, Filter, TrendingUp, Menu, HelpCircle, X, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { ConfessionTag, tagDisplayNames } from '@/types/confession';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface HeaderProps {
  activeFilter: ConfessionTag | 'all';
  onFilterChange: (filter: ConfessionTag | 'all') => void;
  totalConfessions: number;
}

export function Header({ activeFilter, onFilterChange, totalConfessions }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [donationOpen, setDonationOpen] = useState(false);
  const [donationAmount] = useState(10); // Hardcoded amount collected
  const { toast } = useToast();
  const allTags: ConfessionTag[] = ['ExamStress', 'HostelLife', 'RelationshipDrama', 'MessFood', 'Crush', 'PlacementPressure', 'Funny', 'TrueStory', 'MentalHealth', 'ProfessorProblems', 'FriendshipGoals', 'CollegeMemes', 'LateNightThoughts', 'Homesick'];

  const copyUpiId = () => {
    navigator.clipboard.writeText('9078856561@ptsbi');
    toast({
      title: "UPI ID Copied!",
      description: "UPI ID has been copied to clipboard.",
    });
  };

  return (
    <>
      <div className="bg-confession-card border-b border-confession-border fixed top-0 left-0 right-0 z-20 backdrop-blur-sm bg-confession-card/80 transform transition-transform duration-300" id="header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
          {/* Top bar with logo and theme toggle */}
          <div className="flex justify-between items-center mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-confession-gradient flex items-center justify-center">
              <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-confession-gradient bg-clip-text text-transparent">
              CampusConfessions
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {/* Donation Button */}
            <Dialog open={donationOpen} onOpenChange={setDonationOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 rounded-full bg-confession-gradient hover:bg-confession-gradient/90 text-white shadow-lg"
                >
                  ₹
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-confession-card border-confession-border">
                <div className="p-6 space-y-6">
                  {/* Header */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold text-confession-primary">
                      Help us get our domain: campusio.in
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Support our community project by donating any amount.
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-confession-primary">
                        ₹{donationAmount} / ₹1499
                      </span>
                    </div>
                    <Progress value={(donationAmount / 1499) * 100} className="h-3" />
                  </div>

                  {/* Payment Details */}
                  <div className="space-y-4">
                    <div className="p-4 bg-confession-card-hover rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">UPI ID:</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-mono">9078856561@ptsbi</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={copyUpiId}
                            className="h-8 w-8 p-0 hover:bg-confession-primary/20"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Name:</span>
                        <span className="text-sm font-mono">Ajay Bala</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Contact No:</span>
                        <span className="text-sm font-mono">9078856561</span>
                      </div>
                    </div>
                  </div>

                  {/* Close Button */}
                  <div className="flex justify-center">
                    <Button
                      variant="outline"
                      onClick={() => setDonationOpen(false)}
                      className="flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Close
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Help Popover */}
            <Popover open={helpOpen} onOpenChange={setHelpOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 rounded-full bg-confession-gradient hover:bg-confession-gradient/90 text-white shadow-lg"
                >
                  <HelpCircle className="w-4 h-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0 bg-confession-card border-confession-border shadow-xl z-50" align="end">
                <div className="p-4 space-y-4">
                  {/* Guidelines */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full bg-confession-gradient flex items-center justify-center">
                        <span className="text-white text-xs">💝</span>
                      </div>
                      <h4 className="font-semibold text-confession-primary">Guidelines</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <span className="text-confession-primary">🌸</span>
                        Be respectful and kind
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-confession-primary">🎭</span>
                        Keep it anonymous - no personal info
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-confession-primary">🏷️</span>
                        Use appropriate tags for your posts
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-confession-border pt-4">
                    {/* Help Section */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full bg-confession-gradient flex items-center justify-center">
                        <span className="text-white text-xs">💕</span>
                      </div>
                      <h4 className="font-semibold text-confession-primary">Need Help?</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      If you're struggling, reach out - you're not alone! 💗
                    </p>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2 p-2 bg-confession-card-hover rounded-lg">
                        <span>🆘</span>
                        <span>National Suicide Prevention: 988</span>
                      </div>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            <ThemeToggle />
          </div>
          </div>

          {/* Subtitle */}
          <div className="text-center mb-3 sm:mb-4">
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto px-2">
              Your safe space to share thoughts, rants, and confessions anonymously. 
              Connect with fellow students without judgment.
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 mb-4 sm:mb-6 flex-wrap">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-confession-primary" />
              <span className="text-xs sm:text-sm text-muted-foreground">
                {totalConfessions.toLocaleString()} confessions shared
              </span>
            </div>
            <Badge variant="outline" className="bg-confession-gradient text-white border-none text-xs sm:text-sm">
              Anonymous & Safe
            </Badge>
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden flex justify-center mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-confession-primary hover:bg-confession-primary/20"
            >
              <Menu className="w-4 h-4 mr-2" />
              Filter Tags
            </Button>
          </div>

          {/* Filter Tags - Desktop */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-2">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onFilterChange('all')}
              className={activeFilter === 'all' ? 'bg-confession-primary text-white hover:bg-confession-primary/90' : 'text-confession-primary hover:bg-confession-primary/20'}
            >
              <Filter className="w-4 h-4 mr-1" />
              All
            </Button>
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={activeFilter === tag ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onFilterChange(tag)}
                className={activeFilter === tag ? 'bg-confession-primary text-white hover:bg-confession-primary/90' : 'text-confession-primary hover:bg-confession-primary/20'}
              >
                #{tagDisplayNames[tag]}
              </Button>
            ))}
          </div>

          {/* Filter Tags - Mobile */}
          {mobileMenuOpen && (
            <div className="sm:hidden grid grid-cols-2 gap-2 mt-4">
              <Button
                variant={activeFilter === 'all' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => {
                  onFilterChange('all');
                  setMobileMenuOpen(false);
                }}
                className={activeFilter === 'all' ? 'bg-confession-primary text-white hover:bg-confession-primary/90' : 'text-confession-primary hover:bg-confession-primary/20'}
              >
                <Filter className="w-4 h-4 mr-1" />
                All
              </Button>
              {allTags.map((tag) => (
                <Button
                  key={tag}
                  variant={activeFilter === tag ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => {
                    onFilterChange(tag);
                    setMobileMenuOpen(false);
                  }}
                  className={activeFilter === tag ? 'bg-confession-primary text-white hover:bg-confession-primary/90' : 'text-confession-primary hover:bg-confession-primary/20'}
                >
                  #{tagDisplayNames[tag]}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}