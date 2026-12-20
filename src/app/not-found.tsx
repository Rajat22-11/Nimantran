import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h1 style={{ fontWeight: 400 }}>This invite could not be found</h1>
        <p>Please check the link you were sent.</p>
        <p><Link href="/">Go to Nimantran Studio</Link></p>
      </div>
    </main>
  );
}
