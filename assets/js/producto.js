const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

const product = products.find(p => p.slug === slug);

const container = document.getElementById("productDetail");
const relatedContainer = document.getElementById("relatedProducts");

if (!product) {

    container.innerHTML = `

        <div class="text-center py-5">

            <h2>Producto no encontrado</h2>

            <a href="index.html" class="btn btn-monokings mt-3">

                Volver al catálogo

            </a>

        </div>

    `;

} else {

    container.innerHTML = `

    <div class="row g-5 align-items-start">

        <div class="col-lg-6">

            <div class="product-image-container">

                <img
                    id="mainImage"
                    src="${product.images.cover}"
                    class="img-fluid rounded shadow-lg"
                    alt="${product.name}">

            </div>

            <div
                class="d-flex justify-content-center flex-wrap gap-3 mt-4"
                id="gallery">

                ${product.images.gallery.map((image,index)=>`

                    <img

                        src="${image}"

                        class="gallery-thumb ${index===0?'active-thumb':''}"

                        onclick="changeImage('${image}',this)"

                        alt="${product.name}">

                `).join("")}

            </div>

        </div>

        <div class="col-lg-6">

            <span class="product-badge mb-3 d-inline-block">

                ${product.badge}

            </span>

            <br><br>

            <span class="badge bg-dark">

                ${product.category}

            </span>

            <h1 class="display-5 fw-bold mt-3">

                ${product.name}

            </h1>

            <div class="text-warning fs-4 mb-3">

                ★★★★★

            </div>

            <h2 class="price mb-4">

                ${product.price}

            </h2>

            <p class="lead">

                ${product.description}

            </p>

            <hr>

            <h5>Colores disponibles</h5>

            <div class="mb-4">

                ${product.colors.map(color=>`

                    <span class="badge bg-secondary p-2 me-2">

                        ${color}

                    </span>

                `).join("")}

            </div>

            <h5>Tallas</h5>

            <div class="mb-4">

                ${product.sizes.map(size=>`

                    <span class="badge bg-light text-dark border p-2 me-2">

                        ${size}

                    </span>

                `).join("")}

            </div>

            <div class="alert alert-light border">

                <i class="bi bi-truck"></i>

                Envíos a toda Guatemala

                <br>

                <i class="bi bi-credit-card"></i>

                Pago contra entrega

            </div>

            <div class="d-grid gap-3">

                <a

                    href="https://wa.me/50230348325?text=${encodeURIComponent("Hola, quiero pedir la camiseta " + product.name)}"

                    target="_blank"

                    class="btn btn-monokings btn-lg">

                    <i class="bi bi-whatsapp"></i>

                    Pedir por WhatsApp

                </a>

                <a

                    href="index.html"

                    class="btn btn-outline-dark">

                    ← Volver al catálogo

                </a>

            </div>

        </div>

    </div>

    `;

}

/*==================================
CAMBIO DE IMAGEN
==================================*/

function changeImage(image, thumb){

    const main=document.getElementById("mainImage");

    main.style.opacity="0";

    setTimeout(()=>{

        main.src=image;

        main.style.opacity="1";

    },180);

    document.querySelectorAll(".gallery-thumb").forEach(img=>{

        img.classList.remove("active-thumb");

    });

    thumb.classList.add("active-thumb");

}

/*==================================
PRODUCTOS RELACIONADOS
==================================*/

if(product){

    let related=products.filter(p=>

        p.category===product.category &&

        p.id!==product.id

    );

    if(related.length<3){

        products.forEach(p=>{

            if(

                !related.includes(p)

                &&

                p.id!==product.id

            ){

                related.push(p);

            }

        });

    }

    related=related.slice(0,3);

    related.forEach(item=>{

        relatedContainer.innerHTML+=`

        <div class="col-md-4 mb-4">

            <div class="card product-card h-100">

                <a href="producto.html?slug=${item.slug}">

                    <img

                        src="${item.images.cover}"

                        class="card-img-top"

                        alt="${item.name}">

                </a>

                <div class="card-body">

                    <span class="badge bg-dark mb-2">

                        ${item.category}

                    </span>

                    <h5 class="fw-bold">

                        ${item.name}

                    </h5>

                    <h4 class="price">

                        ${item.price}

                    </h4>

                    <a

                        href="producto.html?slug=${item.slug}"

                        class="btn btn-outline-dark w-100">

                        Ver producto

                    </a>

                </div>

            </div>

        </div>

        `;

    });

}