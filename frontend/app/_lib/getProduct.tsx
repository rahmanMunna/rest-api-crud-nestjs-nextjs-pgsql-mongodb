export default async function getProduct(id: number) {
    const url = `http://localhost:2000/products/${id}`;
    const result = await fetch(url);
    return result.json();
}
