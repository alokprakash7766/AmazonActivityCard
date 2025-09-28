
import "./Product.css"
import Price from "./Price";
function Product({title}) {
let oldPrice=[""]
      return (
            <div className="Product">
            <h4>{title}</h4>
            <p>Description</p>
            <Price/>
            </div>
      );
}

export default Product;
