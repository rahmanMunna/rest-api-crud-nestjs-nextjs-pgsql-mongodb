import getProduct from "@/app/_lib/getProduct";

export default async function ProductDetails({ params }: { params: Promise<{ pId: string }> }) {
    const { pId } = (await params);
    // load a single product
    const product = await getProduct(parseInt(pId));
    console.log(product)
    return (
        <div className="max-w-sm bg-white shadow-md rounded-lg p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {product.name}
            </h2>
            <p className="text-sm text-gray-500 mb-1">ID: {product.id}</p>
            <p className="text-sm text-gray-500 mb-1">Quantity: {product.qty}</p>
            <p className="text-lg font-bold text-green-600">
                Price: ৳{product.price.toLocaleString()}
            </p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                Buy Now
            </button>
        </div>

    )
}
