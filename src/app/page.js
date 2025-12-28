import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>User CRUD App</h1>
      <Link href="/users">Go to Users</Link>
    </main>
  );
}
