import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { OFFBOARDING_REASON_OPTIONS, offboardingDetailsError, type OffboardingReason } from '@/lib/offboarding';

interface OffboardingDetailsDialogProps {
  providerName: string;
  initialDate?: string | null;
  initialReason?: string | null;
  onCancel: () => void;
  onConfirm: (date: string, reason: OffboardingReason) => void;
}

export function OffboardingDetailsDialog({
  providerName,
  initialDate,
  initialReason,
  onCancel,
  onConfirm,
}: OffboardingDetailsDialogProps) {
  const [date, setDate] = useState(initialDate ?? '');
  const [reason, setReason] = useState(initialReason ?? '');
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = () => {
    const validationError = offboardingDetailsError(date, reason);
    if (validationError) {
      setError(validationError);
      return;
    }
    onConfirm(date, reason as OffboardingReason);
  };

  return (
    <Dialog open onOpenChange={open => { if (!open) onCancel(); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Offboard {providerName}</DialogTitle>
          <DialogDescription>
            Enter the offboarding details, then save the provider profile to confirm this change.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="offboarding-date">Date offboarded *</Label>
            <Input
              id="offboarding-date"
              type="date"
              value={date}
              onChange={event => {
                setDate(event.target.value);
                setError(null);
              }}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="offboarding-reason">Reason offboarded *</Label>
            <Select
              value={reason}
              onValueChange={value => {
                setReason(value);
                setError(null);
              }}
            >
              <SelectTrigger id="offboarding-reason" aria-label="Reason offboarded">
                <SelectValue placeholder="Select a reason" />
              </SelectTrigger>
              <SelectContent>
                {OFFBOARDING_REASON_OPTIONS.map(option => (
                  <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="button" onClick={handleConfirm}>Add offboarding details</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
