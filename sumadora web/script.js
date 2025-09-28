function calcular() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operacion = document.getElementById('operacion').value;
    const resultadoElemento = document.getElementById('resultado');
  
    if (isNaN(num1) || isNaN(num2)) {
      resultadoElemento.textContent = '¡Por favor, ingresa números válidos!';
      resultadoElemento.style.color = 'red';
      return;
    }
  
    let resultado;
    switch (operacion) {
      case 'sumar':
        resultado = num1 + num2;
        break;
      case 'restar':
        resultado = num1 - num2;
        break;
      case 'multiplicar':
        resultado = num1 * num2;
        break;
      case 'dividir':
        if (num2 === 0) {
          resultadoElemento.textContent = '¡No se puede dividir entre cero!';
          resultadoElemento.style.color = 'red';
          return;
        }
        resultado = num1 / num2;
        break;
      default:
        resultadoElemento.textContent = 'Operación no válida';
        resultadoElemento.style.color = 'red';
        return;
    }
  
    resultadoElemento.textContent = `Resultado: ${resultado}`;
    resultadoElemento.style.color = 'green';
  }
  