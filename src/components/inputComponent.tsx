"use client";
export interface propsInputComponent {
    value?: number;
    changeValue: (value: number) => void;
    display: string;
}
export function InputComponent(props: propsInputComponent) {
    return (
        <div className="bg-gray-200 rounded-lg p-4 flex flex-col gap-2">
            <label htmlFor={props.display}>{props.display}</label>
            <input 
            id={props.display}
            type="number" 
            value={props.value ?? ""}
            onChange={(e) => {
                const parsed = e.target.value === "" ? 0 : Number(e.target.value);
                props.changeValue(parsed);
            }}
            className="bg-gray-300 border border-gray-400 rounded-lg p-2"
            />
        </div>
    )
}