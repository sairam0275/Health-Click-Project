// import { useRef } from "react";

// export default function Ref(){
//     const inputRef = useRef<HTMLInputElement>(null);

//     const focusInput = ()=>{
//         inputRef.current?.focus();
//     }
//     return(
//         <div>
//             <input type="text"  ref = {inputRef}/>
//             <button onClick={focusInput}>click me</button>
//         </div>

//     )
// }




import { useReducer } from "react";


function Reducer(state : number , action : "inc" | "dec" | "reset"){
    switch(action){
        case "inc" : return state +1;
        case "dec" : return state - 1;
        case "reset" : return 0;
        default : return state;
    }
}

export default function Count(){
    const [count , dispatch ] = useReducer(Reducer, 0);
    return (
        <div>
            <h2>{count}</h2>
            <button onClick={()=>dispatch("inc")}>+1</button>
            <button onClick={()=>dispatch("dec")}>-1</button>
            <button onClick={()=>dispatch("reset")}>reset</button>
        </div>
    )
}