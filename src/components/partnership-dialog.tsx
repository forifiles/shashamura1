'use client';

import { useEffect, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { sendInquiry, type InquiryState } from '@/app/actions/send-inquiry';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

type PartnerType = 'farmer' | 'buyer';

interface PartnershipDialogProps {
  partnerType: PartnerType;
  trigger: React.ReactNode;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Submit Inquiry
    </Button>
  );
}

export function PartnershipDialog({ partnerType, trigger }: PartnershipDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const initialState: InquiryState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useActionState(sendInquiry, initialState);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Inquiry Sent!",
        description: state.message,
      });
      setOpen(false);
    } else if (state.message && !state.success) {
       toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Partner with Us as a {partnerType === 'farmer' ? 'Farmer' : 'Buyer'}</DialogTitle>
          <DialogDescription>
            Fill out the form below and we'll get in touch with you shortly.
          </DialogDescription>
        </DialogHeader>
        <form action={dispatch}>
          <div className="grid gap-4 py-4">
            <input type="hidden" name="partnerType" value={partnerType} />
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <div className="col-span-3">
                <Input id="name" name="name" className="w-full" required />
                 {state.errors?.name && <p className="text-sm font-medium text-destructive mt-1">{state.errors.name[0]}</p>}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
               <div className="col-span-3">
                <Input id="email" name="email" type="email" className="w-full" required />
                {state.errors?.email && <p className="text-sm font-medium text-destructive mt-1">{state.errors.email[0]}</p>}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="message" className="text-right">
                Message
              </Label>
              <Textarea id="message" name="message" className="col-span-3" placeholder="Tell us about your farm or business (optional)" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
