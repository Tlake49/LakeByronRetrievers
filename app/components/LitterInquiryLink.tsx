"use client";

declare global {
  interface Window { gtagSendEvent?: (url: string) => boolean; }
}

export function LitterInquiryLink({ href }: { href: string }) {
  return <a className="button button-dark" href={href} onClick={(event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!window.gtagSendEvent) return;
    event.preventDefault();
    window.gtagSendEvent(href);
  }}>Inquire by email <span aria-hidden="true">↗</span></a>;
}
