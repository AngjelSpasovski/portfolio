"use client";

import * as React from "react";

type ScrollLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/**
 * In-page link that scrolls to its section without adding a URL fragment.
 * Without JavaScript it still works as a normal `#section` anchor.
 */
export function ScrollLink({ href, onClick, ...props }: ScrollLinkProps) {
  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }

    const section = document.getElementById(href.replace(/^#/, ""));
    if (!section) {
      return;
    }

    event.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return <a href={href} onClick={scrollToSection} {...props} />;
}
