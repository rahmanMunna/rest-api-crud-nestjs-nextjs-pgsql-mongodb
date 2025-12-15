import Link from "next/link";

export default function Home() {
  return (
    <div>
      <nav className="bg-gray-800 p-4">
        <ul className="flex space-x-4">
          <li>
            <Link
              href="/products"
              className="text-white hover:text-yellow-400 font-medium transition-colors"
            >
              See All Products
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
