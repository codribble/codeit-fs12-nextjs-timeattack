"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PRIORITY } from "@/app/utils/todo";
import Title from "@/app/components/Title";

const DEFAULT_PRIORITY = "high";
const DEFAULT_CATEGORY = 1;

const ClientPage = () => {
  const router = useRouter(); // 추가 후 상세 이동

  // 등록된 카테고리
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/categories`,
      );
      const data = await res.json();

      setCategories(data);
    };

    fetchCategories();
  }, []);

  // 입력 데이터
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [priority, setPriority] = useState(DEFAULT_PRIORITY);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const todo = {
      title,
      content,
      category,
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
    };

    // console.log(todo);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });

    if (res.ok) {
      const { id } = await res.json();
      // console.log(id);

      // 추가 완료 후 상세 페이지로 이동
      router.push(`/todos/${id}`);
    } else {
      alert("할 일 추가 실패!");
    }
  };

  return (
    <div className="min-h-screen py-5">
      <Title title="할 일 추가" />

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 w-full max-w-3xl mx-auto"
      >
        <fieldset className="grid grid-cols-[100px_1fr] items-center">
          <label htmlFor="title">할 일 :</label>
          <input
            type="text"
            id="title"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            className="h-10 px-3 border rounded"
          />
        </fieldset>

        <fieldset className="grid grid-cols-[100px_1fr] items-center">
          <label htmlFor="content">내용 :</label>
          <input
            type="text"
            id="content"
            onChange={(e) => setContent(e.target.value)}
            value={content}
            className="h-10 px-3 border rounded"
          />
        </fieldset>

        <fieldset className="grid grid-cols-[100px_1fr] items-center">
          <label htmlFor="category">분류 :</label>
          <select
            id="category"
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 px-3 border rounded"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </fieldset>

        <fieldset className="grid grid-cols-[100px_1fr] items-center">
          <label htmlFor="priority">중요도 :</label>
          <select
            id="priority"
            onChange={(e) => setPriority(e.target.value)}
            className="h-10 px-3 border rounded"
          >
            {PRIORITY.map((p) => (
              <option key={p.id} value={p.value}>
                {p.name}
              </option>
            ))}
          </select>
        </fieldset>

        <div className="text-center">
          <button
            type="submit"
            className="px-5 py-3 bg-blue-500 rounded text-white cursor-pointer"
          >
            등록
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientPage;
