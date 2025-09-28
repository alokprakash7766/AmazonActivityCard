
import "./Product.css"
import Price from "./Price";
function Product({title}) {

      return (
            <div className="Product">
            <p>{title}</p>
            <p>Description</p>
            <Price/>
            </div>
      );
}

export default Product;
