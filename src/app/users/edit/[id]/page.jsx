"use client";

import { useEffect, useState } from "react";
import { api } from "../../../../lib/api";
import { useRouter } from "next/navigation";

export default function EditUser({ params }) {
  const router = useRouter();
  const { id } = params;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => {
      setName(res.data.name);
      setEmail(res.data.email);
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/users/${id}`, { name, email });
    router.push(`/users/${id}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit User</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <button type="submit">Update</button>
    </form>
  );
}
