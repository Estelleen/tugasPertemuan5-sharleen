const form = document.getElementById("form");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const nilaiInput = input.value.trim();
    if (nilaiInput === ""){
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
    } else{
        errorMessage.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");

        const listBaru = document.createElement("li");
        listBaru.textContent = nilaiInput;
        list.append(listBaru);
        input.value = "";
    }
});
