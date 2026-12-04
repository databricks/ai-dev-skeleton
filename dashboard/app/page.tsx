"use client";

import { useEffect, useState } from "react";

type Hello = { message: string; expenses: number };

export default function Home() {
  const [hello, setHello] = useState<Hello | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/hello")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setHello)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main style={{ padding: 32 }}>
      <h1>Hello, world</h1>
      {hello && (
        <p>
          Backend says: <strong>{hello.message}</strong> ({hello.expenses} expenses in the database)
        </p>
      )}
      {error && (
        <p style={{ color: "crimson" }}>
          Backend not reachable: {error}. Is <code>make backend</code> running?
        </p>
      )}
      {!hello && !error && <p>Contacting backend…</p>}
    </main>
  );
}
