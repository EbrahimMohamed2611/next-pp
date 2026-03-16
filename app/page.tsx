import Image from "next/image";
import Link from "next/link";
import UsersPage from "./users/page";

export default function Home() {
  return (
    <div>
      <UsersPage />
      <Link href="/users">Users Link</Link>
      <Link href="/users/new">New User</Link>
    </div>
  );
}
