const featuredProducts = document.getElementById("featuredProducts");

function renderProducts(category = "Todos") {

    featuredProducts.innerHTML = "";

    const filteredProducts =
        category === "Todos"
            ? products
            : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {

        featuredProducts.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card product-card h-100 shadow-sm">

                    <img
                        src="${product.image}"
                        class="card-img-top"
                        alt="${product.name}">

                    <div class="card-body">

                        <h5 class="card-title">
                            ${product.name}
                        </h5>

                        <p class="card-text">
                            ${product.description}
                        </p>

                        <h6 class="fw-bold text-warning">
                            ${product.price}
                        </h6>

                        <a
                            href="https://wa.me/50230348325?text=Hola,%20quiero%20información%20sobre:%20${product.name}"
                            target="_blank"
                            class="btn btn-monokings w-100 mt-3">

                            Pedir por WhatsApp

                        </a>

                    </div>

                </div>

            </div>
        `;

    });
}

renderProducts();

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderProducts(button.dataset.category);

    });

});