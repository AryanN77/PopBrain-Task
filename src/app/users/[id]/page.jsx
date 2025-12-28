import Link from "next/link";
import { api } from "../../../lib/api";

export default async function UserDetail({ params }) {
  const { id } = await params;

  const { data: user } = await api.get(`/users/${id}`);

  return (
    <main>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>

      <Link href={`/users/edit/${id}`}>Edit</Link>
      <DeleteUser id={user.id} />
    </main>
  );
}
