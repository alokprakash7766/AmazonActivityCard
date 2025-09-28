function Price({oldPrice, newPrice}) {
      let old
      return ( 
            <div>
      <span>{oldPrice}</span>
            &nbsp;&nbsp;
            <span>{newPrice}</span>
            </div>
       );
}

export default Price;