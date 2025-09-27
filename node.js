let form = document.getElementById("myForm");
        let general = document.getElementById("general");

        form.addEventListener("submit", function(e) {
            e.preventDefault(); // sahifa refresh bo‘lmasin

            let imageFile = document.getElementById("image").files[0];
            let name = document.getElementById("name").value;
            let about = document.getElementById("about").value;
            let price = document.getElementById("price").value;

            
            let imageURL = imageFile ? URL.createObjectURL(imageFile) : "";

            let box = document.createElement("div");
            box.classList.add("card");

            box.innerHTML = `
                <img src="${imageURL}" alt="">
                <h2>${name}</h2>
                <p>${about}</p>
                <p>${price} so'm</p>
            `;

            general.append(box);

            
            form.reset();
        });