import { useEffect , useState  } from "react";
import '../styles/Product.css';

function Product(){

    const [ products , setProducts ] = useState([]);
    const [ isLoading , setIsLoading ] = useState(true);
    const [ error , setError] = useState("")
    const [ search , setSearch ] = useState("")


    useEffect(()=>{
        
        // this code fetch 
        fetch('https://dummyjson.com/products')
            .then(res => {
                
                if(!res.ok){
                    throw new Error("Falid in the loading producst")
                }
                return res.json()
            })
            .then(date => {
                setProducts(date.products)
            })
            .catch((err)=>setError(err.message))
            .finally(()=>setIsLoading(false))
    },[])
    const filterProduct = products.filter((item)=>
        item.title.toLowerCase().includes(search.toLowerCase())
    )

    
    return (
        <div className="products-page">

            <div className="products-header">
                <h1>Our Products</h1>
                <p>Discover our amazing collection of products</p>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {isLoading && (
                <div className="loading-container">
                    <div className="loader"></div>
                    <p className="loading-text">Loading Products...</p>
                </div>
            )}

            {error && (
                <div className="error-container">
                    <div className="error-icon">!</div>
                    <h3 className="error-title">Oops! Something went wrong</h3>
                    <p className="error-text">
                        Please check your internet connection and try again.
                    </p>
                </div>
            )}

            {!isLoading && !error && (
                <div className="products-grid">
                    {filterProduct.map((item) => (
                        <div className="card" key={item.id}>
                            <div className="card-content">

                                <span className="card-category">
                                    {item.category}
                                </span>

                                <h2 className="card-title">
                                    {item.title}
                                </h2>

                                <p className="card-description">
                                    {item.description}
                                </p>

                                <div className="card-footer">
                                    <span className="card-price">
                                        ${item.price}
                                    </span>
                                    <span className="product-label">
                                        Available
                                    </span>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!isLoading && !error && filterProduct.length === 0 && (
                <p className="no-products">No Products Found!</p>
            )}

        </div>
    );

}
export default Product;