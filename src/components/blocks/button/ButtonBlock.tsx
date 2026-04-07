import { Button } from "@/components/ui/button";
import { ButtonBlock as ButtonBlockType } from "./types";

type Props = ButtonBlockType & {
  isPreview?: boolean;
};

export const ButtonBlock = ({ content, style, isPreview = true }: Props) => {
  return (
    <Button
      asChild
      variant={style.variant}
      className="w-full"
      onClick={(e) => {
        if (!isPreview) {
          e.preventDefault();
        }
      }}
    >
      <a
        href={content.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content.text}
      </a>
    </Button>
  );
};