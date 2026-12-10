import { useState } from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function ProviderInstructionsCopy({ steps }: { steps: readonly unknown[] }) {
  const [open, setOpen] = useState(false);
  const text = steps.map(step => (step as { provider_email_text?: string })?.provider_email_text)
    .find(value => typeof value === 'string' && value.trim());
  if (!text) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('NP instructions copied');
    } catch {
      toast.error('Could not copy automatically. Select the instructions and copy them manually.');
    }
  };

  return <>
    <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
      <Copy className="h-4 w-4 mr-2" />NP email instructions
    </Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>NP email instructions</DialogTitle>
          <DialogDescription>Copy these NP-only instructions into your email. Attach the signed agreement separately. Nothing is sent automatically.</DialogDescription>
        </DialogHeader>
        <Textarea aria-label="NP-only email message" value={text} readOnly className="min-h-[420px]" />
        <Button onClick={copy}><Copy className="h-4 w-4 mr-2" />Copy instructions</Button>
      </DialogContent>
    </Dialog>
  </>;
}