import { useState, useEffect } from "react";
export default function LiftingState() {
    const [square, setSquare] = useState(0);
    return (
        <div>
            <h2>Parent: Square {square}</h2>
            <Child setSquare={setSquare}/>
        </div>
    );
}

function Child({ setSquare }) {
    const getSquare = (num) => {
        if(!num) return;
        setSquare(num * num); 
    }
    useEffect(() => {
        getSquare(4);
    },[])
}