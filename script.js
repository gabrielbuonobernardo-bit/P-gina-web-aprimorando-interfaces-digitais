 const botoes = document.querySelectorAll("button");

    botoes.forEach(function (botao){
        let curtiu = false;
        botao.addEventListener("click", botaoClicado);
        function botaoClicado(){
            console.log("fuiclicado");
            let texto = botao.querySelector("span");
            if(curtiu === false){
                texto.textContecnt++;
                curtiu = true;
            }
            else{
                texto.textContecnt--;
                curtiu = false;
            }
            }
        }
    
    )