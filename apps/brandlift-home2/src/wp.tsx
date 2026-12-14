import type {JSX} from "react";

import {createContext, useContext} from "react";

/**
 * WordPress fills some regions at request time (blog lists, post bodies).
 * The prerendered HTML carries a `<!--BL:name-->` marker that PHP replaces;
 * on the client we read back whatever PHP put there and render it verbatim,
 * so hydration sees identical markup.
 */
const SlotContext = createContext<Record<string, string>>({});

export const SlotProvider = SlotContext.Provider;

export const readSlots = (root: ParentNode) => {
  const slots: Record<string, string> = {};

  root.querySelectorAll<HTMLElement>("[data-bl-slot]").forEach((el) => {
    slots[el.dataset["blSlot"]!] = el.innerHTML;
  });

  return slots;
};

export const WpSlot = ({
  as: Tag = "div",
  className,
  name,
}: {
  name: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}) => {
  const slots = useContext(SlotContext);
  const html = slots[name] ?? `<!--BL:${name}-->`;
  const Element = Tag as "div";

  return (
    <Element
      suppressHydrationWarning
      className={className}
      dangerouslySetInnerHTML={{__html: html}}
      data-bl-slot={name}
    />
  );
};
