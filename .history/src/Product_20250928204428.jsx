import "./Product.css";
import Price from "./Price";
function Product({ title, idx }) {
  let oldPrice = ["12,495", "11,990", "1599", "599"];
  let newPrice = ["8,495", "7,990", "899", "299"];

  let description = [
    [
      "Electronic devices make life easier.",
      "Electronic devices make life easier.",
    ],
    ["Modern electronics power daily .", "Modern electronics power daily."],
    ["Circuits control flow of.", "Circuits control flow of."],
    ["Electronic gadgets improve human.", "Electronic gadgets improve human."],
  ];
  let img = ["<img style={{height: "200px", width: "300px",}}
          src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha"
          alt="Laptop"
        />"]

  return (
    <div className="Product">
      <h4>{title}</h4>
      <a target="_blank" href="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha">
        <img style={{height: "200px", width: "300px",}}
          src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha"
          alt="Laptop"
        />
      </a>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
    </div>
  );
}

export default Product;
