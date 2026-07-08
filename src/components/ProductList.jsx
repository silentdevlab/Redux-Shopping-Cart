import ProductCard from "./ProductCard";
import { PRODUCTS } from "../data/products";

function ProductList() {

    return (

        <div className="products">

            {
                PRODUCTS.map(product => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))
            }

        </div>

    );

}

export default ProductList;