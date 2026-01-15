const getProduct = async () => {
  const params = new URLSearchParams(location.search);
  const productId = params.get("id");
  const response = await axios.get(
    `https://dummyjson.com/products/${productId}`
  );
//    console.log(response.data.images);
  return response.data;
};
getProduct();

const displayProductData = async () => {

    const response = await getProduct();
//    console.log(response.images);

    const ProductImg = response.images.map((img, index) => `
    <div class="carousel-item d-flex justify-content-center align-items-center ${index === 0 ? "active" : ""}">
      <img src="${img}" class=" w-50" alt="Product Image">
    </div>
  `).join("");
document.querySelector(".carousel-inner").innerHTML = ProductImg;
    const Productdata = `
      <div class="text-center d-flex flex-column gap-4 align-items-start">
        <span class=" p-2 text-white main-bg-color rounded-pill">${response.category}</span>
        <h2 class=" main-color">${response.title}</h2>
        <span class="text-white" >⭐${response.rating}</span>
        <span class="fw-bold text-white">$${response.price}</span>

      </div>
      
       <div class="d-flex gap-3">
        <button class="btn mt-3 text-white main-bg-color py-2 px-4 rounded-pill">Add to Cart</button>
      <a class="nav-link mt-3" href="#"><i class="fa-regular p-3 fa-heart"></i></a>
      <div/>
    `;
 document.querySelector(".product-data").innerHTML = Productdata;
 
 const description = `
  <p class="text-white mt-3">${response.description}</p>
 `
 document.querySelector(".description").innerHTML=description;
    const ProductReviews = response.reviews.map((review) => {
        const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);        
        return `
          <div class="col-md-4 col-12 p-3 d-flex flex-column gap-3 border-dark border rounded-4 shadow-md align-items-start">
            <p class="text-white fw-bold ">${review.reviewerName} :</p>
            <span class="main-color">${stars}</span>
            <p class="text-white">"${review.comment}"</p>
          </div>
      `;
      })
      .join("");

   
    document.querySelector(".row-review").innerHTML = ProductReviews;

};
displayProductData();