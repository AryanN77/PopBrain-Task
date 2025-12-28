"use client";

import { api } from "../../../lib/api.js";
import { useRouter } from "next/navigation";

export default function DeleteUser({ id }) {
  const router = useRouter();

  const handleDelete = async () => {
    await api.delete(`/users/${id}`);
    router.push("/users");
  };

  return <button onClick={handleDelete}>Delete</button>;
}
