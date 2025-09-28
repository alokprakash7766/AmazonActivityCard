function Price({oldPrice, newPrice}) {
      let oldStyles = {
            textDecoration: "line-th"
      }
      return ( 
            <div>
      <span>{oldPrice}</span>
            &nbsp;&nbsp;
            <span>{newPrice}</span>
            </div>
       );
}

export default Price;