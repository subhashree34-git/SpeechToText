import { Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ActionButtonsProps {
  onClear: () => void;
  onDownload: () => void;
  disabled?: boolean;
  hasContent?: boolean;
}

export default function ActionButtons({ onClear, onDownload, disabled, hasContent }: ActionButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <Button
        variant="outline"
        onClick={onClear}
        disabled={disabled || !hasContent}
        data-testid="button-clear"
      >
        <Trash2 className="w-4 h-4 mr-2" />
        Clear
      </Button>
      <Button
        variant="outline"
        onClick={onDownload}
        disabled={disabled || !hasContent}
        data-testid="button-download"
      >
        <Download className="w-4 h-4 mr-2" />
        Download
      </Button>
    </div>
  );
}
