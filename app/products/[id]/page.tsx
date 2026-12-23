export default async function ProductPage({params}:any) {
    const {id}=await params;
  return <h1>Product id:{id}</h1>;
}