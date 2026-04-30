import ClientPage from "./page.client";

export const generateMetadata = async ({ params }) => {
  const { id } = await params;

  // fetch data
  const todo = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/todos/${id}`,
  ).then((res) => res.json());

  return {
    title: todo.title,
  };
};

const Todo = () => {
  return <ClientPage />;
};

export default Todo;
