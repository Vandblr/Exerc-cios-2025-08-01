const personagem1 = "Lucian";
    let raca1 = "Humano";
    let skill1 = "disparo iluminante";
    let paisDeOrigem1 = "Demacia";
    let rota1 = "Bot-Laner";

    let personagem2 = "Orianna";
    let raca2 = "Mago";
    let skill2 = "Onda de Choque";
    let paisDeOrigem2 = "Piltover/Zaum";
    let rota2 = "Mid-Laner";

    let personagem3 = "Aatrox";
    let raca3 = "Darkin";
    let skill3 = "Correntes infernais";
    let paisDeOrigem3 = "Shurima";
    let rota3 = "Top-Laner";

    function mostrarPersonagem1() {
      alert(
        "Personagem: " + personagem1 + "\n" +
        "Raça: " + raca1 + "\n" +
        "Skill: " + skill1 + "\n" +
        "País de Origem: " + paisDeOrigem1 + "\n" +
        "Rota: " + rota1
      );
    }

    function mostrarPersonagem2() {
      alert(
        "Personagem: " + personagem2 + "\n" +
        "Raça: " + raca2 + "\n" +
        "Skill: " + skill2 + "\n" +
        "País de Origem: " + paisDeOrigem2 + "\n" +
        "Rota: " + rota2
      );
    }

    function mostrarPersonagem3() {
      alert(
        "Personagem: " + personagem3 + "\n" +
        "Raça: " + raca3 + "\n" +
        "Skill: " + skill3 + "\n" +
        "País de Origem: " + paisDeOrigem3 + "\n" +
        "Rota: " + rota3
      );
    }

    document.getElementById('btn1').addEventListener('click', mostrarPersonagem1);
    document.getElementById('btn2').addEventListener('click', mostrarPersonagem2);
    document.getElementById('btn3').addEventListener('click', mostrarPersonagem3);