import { useState } from "react";
import ActionButtons from "../ActionButtons";
import { Button } from "@/components/ui/button";

export default function ActionButtonsExample() {
  const [hasContent, setHasContent] = useState(true);

  return (
    <div className="flex flex-col items-center gap-6 min-h-[200px] justify-center">
      <ActionButtons
        onClear={() => {
          console.log('Clear clicked');
          setHasContent(false);
        }}
        onDownload={() => console.log('Download clicked')}
        hasContent={hasContent}
      />
      <Button onClick={() => setHasContent(true)} size="sm" variant="secondary">
        Reset Content State
      </Button>
    </div>
  );
}
