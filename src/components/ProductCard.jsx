import { useDispatch } from "react-redux";
import {addItem} from "../redux/actions/cartActions"

function ProductCard({ product }) {

    const dispath = useDispatch();

    return (

        <div className="card">

            <h1>{product.image}</h1>

            <h2>{product.name}</h2>

            <p>${product.price}</p>

            <button
                onclick= {() => dispath(addItem(product))}
            >Add To Cart</button>

        </div>

    );

}

export default ProductCard;