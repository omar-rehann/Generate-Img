    const input = document.getElementById("enter");
    const btn = document.getElementById("gen");
    const imagesContainer = document.getElementById("images");

    btn.onclick = function() {
        const keyword = input.value.trim();
        if (keyword === "") {
            alert("Please Enter Keyword")
            return;
        }
        const container = document.createElement("div");
        const img = document.createElement("img");
        img.src = `https://picsum.photos/300/200?random=${Math.floor(Math.random() * 1000)}`;
        img.alt = keyword;

        container.appendChild(img);
        imagesContainer.appendChild(container);
        input.value = ""
    };