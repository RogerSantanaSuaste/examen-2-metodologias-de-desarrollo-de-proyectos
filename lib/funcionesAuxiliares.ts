import { entradasCalificacionFinal } from "@/app/api/calculoCalificacionFinal/route";
/**
 * Checa si el valor esta dentro del rango especificado, si no, retorna verdadero significa que lo está, si no, retorna falso.
 * @param isFloat 
 * 
 * @param valor 
 * @returns 
 */
export function comprobarValor(isFloat: boolean, valor: number) {
    if (isFloat) {
        // Checar si el valor esta dentro del rango 0 a 10
        if (valor < 0 || valor > 10) {
            return false;
        } else {
            return true;
        }
    } else {
        // Checar si el valor esta dentro del rango 0 a 100
        // Comprueba si es entero
        if (valor % 1 !== 0) {
            return false;
        } else if (valor < 0 || valor > 100) {
            return false;
        } else {
            return true;
        }
    }
}
/**
 * Comprueba que el valor de las ponderaciones sean 0.0 a 1.0 y revisa que la suma de todas sea menor o igual a 100
 * @param ponderacion_tareas 
 * @param ponderacion_quizzes 
 * @param ponderacion_examen_final 
 */
export function comprobarPorcentajePonderaciones(ponderacion_tareas: number, ponderacion_quizzes: number, ponderacion_examen_final: number) {
    const valores = [ponderacion_tareas, ponderacion_quizzes, ponderacion_examen_final];
    for (const valor of valores) {
        if (valor < 0 || valor > 1) {
            return false;
        }
    }
    const suma = valores.reduce((acc, v) => acc + v, 0);
    if (suma !== 1) {
        return false;
    }
    return true;
}

function calcularValorReal(ponderacion: number, valor: number) {
    return valor * ponderacion;
}
/**
 * Utiliza los parametros de entrada para calcular el resultado final basado en los valores de ponderación y los valores de cada calificacion y promedio.
 * @param data 
 */
export function calcularCalificacionFinal(data: entradasCalificacionFinal) {
    const valorRealTareas = calcularValorReal(data.ponderacion_tareas, data.promedio_tareas);
    const valorRealQuizzes = calcularValorReal(data.ponderacion_quizzes, data.promedio_quizzes);
    const valorRealExamenFinal = calcularValorReal(data.ponderacion_examen_final, data.calificacion_examen_final) 
    const result = valorRealTareas + valorRealQuizzes + valorRealExamenFinal
        return Math.round(result * 10) / 10;
}