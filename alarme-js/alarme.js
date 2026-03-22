//Para trabalharmos com data em js podemos usar a função date:
// A função Date() é um construtor em JavaScript que cria um objeto de data e hora. Ele pode ser usado para obter a data e hora atuais, bem como para criar datas específicas.
//Alguns métodos úteis do objeto Date para trablhar com horas:
    // getHours(): Retorna a hora (0-23).
    // setHours(hours): Define a hora para um valor específico (0-23) - podemos usar este método para somar horas.
    // getTime(): Retorna o número de milissegundos desde 1º de janeiro de 1970.

//.toLocaleString('pt-BR') - retorna horario e data do objeto Date

const perfil = {
    nome: 'Alarme teste',
    quantidade: 4,
    //criei um array de objetos para acessar a hora de disparo e a mensagem individualmente.
    alarme:[
        {dispara: 2, // horas para disparar o alarme,
        mensagem: 'Primeiro alarme disparado!'
        },
        {dispara: 4, // horas para disparar o alarme,
        mensagem: 'Segundo alarme disparado!'
        },
        {dispara: 2, // horas para disparar o alarme,
        mensagem: 'Terceiro alarme disparado!'
        },
        {dispara: 4, // horas para disparar o alarme,
        mensagem: 'Quarto alarme disparado!'
        },
    ]
}

const hora = new Date();

hora.setHours(hora.getHours() + 2); // Soma 1 hora à hora atual

//o método match() é usado para encontrar correspondências em uma string com base em regex. O regex \d{2}:\d{2}:\d{2} é usado para encontrar um padrão de hora no formato HH:MM:SS, onde \d representa um dígito e {2} indica que deve haver exatamente dois dígitos para horas, minutos e segundos. O resultado é um array onde o primeiro elemento (index 0) contém a correspondência encontrada.

const horaFormat = hora.toLocaleString('pt-BR').match(/\d{2}:\d{2}:\d{2}/);
//console.log(horaFormat[0]);




function inicia(qtd, dispara, mensagem) {
    const horaAtual = new Date();

    let iniciaAlarme =  horaAtual.toLocaleString('pt-BR').match(/\d{2}:\d{2}:\d{2}/)[0]
    console.log(`Alarme inicia: ${iniciaAlarme}`);
    
    qtd = perfil.quantidade;
    let ultimoalarme = [];

    for (let i = 0; i < qtd; i++) {
        dispara = perfil.alarme[i].dispara;
        mensagem = perfil.alarme[i].mensagem;

        horaAtual.setHours(horaAtual.getHours() + dispara);
        const horaAlarme = horaAtual.toLocaleString('pt-BR').match(/\d{2}:\d{2}:\d{2}/)[0];

        ultimoalarme.push(horaAlarme);

        console.log(`Alarme configurado para ${horaAlarme} - ${mensagem} - ${dispara} horas a partir do ultimo alarme.`);
    }

    console.log(`Ultimo alarme: ${ultimoalarme[ultimoalarme.length - 1]}`);
}

inicia();