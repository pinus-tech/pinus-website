import HomePage from "@/app/features/home/HomePage";

export const revalidate = 3600;

export default function Page() {
  return <HomePage />;
}
