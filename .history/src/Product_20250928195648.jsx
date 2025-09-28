import "./Product.css";
import Price from "./Price";
function Product({ title, idx }) {
  let oldPrice = ["12,495", "11,990", "1599", "599"];
  let newPrice = ["8,495", "7,990", "899", "299"];

let description = [
  ["Electronic devices make life easier.", "Electronic devices make life easier."],
  ["Modern electronics power daily technology.", "Modern electronics power daily technology."],
  ["Circuits control flow of electricity.", "Circuits control flow of electricity."],
  ["Electronic gadgets improve human efficiency.", "Electronic gadgets improve human efficiency."]
];

  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
    </div>
  );
}

export default Product;
