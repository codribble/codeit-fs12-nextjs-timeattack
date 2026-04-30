"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Loading from "./loading";
import Title from "../components/Title";

const ClientPage = () => {
  // 쿼리 파라미터 가져오기
  const [searchParams, setSearchParams] = useSearchParams();
  // const completed = searchParams.get("completed");
  console.log(searchParams);

  const [todos, setTodos] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos`);
      const data = await res.json();

      // console.log(completed);

      setTodos(data);
    };

    fetchTodos();
  }, []);

  //   console.log(todos);

  if (!todos) return <Loading />;

  return (
    <div className="min-h-screen py-5">
      <Title title="할 일 목록" />

      <div className="mb-5 text-center">
        <Link
          href={`/todos/new`}
          className="px-5 py-3 bg-blue-500 rounded text-white"
        >
          추가
        </Link>
      </div>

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
