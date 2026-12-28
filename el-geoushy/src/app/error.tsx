"use client";

import Link from "next/link";
import { useDemo } from "@/features/site/components/DemoProvider";
import { translate } from "@/features/i18n";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { locale } = useDemo();
  const c = translate(locale);
  return (
    <div className="not-found">
      <section className="not-found__content" aria-labelledby="error-title">
        <div className="not-found__copy">
          <h1 id="error-title">{c.errorTitle}</h1>
          <p>{c.errorCopy}</p>
          <button type="button" className="not-found__action" onClick={reset}>{c.retry}</button>
          <p><Link className="underline" href="/">{c.backHome}</Link></p>
        </div>
      </section>
    </div>
  );
}
