let botao = document.getElementById("botao")
let textbox = document.getElementById("textbox")
let mensagens = document.getElementById("mensagens")

botao.onclick = function(){
    let texto = textbox.value

    if (texto === ""){
        return
    }

    let novamensagens = document.createElement("p")
    novamensagens.textContent = ("Anonimo: " + texto)

    mensagens.appendChild(novamensagens)

    textbox.value = ""
}

