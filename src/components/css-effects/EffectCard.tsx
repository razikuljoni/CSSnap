'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { CSSEffect } from '@/lib/css-effects-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface EffectCardProps {
  effect: CSSEffect;
}

type TabId = 'preview' | 'css' | 'html';

function CopyBtn({ code, type, copied, onCopy }: {
  code: string;
  type: string;
  copied: string;
  onCopy: (c: string, t: string) => void;
}) {
  const isCopied = copied === type;
  return (
    <Button
      variant="outline"
      size="sm"
      className="h-7 text-[11px] gap-1 px-2"
      onClick={(e) => { e.stopPropagation(); onCopy(code, type); }}
    >
      {isCopied ? (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )}
      {isCopied ? 'Copied' : 'Copy'}
    </Button>
  );
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'preview', label: 'Preview' },
  { id: 'css', label: 'CSS' },
  { id: 'html', label: 'HTML' },
];

export function EffectCard({ effect }: EffectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('preview');
  const [copied, setCopied] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);
  const styleRef = useRef<HTMLStyleElement | null>(null);
  const { toast } = useToast();

  const injectStyles = useCallback(() => {
    if (styleRef.current) styleRef.current.remove();
    const style = document.createElement('style');
    style.setAttribute('data-effect', effect.id);
    style.textContent = effect.cssCode;
    styleRef.current = style;
    document.head.appendChild(style);
  }, [effect.cssCode, effect.id]);

  const cleanupStyles = useCallback(() => {
    if (styleRef.current) {
      styleRef.current.remove();
      styleRef.current = null;
    }
  }, []);

  useEffect(() => {
    injectStyles();
    return cleanupStyles;
  }, [injectStyles, cleanupStyles]);

  const handleCopy = async (code: string, type: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(type);
      toast({ title: 'Copied!', description: effect.name + ' ' + type + ' copied.', duration: 2000 });
      setTimeout(() => setCopied(''), 2000);
    } catch {
      toast({ title: 'Copy failed', description: 'Copy manually.', variant: 'destructive' });
    }
  };

  const handleOpen = useCallback(() => {
    setActiveTab('preview');
    setIsExpanded(true);
  }, []);

  return (
    <>
      <div
        className="group rounded-xl border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/20 hover:-translate-y-1 cursor-pointer"
        onClick={handleOpen}
      >
        <div
          ref={previewRef}
          className="preview-area relative min-h-[180px] flex items-center justify-center p-6 bg-gradient-to-br from-muted/50 to-muted/20 dark:from-muted/30 dark:to-muted/10 overflow-hidden"
          dangerouslySetInnerHTML={{ __html: effect.htmlPreview }}
        />
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-sm text-foreground leading-tight">{effect.name}</h3>
            <Badge variant="secondary" className="text-[11px] shrink-0 font-medium">{effect.category}</Badge>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{effect.description}</p>
          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-1.5 flex-wrap">
              {effect.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-muted dark:bg-muted/60 text-muted-foreground">{tag}</span>
              ))}
            </div>
            <Button
              variant="ghost" size="sm" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => { e.stopPropagation(); handleCopy(effect.cssCode, 'CSS'); }}
            >
              {copied === 'CSS' ? 'Copied!' : 'Copy'}
            </Button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog open={isExpanded} onOpenChange={setIsExpanded}>
        <DialogContent className="max-w-2xl w-[calc(100%-1rem)] sm:w-full max-h-[85vh] sm:max-h-[88vh] p-0 gap-0 overflow-hidden rounded-2xl sm:rounded-xl">
          {/* Header */}
          <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3">
            <div className="flex items-center gap-2">
              <DialogTitle className="text-base sm:text-lg font-bold leading-tight">{effect.name}</DialogTitle>
              <Badge variant="secondary" className="text-[10px] shrink-0">{effect.category}</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{effect.description}</p>
          </div>

          {/* Tab bar */}
          <div className="px-4 sm:px-5 border-b border-border">
            <div className="flex gap-0 -mb-px">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={isActive
                      ? 'relative px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-foreground transition-colors'
                      : 'relative px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground/70 transition-colors'
                    }
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground rounded-full" />
                    )}
                  </button>
                );
              })}
              <div className="flex-1" />
              {activeTab === 'css' && (
                <CopyBtn code={effect.cssCode} type="CSS" copied={copied} onCopy={handleCopy} />
              )}
              {activeTab === 'html' && (
                <CopyBtn code={effect.htmlPreview} type="HTML" copied={copied} onCopy={handleCopy} />
              )}
            </div>
          </div>

          {/* Tab content */}
          <div className="overflow-y-auto flex-1 min-h-0" style={{ maxHeight: 'calc(85vh - 130px)' }}>
            {activeTab === 'preview' && (
              <div className="p-4 sm:p-5">
                <div className="preview-area rounded-lg border border-border bg-gradient-to-br from-muted/50 to-muted/20 dark:from-muted/30 dark:to-muted/10 p-5 sm:p-6 flex items-center justify-center min-h-[140px] sm:min-h-[180px] overflow-hidden">
                  <div dangerouslySetInnerHTML={{ __html: effect.htmlPreview }} />
                </div>
                <div className="flex items-center gap-1.5 flex-wrap mt-3">
                  {effect.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0">{tag}</Badge>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'css' && (
              <div className="p-4 sm:p-5">
                <pre className="bg-zinc-950 dark:bg-zinc-900 text-zinc-100 rounded-lg p-3 sm:p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono border border-zinc-800">
                  <code>{effect.cssCode}</code>
                </pre>
              </div>
            )}

            {activeTab === 'html' && (
              <div className="p-4 sm:p-5">
                <pre className="bg-zinc-950 dark:bg-zinc-900 text-zinc-100 rounded-lg p-3 sm:p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono border border-zinc-800">
                  <code>{effect.htmlPreview}</code>
                </pre>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
