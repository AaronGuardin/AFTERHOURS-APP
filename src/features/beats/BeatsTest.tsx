import { useQuery } from "@tanstack/react-query";

export function BeatsTest() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["beats"],
    queryFn: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch beats");
      }

      return response.json();
    },
  });

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>Something went wrong.</p>;

  return (
    <div>
      <h1>Test Query</h1>
      <p>Total items: {data.length}</p>
    </div>
  );
}
