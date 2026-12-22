'use client'

import { Item, ItemActions, ItemContent, ItemTitle, ItemDescription } from "../ui/item";
import { Button } from "../ui/button";

interface ItemGeneralProps {
  title: string;
  desc: string;
  action: () => void;
  actionLabel: string;
}

const ItemGeneral = ({ title, desc, action, actionLabel }: ItemGeneralProps) => {
  return (
    <>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{title}</ItemTitle>
          <ItemDescription>
            {desc}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" onClick={action}>
            {actionLabel}
          </Button>
        </ItemActions>
      </Item>
    </>
  );
};

export default ItemGeneral;