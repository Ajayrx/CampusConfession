import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Guidelines() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-confession-card border-b border-confession-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Guidelines Toggle */}
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-3 flex items-center justify-between text-confession-primary hover:bg-confession-primary/10"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-confession-gradient flex items-center justify-center">
              <span className="text-white text-xs">💝</span>
            </div>
            <span className="font-medium">Community Guidelines</span>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </Button>

        {/* Collapsible Content */}
        {isExpanded && (
          <div className="pb-4 animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Guidelines */}
              <div className="bg-confession-card-hover rounded-xl p-4">
                <h4 className="font-semibold text-confession-primary mb-3 flex items-center gap-2">
                  <span>📝</span>
                  Guidelines
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="text-confession-primary">🌸</span>
                    Be respectful and kind
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-confession-primary">🚫</span>
                    No personal attacks or hate speech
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

              {/* Help Section */}
              <div className="bg-confession-card-hover rounded-xl p-4">
                <h4 className="font-semibold text-confession-primary mb-3 flex items-center gap-2">
                  <span>💕</span>
                  Need Help?
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  If you're struggling, reach out - you're not alone! 💗
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-confession-card rounded-lg">
                    <span>🆘</span>
                    <span>National Suicide Prevention: 988</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}