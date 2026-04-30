export const getTodos = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos`);
  const data = await res.json();

  return data;
};
