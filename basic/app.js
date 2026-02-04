const button = document.querySelector("button");
const input = document.querySelector("input")

// button.addEventListener("click", () => {
//     const name = input.value;
//     console.log(name)
// })

button.addEventListener("click", async () => {
    const name = input.value;
    
    const response = await fetch(
        `http://127.0.0.1:8000/hello?name=${name}`
    );

    const data = await response.json();
    alert(data.message)

})