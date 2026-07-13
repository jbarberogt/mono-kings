const featuredProducts = document.getElementById("featuredProducts");
const categoryButtons = document.querySelectorAll(".category-btn");

/*======================================
CREA LA TARJETA
======================================*/

function createProductCard(product) {

    return `

    <div class="col-md-6 col-lg-4 mb-4">

        <div class="card product-card h-100">

            <div class="product-badge">

                ${product.badge}

            </div>

            <a
                href="producto.html?slug=${product.slug}"
                class="text-decoration-none">

                <img

                    src="${product.images.cover}"

                    data-cover="${product.images.cover}"

                    data-hover="${product.images.hover}"

                    class="card-img-top product-image"

                    alt="${product.name}">

            </a>

            <div class="card-body">

                <span class="badge bg-dark mb-2">

                    ${product.category}

                </span>

                <h5 class="card-title fw-bold">

                    ${product.name}

                </h5>

                <div class="text-warning mb-2">

                    ★★★★★

                </div>

                <h4 class="price">

                    ${product.price}

                </h4>

                <p class="small text-muted">

                    ${product.description}

                </p>

                <div class="d-grid gap-2 mt-4">

                    <a

                        href="producto.html?slug=${product.slug}"

                        class="btn btn-outline-dark">

                        Ver detalles

                    </a>

                    <a

                        href="https://wa.me/50230348325?text=Hola,%20quiero%20pedir%20la%20camiseta%20${encodeURIComponent(product.name)}"

                        target="_blank"

                        class="btn btn-monokings">

                        Pedir por WhatsApp

                    </a>

                </div>

            </div>

        </div>

    </div>

    `;

}

/*======================================
RENDER PRODUCTOS
======================================*/

function renderProducts(category = "Todos") {

    featuredProducts.innerHTML = "";

    const filteredProducts = products.filter(product => {

        return category === "Todos" || product.category === category;

    });

    filteredProducts.forEach(product => {

        featuredProducts.innerHTML += createProductCard(product);

    });

    activateHoverImages();

}

/*======================================
FILTROS
======================================*/

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.classList.remove("btn-dark");

            btn.classList.add("btn-outline-dark");

        });

        button.classList.remove("btn-outline-dark");

        button.classList.add("btn-dark");

        renderProducts(button.dataset.category);

    });

});

/*======================================
CAMBIO DE IMAGEN AL PASAR EL MOUSE
======================================*/

function activateHoverImages() {

    const images = document.querySelectorAll(".product-image");

    images.forEach(image => {

        const cover = image.dataset.cover;

        const hover = image.dataset.hover;

        image.addEventListener("mouseenter", () => {

            if (hover) {

                image.src = hover;

            }

        });

        image.addEventListener("mouseleave", () => {

            image.src = cover;

        });

    });

}

/*======================================
INICIAR
======================================*/

renderProducts();