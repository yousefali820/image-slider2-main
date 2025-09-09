import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

function App() {
  const products = [
    { img: "/photo_59.jpg", name: "T-Shirt", price: "$200"},
    { img: "/photo14.jpg", name: "Dress", price: "$450"},
    { img: "/photo_09.jpg", name: "Jacket", price: "$600"},
    { img: "/photo_49.jpg", name: "Shoes", price: "$350"},
    { img: "/photo-38.jpg", name: "Hat", price: "$150"},
  ];

  return (
    <div
      style={{
        width: "1000px",
        margin: "50px auto",
        padding: "20px",
        border: "3px solid #333",
        borderRadius: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        backgroundColor: "#f0f0f0",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Clothes Shop</h2>

      <Swiper
        spaceBetween={20}
        slidesPerView={4} 
        navigation={true} 
        modules={[Navigation]}
      >
        {products.map((product, index) => (
          <SwiperSlide key={index}>
            <div style={{ textAlign: "center" }}>
              <div style={{backgroundColor:"red",width:"100%",height:"250px",borderRadius:"10px"}}></div>
              <p style={{ margin: "5px 0", fontWeight: "bold" }}>{product.name}</p>
              <p style={{ margin: "0", color: "green" }}>{product.price}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default App;