import Carousel from "../../compontent/Carousel/Carousel"
import ProductCard from "../../compontent/ProductCard/ProductCard";

import { product_list } from "../../data/product";
import { carousel_images } from "../../data/carousel_images"
function HomePage() {
    return (
        <>
        <div className="container">
        <div className="row d-block home_banner">
            <div className="col d-flex">
               <Carousel images = {carousel_images}/>
            </div>
            <div className="card-group my-3">
                {product_list.map((product, index) =>(
                    <ProductCard product= {product} key={product.id}/>
                ))
                }
            </div>
        </div>
        </div>
        </>
    )
}

export default HomePage;