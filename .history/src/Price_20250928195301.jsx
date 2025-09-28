function Price({oldPrice, newPrice}) {
      let oldStyles = {
            textDecoration: "line-through"
      }
      let newStyles = {
            fontWeight: "bold"
      }
      let styles ={
            backgroundColor: "orange",
            height:"30px",
            borderBottomLeftRadius: 14pageXOffset;
      }
      return ( 
            <div style={styles}>
      <span style={oldStyles}>{oldPrice}</span>
            &nbsp;&nbsp;
            <span style={newStyles}>{newPrice}</span>
            </div>
       );
}

export default Price;