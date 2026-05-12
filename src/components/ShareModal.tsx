import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Copy, Check, Mail } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  url: string;
}

const ShareModal = ({ open, onOpenChange, title, url }: Props) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const enc = encodeURIComponent;
  const tweetUrl = `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`;
  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`;
  const mailto = `mailto:?subject=${enc(title)}&body=${enc(url)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background border border-hairline max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl" style={{ fontWeight: 300 }}>
            Partager — {title}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <div className="flex items-center gap-2 border border-hairline p-2">
            <input
              readOnly
              value={url}
              className="flex-1 bg-transparent ui-text text-sm px-2 py-1 outline-none"
              onFocus={(e) => e.currentTarget.select()}
            />
            <button onClick={copy} className="loire-ghost-btn" aria-label="Copier le lien">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span className="ml-2">{copied ? "Copié" : "Copier"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a href={tweetUrl} target="_blank" rel="noreferrer" className="loire-icon-link" style={{ color: "hsl(var(--ink))" }}>
              X / Twitter
            </a>
            <a href={fbUrl} target="_blank" rel="noreferrer" className="loire-icon-link" style={{ color: "hsl(var(--ink))" }}>
              Facebook
            </a>
            <a href={mailto} className="loire-icon-link" style={{ color: "hsl(var(--ink))" }}>
              <Mail size={12} /> Email
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareModal;
