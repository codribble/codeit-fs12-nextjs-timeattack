import Link from "next/link";
import { headers } from "next/headers";

const NotFound = async () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h2 className="text-2xl">404 Not Found</h2>
        <p>Could not find requested resource</p>
        <p>
          <Link href="/">홈으로 이동</Link>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
