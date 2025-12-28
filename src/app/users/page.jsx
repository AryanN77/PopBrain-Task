import Link from "next/link";
import { api } from "../../lib/api";

export default async function UsersPage() {
  const { data: users } = await api.get("/users");

  return (
    <main>
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
