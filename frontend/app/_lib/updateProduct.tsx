export default async function updateProduct(data) {
    const url = "http://localhost:2000/products/update";
    const result = await fetch(url, {
        method: "PUT",
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    return await result.json();
}


