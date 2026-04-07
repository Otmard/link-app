import { Block } from "@/types/page";
import { ButtonBlock } from "@/components/blocks/button/ButtonBlock";

export const renderBlock = (block: Block) => {
  switch (block.type) {
    case "button":
      return <ButtonBlock key={block.id} {...block} />;
    default:
      return null;
  }
};