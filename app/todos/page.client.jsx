"use client";

import { useEffect, useState } from "react";
import Loading from "./loading";
import Link from "next/link";

const ClientPage = () => {
  const [todos, setTodos] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos`);
      const data = await res.json();

      setTodos(data);
    };

    fetchTodos();
  }, []);

  //   console.log(todos);

  if (!todos) return <Loading />;

  return (
    <div className="min-h-screen py-5">
      <Link href={`/new`}>추가</Link>
      {todos.map((todo) => (
        <Link
          href={`/todos/${todo.id}`}
          key={todo.id}
          className="block px-5 py-3 text-xl text-center"
        >
          {todo.title}
        </Link>
      ))}
    </div>
  );
};

export default ClientPage;
