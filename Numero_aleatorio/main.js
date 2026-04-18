function gerarNumerosAleatoriosUnicos(qtd, min, max) {
    //Set é um construtor que nao permite armazenar valores duplicados
    const numeros = new Set();
  
    //enquanto tamanho de 'numeros' for < 20
    while (numeros.size < qtd) {
      num_jpg = (Math.floor(Math.random() * (max - min + 1)) + min) + ".jpg";
      numeros.add(num_jpg);
    }
  
    //Transforma Set em Array
    return Array.from(numeros);
  }
  
  const numerosUnicos = gerarNumerosAleatoriosUnicos(20, 1, 20);
  console.log(numerosUnicos);


  