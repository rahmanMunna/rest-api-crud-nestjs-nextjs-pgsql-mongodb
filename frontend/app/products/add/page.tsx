"use client";

import addProduct from "@/app/_lib/addProduct";

export default function Add() {
    async function addProductHandler(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const product = {
            name: formData.get('name'),
            qty: formData.get('qty'),
            price: formData.get('price'),
        }
        const result = await addProduct(product);
        console.log(result)

    }
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form
                method="post"
                onSubmit={addProductHandler}
                className="bg-white shadow-md rounded-lg p-6 w-full max-w-md space-y-4"
            >
                <h2 className="text-2xl font-semibold text-gray-800 text-center">
                    Add Product
                </h2>

                <div>
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Product Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Enter product name"
                    />
                </div>

                <div>
                    <label
                        htmlFor="qty"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Quantity
                    </label>
                    <input
                        type="number"
                        name="qty"
                        id="qty"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Enter quantity"
                    />
                </div>

                <div>
                    <label
                        htmlFor="price"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Price
                    </label>
                    <input
                        type="number"
                        name="price"
                        id="price"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Enter price"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Add Product
                </button>
            </form>
        </div>
    );

}