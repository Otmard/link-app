export type BlockType = "button";

export type BaseBlock = {
  id: string;
  type: BlockType;
};

export type ButtonBlock = BaseBlock & {
  type: "button";

  content: {
    text: string;
    url: string;
  };

  style: {
    variant: "default" | "outline";
  };
};

export type Block = ButtonBlock;

export type Page = {
  id: string;
  blocks: Block[];
};