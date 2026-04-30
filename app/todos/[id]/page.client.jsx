"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Loading from "../loading";
import Title from "@/app/components/Title";

const ClientPage = () => {
  const router = useRouter(); // 삭제 후 목록 이동

  const { id } = useParams();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/todos/${id}`,
      );
      const data = await res.json();

      setTodo(data);
    };

    fetchTodo();
  }, [id]);

  // console.log(todo);

  const handleDelete = async (id) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos/${id}`, {
      method: "DELETE",
    });

    // 삭제 후 목록 페이지로 이동
    router.push("/todos");
  };

  if (!todo) return <Loading />;

  return (
    <div className="min-h-screen py-5">
      <Title title={todo.title} />

      <div className="mb-5 text-center">
        <button
          onClick={() => handleDelete(todo.id)}
          className="px-5 py-3 bg-blue-500 rounded text-white cursor-pointer"
        >
          삭제
        </button>
      </div>

      <div className="flex flex-col gap-5 w-full max-w-3xl mx-auto">
        <dl>
          <dt>내용 :</dt>
          <dd className="pl-3">{todo.content}</dd>
        </dl>
        <dl>
          <dt>분류 :</dt>
          <dd className="pl-3">{todo.category}</dd>
        </dl>
        <dl>
          <dt>중요도 :</dt>
          <dd className="pl-3">{todo.priority}</dd>
        </dl>
        <dl>
          <dt>상태 :</dt>
          <dd className="pl-3">{todo.completed ? "완료" : "미완료"}</dd>
        </dl>
      </div>
    </div>
  );
};

export default ClientPage;
