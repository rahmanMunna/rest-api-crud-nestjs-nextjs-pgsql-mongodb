export default async function updateProduct(id: number, price: number) {
    const url = `http://localhost:2000/products/${id}/price`;
    const result = await fetch(url, {
        method: "PATCH",
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(price)
    })
    return await result.json();
}


