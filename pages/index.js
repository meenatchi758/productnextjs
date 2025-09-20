import Link from "next/link";
import ProductCard from "../components/ProductCard";

export default function Home({ products }) {
  return (
    <div className="container">
      <h1>Product Catalog</h1>
      <div className="product-grid">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
}

// ✅ SSG: Generate at build time
export async function getStaticProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  return { props: { products } };
}
