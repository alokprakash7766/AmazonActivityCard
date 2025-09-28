function Price({oldPrice, newPrice}) {
      let oldStyles = {
            textDecoration: "line-through"
      }
      let newStyles = {
            fontWeight: "bold"
      }
      let styles ={
            backgroundColor: "orange",
            height:
      }
      return ( 
            <div>
      <span style={oldStyles}>{oldPrice}</span>
            &nbsp;&nbsp;
            <span style={newStyles}>{newPrice}</span>
            </div>
       );
}

export default Price;