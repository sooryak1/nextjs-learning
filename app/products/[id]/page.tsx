
import AddToCart from "./AddToCart"
export default async function ProductPage({params}:any) {
    const {id}=await params;
    const product = {
  id,
  name: "Laptop",
  price: 50000,
};
  return (
  <>
  <h1>Product id:{product.id}</h1>
  <div>Product name:{product.name}</div>
  <AddToCart productName={product.name} price={product.price}/>
  </>
  )
}