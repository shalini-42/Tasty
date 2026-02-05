import { Link, useParams } from "react-router-dom";
import { product_list } from "../../data/product";

function Productdetail(){
    const {id} = useParams();

    const product = product_list.find((product) => product.id == id)

    if(!product){
        return  <h2>Product Not Found </h2>
    }
    return(
       <div className="card " style={{
    height: "220px",
    width: "500px"
  }}> 
  <img src={product.img_src} className="card-img-top " style={{
    height: "220px",
    width: "500px"
  }}/>
  <div className="card-body">
    <h5 className="card-title">{product.title}</h5>
   <p>
        Rs.{product.price}
      </p>
      <button className='btn btn-primary'>
        Add to Cart
      </button>
  </div>
</div>
    )
}
export default Productdetail;