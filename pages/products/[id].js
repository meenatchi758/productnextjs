export default function ProductPage({ product }) {
  if (!product) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width={300} />
      <p>{product.description}</p>
      <p>Price: $ {product.price}</p>
    </div>
  );
}

// ✅ SSG: Generate paths dynamically
export async function getStaticPaths() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  const paths = products.map((p) => ({ params: { id: p.id.toString() } }));

  return { paths, fallback: false };
}

// ✅ Fetch data for each product at build time
export async function getStaticProps({ params }) {
  const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
  const product = await res.json();

  return { props: { product } };
}
