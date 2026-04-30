import Link from "next/link";
import TodoList from "./_components/TodoList";

// import { getTodos } from "../api/getTodos";

export const metadata = {
  title: "Todo 리스트",
};

const Todos = () => {
  return (
    <div className="min-h-screen py-5">
      <Link href={`/new`}>추가</Link>
      <TodoList />
    </div>
  );
};

export default Todos;
