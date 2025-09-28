function Price({oldPrice, newPrice}) {
      let oldSty
      return ( 
            <div>
      <span>{oldPrice}</span>
            &nbsp;&nbsp;
            <span>{newPrice}</span>
            </div>
       );
}

export default Price;