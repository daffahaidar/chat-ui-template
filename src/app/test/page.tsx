import Link from "next/link";

export default function TestPage() {
  return (
    <header className="py-2 bg-red-600">
      <Link href={"/"}>Home</Link>
    </header>
  );
}
