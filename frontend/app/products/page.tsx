import Link from "next/link";
import getAllProducts from "../_lib/getAllProducts"
import Product from "./product";

export default async function Products() {
    const products = await getAllProducts();
    // console.log(products)
    return (
        <>
            {/* Top navigation / action bar */}
            <div className="flex justify-between items-center px-6 py-4 bg-gray-100 border-b">
                <h1 className="text-2xl font-semibold text-gray-800">Products</h1>
                <Link
                    href="products/add"
                    className="border-2 border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-600 hover:text-white transition-colors"
                >
                    + Add Product
                </Link>
            </div>

            {/* Product grid */}
            <div className="m-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <Product key={product?.id} product={product} />
                ))}
            </div>
        </>
    );

}
