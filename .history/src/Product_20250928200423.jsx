import "./Product.css";
import Price from "./Price";
function Product({ title, idx }) {
  let oldPrice = ["12,495", "11,990", "1599", "599"];
  let newPrice = ["8,495", "7,990", "899", "299"];

let description = [
  ["Electronic devices make life easier.", "Electronic devices make life easier."],
  ["Modern electronics power daily .", "Modern electronics power daily."],
  ["Circuits control flow of.", "Circuits control flow of."],
  ["Electronic gadgets improve human.", "Electronic gadgets improve human."]
];

  return (
    <div className="Product">
      <h4>{title}</h4>
      <img src="" alt="" />
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
    </div>
  );
}

export default Product;
