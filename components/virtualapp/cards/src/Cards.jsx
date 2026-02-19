import img from "./assets/img.jpg";

function Cards() {
    return (
        <>
            <h3 className="text-center my-4">Products section</h3>

            <div
                className="container"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                }}
            >


                {/* Card 1 */}
                <div className="col-md-4">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 1</h5>
                        <p>Product detail</p>      <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>

                    </div>
                </div>

                {/* Card 2 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 2</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 3</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 4 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 4</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 5 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 5</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 6 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 6</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 7 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 7</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 8 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 8</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

                {/* Card 9 */}
                <div className="card">
                    <img
                        src={img}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 9</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button className="btn btn-primary btn-sm">Add to cart</button>
                    </div>
                </div>

            </div>
        </>
    );
}

export default Cards;