
import "./Product.css"
import Price from "./Price";
function Product({title}) {

      return (
            <div className="Product">
            <>{title}</>
            <p>Description</p>
            <Price/>
            </div>
      );
}

export default Product;
