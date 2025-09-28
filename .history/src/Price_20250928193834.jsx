function Price({oldPrice, newPrice}) {
      let oldStyles = {
            textDecoration: "line-through"
      }
      return ( 
            <div>
      <span style={o}>{oldPrice}</span>
            &nbsp;&nbsp;
            <span>{newPrice}</span>
            </div>
       );
}

export default Price;