const btn = document.querySelector(".myBtn");
const getCategories = async () => {
  const response = await axios.get(
    "https://dummyjson.com/products/category-list"
  );
  return response.data;
};
const displayCategories = async () => {
  const categories = await getCategories();
  const container = categories.map(category => `
    <button class="btn btn-active btn-outline-dark"
      onclick="getProductsByCategory('${category}')">
      ${category}
    </button>
  `).join("");

  document.querySelector(".categories").innerHTML=container;
};

displayCategories();
const getProducts = async (page) => {
  const skip = (page - 1) * 9;
  const response = await axios.get(
    `https://dummyjson.com/products?limit=9&skip=${skip}`
  );
  return response.data;
};



const displayallproducts = async (page = 1) => {
  btn.classList.add("focus");
  document.querySelector(".pagination").classList.remove("d-none");;
  const result = await getProducts(page);
  const NOP = Math.ceil(result.total / 9);
  const allproducts = result.products
    .map((product) => {
      return `
      <div class="col-md-4 " data-aos="zoom-in" data-aos-duration="1000">
        <div  class="card bg_black p-5  rounded-5 mt-3  d-flex gap-3 ">
          <div class="bg_dd p-3 rounded-4 d-flex justify-content-center" >
            <img src="${product.thumbnail}" alt="${product.title}"  height="200px">
          </div>
          <div>
            <p class="main-color text-uppercase text-center">${product.category}</p>
            <div class="d-flex justify-content-between">
            <p class="text-white">${product.title}</p>
             <span class="text-white" >⭐${product.rating}</span>
            </div>
          </div>

          <span class="text-white">$${product.price}</span>
          <a href="./details.html?id=${product.id}" class="main-bg-color p-2 rounded-pill text-center  text-white">Veiw details</a>
        </div>
      </div>
    `;
    })
    .join("");
  document.querySelector(".products-row").innerHTML = allproducts;

  let pagination = ``;

  if (page > 1) {
    pagination = `<li class="page-item"><button class="page-link " onclick=displayallproducts(${
      page - 1
    })><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
          <g fill="none" fill-rule="evenodd">
            <path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
            <path fill="#6c757d" d="M8.293 12.707a1 1 0 0 1 0-1.414l5.657-5.657a1 1 0 1 1 1.414 1.414L10.414 12l4.95 4.95a1 1 0 0 1-1.414 1.414z" />
          </g>
        </svg></button></li>`;
  } else {
    pagination = `<li class="page-item"><button class="page-link  " disabled><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
          <g fill="none" fill-rule="evenodd">
            <path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
            <path fill="#6c757d" d="M8.293 12.707a1 1 0 0 1 0-1.414l5.657-5.657a1 1 0 1 1 1.414 1.414L10.414 12l4.95 4.95a1 1 0 0 1-1.414 1.414z" />
          </g>
        </svg></button></li>`;
  }
  for (let i = 1; i <= NOP; i++) {
    if (i === page) {
      pagination += `<li class="page-item"><button class="page-link active page-link" onclick=displayallproducts(${i})>${i}</button></li>`;
    } else {
      pagination += `<li class="page-item"><button class="page-link " onclick=displayallproducts(${i})>${i}</button></li>`;
    }
  }
if (page < NOP) {
  pagination += `<li class="page-item"><button class="page-link  " onclick=displayallproducts(${page + 1})><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
  <g fill="none" fill-rule="evenodd">
  <path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
  <path fill="#6c757d" d="M15.707 11.293a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 1 1-1.414-1.414l4.95-4.95l-4.95-4.95a1 1 0 0 1 1.414-1.414z" />
  </g>
  </svg></button></li>`;
}
else{
  pagination += `<li class="page-item"><button class="page-link" disabled><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
  <g fill="none" fill-rule="evenodd">
  <path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
  <path fill="#6c757d" d="M15.707 11.293a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 1 1-1.414-1.414l4.95-4.95l-4.95-4.95a1 1 0 0 1 1.414-1.414z" />
  </g>
  </svg></button></li>`;
}

document.querySelector(".pagination").innerHTML = pagination;
};
displayallproducts();
const getProductsByCategory = async (category) => {
    btn.classList.remove("focus");
    document.querySelector(".pagination").classList.add("d-none");;
  const container = document.querySelector(".products-row");
  container.innerHTML = "<p class='text-white text-center'>Loading...</p>";

  const response = await axios.get(
    `https://dummyjson.com/products/category/${category}`
  );

  displayProducts(response.data.products);
};
const displayProducts = (products) => {
 
  const container = products.map((product) => {
      return `
     <div class="col-md-4 " data-aos="zoom-in" data-aos-duration="1000">
        <div  class="card bg_black p-5  rounded-5 mt-3  d-flex gap-3 ">
          <div class="bg_dd p-3 rounded-4 d-flex justify-content-center" >
            <img src="${product.thumbnail}" alt="${product.title}"  height="200px">
          </div>
          <div>
            <p class="main-color text-uppercase text-center">${product.category}</p>
            <div class="d-flex justify-content-between">
            <p class="text-white">${product.title}</p>
             <span class="text-white" >⭐${product.rating}</span>
            </div>
          </div>

          <span class="text-white">$${product.price}</span>
          <a href="./details.html?id=${product.id}" class="main-bg-color p-2 rounded-pill text-center  text-white">Veiw details</a>
        </div>
      </div>
    `;
    })
    .join("");

document.querySelector(".products-row").innerHTML=container;

};

btn.addEventListener("click", () => {
displayallproducts();
});
