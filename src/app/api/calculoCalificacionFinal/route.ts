import { NextResponse, NextRequest } from "next/server";
import { comprobarValor, comprobarPorcentajePonderaciones, calcularCalificacionFinal } from "../../../../lib/funcionesAuxiliares";

export interface entradasCalificacionFinal {
    promedio_tareas: number;
    promedio_quizzes: number;
    calificacion_examen_final: number;
    porcentaje_asistencia: number;
    ponderacion_tareas: number;
    ponderacion_quizzes: number;
    ponderacion_examen_final: number;
}

export async function POST(req: NextRequest) {
    const data: entradasCalificacionFinal = await req.json();

    /*
        promedio_tareas, promedio_quizzes y promedio_examen_final son flotantes con un rango del 0 al 10.0
        porcentaje_asistencia es un entero de un rango de 0 a 100
        ponderaciones son igualmente flotantes con un rango del 0 al 10.0
    */

    if (!comprobarValor(true, data.promedio_tareas)) {
        return NextResponse.json({ result: -1.0 });
    } else if (!comprobarValor(true, data.promedio_quizzes)) {
        return NextResponse.json({ result: -1.0 });
    } else if (!comprobarValor(true, data.calificacion_examen_final)) {
        return NextResponse.json({ result: -1.0 });
    } else if (!comprobarValor(false, data.porcentaje_asistencia)) {
        return NextResponse.json({ result: -1.0 });
    } else if (!comprobarPorcentajePonderaciones(data.ponderacion_tareas, data.ponderacion_quizzes, data.ponderacion_examen_final)) {
        return NextResponse.json({ result: -1.0 });
    }
    if (data.porcentaje_asistencia < 80) {
        return NextResponse.json({ result: 5.0 })
    } else if (data.calificacion_examen_final < 6) {
        return NextResponse.json({ result: 5.0 })
    }

    const resultado = calcularCalificacionFinal(data);
    return NextResponse.json({ result: resultado });
}