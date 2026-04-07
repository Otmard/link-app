export type ButtonBlock = {
  id: string;
  type: "button";

  content: {
    text: string;
    url: string;
  };

  style: {
    variant: "default" | "outline";
  };
};