export default async function getAllProducts() {
    const url = "http://localhost:2000/products";
    const result = await fetch(url);
    return result.json();
}
