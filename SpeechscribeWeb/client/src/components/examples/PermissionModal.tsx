import { useState } from "react";
import PermissionModal from "../PermissionModal";
import { Button } from "@/components/ui/button";

export default function PermissionModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <Button onClick={() => setIsOpen(true)}>Show Permission Modal</Button>
      <PermissionModal
        isOpen={isOpen}
        onRequestPermission={() => {
          console.log('Permission requested');
          setIsOpen(false);
        }}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
