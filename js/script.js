// 1. SELECCIONAR ELEMENTOS
const pantalla = document.getElementById('pantalla');
const botones = document.querySelectorAll('.btn');

// 2. VARIABLES DE ESTADO
let expresion = '';      // Guarda lo que se va a calcular (ej: "2+3")
let resultadoMostrado = false;

// 3. ACTUALIZAR PANTALLA
function actualizarPantalla() {
    pantalla.value = expresion || '0';
}

// 4. AGREGAR CARÁCTER
function agregarCaracter(caracter) {
    // Si se mostró un resultado y se presiona un número, empezar nueva expresión
    if (resultadoMostrado && !isNaN(caracter)) {
        expresion = caracter;
        resultadoMostrado = false;
    } else {
        expresion += caracter;
    }
    actualizarPantalla();
}

// 5. LIMPIAR TODO
function limpiar() {
    expresion = '';
    resultadoMostrado = false;
    actualizarPantalla();
}

// 6. CALCULAR RESULTADO
function calcular() {
    try {
        // Reemplazar × por * y ÷ por / (si usáramos esos símbolos)
        let operacion = expresion;
        const resultado = eval(operacion);
        
        if (isNaN(resultado) || !isFinite(resultado)) {
            throw new Error('Operación inválida');
        }
        
        expresion = resultado.toString();
        resultadoMostrado = true;
        actualizarPantalla();
    } catch (error) {
        pantalla.value = 'Error';
        setTimeout(() => {
            limpiar();
        }, 1000);
    }
}

// 7. ASIGNAR EVENTOS A LOS BOTONES
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const texto = boton.textContent;
        
        if (boton.classList.contains('numero') || boton.classList.contains('punto')) {
            agregarCaracter(texto);
        } else if (boton.classList.contains('limpiar')) {
            limpiar();
        } else if (boton.classList.contains('igual')) {
            calcular();
        } else if (boton.classList.contains('operacion')) {
            agregarCaracter(texto);
        }
    });
});

// 8. SOPORTE PARA TECLADO (opcional)
document.addEventListener('keydown', (e) => {
    const tecla = e.key;
    
    // Números y operadores básicos
    if (/[0-9+\-*/.]/.test(tecla)) {
        e.preventDefault();
        agregarCaracter(tecla);
    }
    // Enter para calcular
    else if (tecla === 'Enter') {
        e.preventDefault();
        calcular();
    }
    // Escape o C para limpiar
    else if (tecla === 'Escape' || tecla === 'c' || tecla === 'C') {
        limpiar();
    }
});

// Mensaje de inicio en consola
console.log('🚀 Calculadora Visual - Lista para usar');
console.log('💡 Puedes usar el teclado numérico también');