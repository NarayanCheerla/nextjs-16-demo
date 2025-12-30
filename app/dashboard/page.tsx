import Link from "next/link";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard component</h1>
      <Link href="/aboutus">About US</Link>
    </div>
  );
}
