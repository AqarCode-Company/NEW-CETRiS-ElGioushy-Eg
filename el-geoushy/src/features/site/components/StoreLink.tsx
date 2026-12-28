"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Public pages in menu order. The order also decides the direction of the page transition. */
export const STORE_PATHS = ["/", "/product", "/uses", "/how-to-use", "/offers", "/faq", "/contact"];

type StoreLinkProps = Omit<ComponentProps<typeof Link>, "href" | "transitionTypes"> & { href: string };

export function StoreLink({ href, ...props }: StoreLinkProps) {
  const from = STORE_PATHS.indexOf(usePathname());
  const to = STORE_PATHS.indexOf(href.split("#")[0] || "/");
  return <Link href={href} transitionTypes={[to < from ? "nav-back" : "nav-forward"]} {...props} />;
}
