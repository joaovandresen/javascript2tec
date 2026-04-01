class Carro{
    constructor(nome, modelo, ano){
        this.nome = nome;
        this.modelo = modelo;
        this.ano = ano;
        
    }
    saudar(){
        console.log(`Olá! Meu nome é $(this.nome)!`)
    }
}

let pessoa1 = new Pessoa ("Xandão", 32, "Professor");
pessoa1.saudar();
