export default async function addProduct(data) {
    const url = "http://localhost:2000/products/add";
    const result = await fetch(url, {
        method: "POST",
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    return await result.json();
}


