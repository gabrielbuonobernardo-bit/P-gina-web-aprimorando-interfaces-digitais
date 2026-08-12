 const botoes = document.querySelector("button");

    botoes.foreach(function (botao){
        let curtiu = false;
        botao.addEventListener("click", botaoClicado);
        function botaoClicado(){
            console.log("fuiclicado");
            let texto = botao.querySelector("span");
            if(curtiu === false){
                texto.textContect++;
                curtiu = true;
            }
            else{
                texto.textContent--;
                curtiu = false;
            }
            }
        }
    
    )