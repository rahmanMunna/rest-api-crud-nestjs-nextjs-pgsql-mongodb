export default async function updateProduct(id: number) {
    const url = `http://localhost:2000/products/${id}`;
    const result = await fetch(url, {
        method: "DELETE",
    })
    return await result.json();
}


