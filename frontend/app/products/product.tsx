import Link from "next/link";

export default function Product({ product }) {
    return (
        <div className="max-w-sm rounded-lg shadow-md bg-white p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {product?.name}
            </h2>
            <p className="text-gray-600 mb-1">ID: {product?.id}</p>
            <p className="text-gray-600 mb-1">Quantity: {product?.qty}</p>
            <p className="text-lg font-bold text-green-600">
                Price: ৳{product?.price.toLocaleString()}
            </p>
            <div className="flex gap-2">
                <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                    Buy Now
                </button>
                <Link
                    className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors"
                    href={`products/${product.id}`}>
                    Details
                </Link>
            </div>
        </div>
    );
}