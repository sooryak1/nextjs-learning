
import AddToCart from "./AddToCart"
export default async function ProductPage({params}:any) {
    const {id}=await params;
  return (
  <>
  <h1>Product id:{id}</h1>
  <AddToCart/>
  </>
  )
}