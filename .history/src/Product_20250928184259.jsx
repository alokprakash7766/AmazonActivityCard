
import "./Product.css"
import Price from "./Price";
function Product({title}) {
let oldPrice=["12,495","11,990","1599","599"];
let oldPrice=["12,495","11,990","1599","599"];
      return (
            <div className="Product">
            <h4>{title}</h4>
            <p>Description</p>
            <Price/>
            </div>
      );
}

export default Product;
