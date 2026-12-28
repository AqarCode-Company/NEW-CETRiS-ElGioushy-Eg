"use client";

import Link from "next/link";
import { useDemo } from "@/features/site/components/DemoProvider";
import { translate } from "@/features/i18n";

export default function NotFound() {
  const { locale } = useDemo();
  const c = translate(locale);
  return (
    <div className="not-found">
      <section className="not-found__content" aria-labelledby="not-found-title">
        <div className="not-found__code" aria-hidden="true">404</div>
        <div className="not-found__copy">
          <h1 id="not-found-title">{c.notFoundTitle}</h1>
          <p>{c.notFoundCopy}</p>
          <Link className="not-found__action" href="/">{c.backHome}</Link>
        </div>
      </section>
    </div>
  );
}
