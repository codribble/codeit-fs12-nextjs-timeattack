"use client";

import { useEffect, useState } from "react";
import Loading from "../loading";
import { useParams } from "next/navigation";

// export const generateMetadata = () => {
//   const { id } = useParams();

//   console.log(id);
// };

const Todo = () => {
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

  console.log(todo);

  if (!todo) return <Loading />;

  return (
    <div>
      <h2>{todo.title}</h2>
      <p>{todo.content}</p>
    </div>
  );
};

export default Todo;
