function Price({oldPrice, newPrice}) {
      let oldStyles = {
            textDecoration: "line-through"
      }
      le
      return ( 
            <div>
      <span style={oldStyles}>{oldPrice}</span>
            &nbsp;&nbsp;
            <span>{newPrice}</span>
            </div>
       );
}

export default Price;