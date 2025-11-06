import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Mic } from "lucide-react";

interface PermissionModalProps {
  isOpen: boolean;
  onRequestPermission: () => void;
  onClose: () => void;
}

export default function PermissionModal({ isOpen, onRequestPermission, onClose }: PermissionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-permission">
        <DialogHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Mic className="h-8 w-8 text-primary" />
          </div>
          <DialogTitle className="text-center">Microphone Access Required</DialogTitle>
          <DialogDescription className="text-center">
            This app needs access to your microphone to record and transcribe your speech.
            Your audio will be processed securely using Deepgram's API.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <Button onClick={onRequestPermission} data-testid="button-grant-permission">
            Grant Permission
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
