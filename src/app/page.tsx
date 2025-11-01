"use client";
import React from "react";
import { entradasCalificacionFinal } from "./api/calculoCalificacionFinal/route";
import { propsInputComponent, InputComponent } from "@/components/inputComponent";

export default function Home() {
  const [promedio_tareas, setPromedioTareas] = React.useState<number>(0);
  const [promedio_quizzes, setPromedioQuizzes] = React.useState<number>(0);
  const [calificacion_examen_final, setCalificacionExamenFinal] = React.useState<number>(0);
  const [porcentaje_asistencia, setPorcentajeAsistencia] = React.useState<number>(0);
  const [ponderacion_tareas, setPonderacionTareas] = React.useState<number>(0);
  const [ponderacion_quizzes, setPonderacionQuizzes] = React.useState<number>(0);
  const [ponderacion_examen_final, setPonderacionExamenFinal] = React.useState<number>(0);
  const [resultadoFinal, setResultadoFinal] = React.useState<number | null>(null);

  const propsInput: propsInputComponent[] = [
    {
      value: promedio_tareas,
      changeValue: setPromedioTareas,
      display: "Promedio de las tareas"
    },
    {
      value: promedio_quizzes,
      changeValue: setPromedioQuizzes,
      display: "Promedio de los quizzes"
    },
    {
      value: calificacion_examen_final,
      changeValue: setCalificacionExamenFinal,
      display: "Calificacion del examen final"
    },
    {
      value: porcentaje_asistencia,
      changeValue: setPorcentajeAsistencia,
      display: "Porcentaje de asistencia"
    },
    {
      value: ponderacion_tareas,
      changeValue: setPonderacionTareas,
      display: "Ponderacion de las tareas",
    },
    {
      value: ponderacion_quizzes,
      changeValue: setPonderacionQuizzes,
      display: "Ponderacion de los quizzes",
    },
    {
      value: ponderacion_examen_final,
      changeValue: setPonderacionExamenFinal,
      display: "Ponderacion del examen final",
    }
  ]

  const handleUploadData = async () => {
    const data: entradasCalificacionFinal = {
      promedio_tareas,
      promedio_quizzes,
      calificacion_examen_final,
      porcentaje_asistencia,
      ponderacion_tareas,
      ponderacion_quizzes,
      ponderacion_examen_final
    };
    const response = await fetch('/api/calculoCalificacionFinal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    setResultadoFinal(result.result);
  }

  return (
    <div className="m-5 bg-base-100 grid-cols-1 justify-center">
      <div className="">
        <h1 className="text-lg font-bold text-center">Módulo Cálculo de Calificación</h1>
      </div>
      {/* Sección entrada de datos */}
      <div className="grid grid-cols-2 bg-base-200 gap-2">
        {propsInput.map(prop => (
          <InputComponent
            {...prop}
            key={prop.display}
          />
        ))}
      </div>
      <div className="flex justify-center mt-4">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          onClick={handleUploadData}
        >
          Calcular Calificación Final
        </button>
      </div>
      {/* Sección resultado */}
      <div className="mt-4 text-center">
        {resultadoFinal !== null && (
          <div>
            <h2 className="text-xl font-semibold">Calificación Final: {resultadoFinal}</h2>
          </div>
        )}
      </div>
    </div >
  );
}
