/**
 * =======================================================================================================
 *                                        REACT: STATE VS PROPS
 * =======================================================================================================
 * | FEATURE      | STATE                                                | PROPS                         |
 * |--------------|------------------------------------------------------|-------------------------------|
 * | Source       | Component ke andar hi create hota hai.               | Parent component se paas kiya |
 * |              |                                                      | jata hai.                     |
 * |--------------|------------------------------------------------------|-------------------------------|
 * | Mutability   | Mutable (Ise setState ya useState se change kar      | Read-Only (Ise component ke   |
 * |              | sakte hain).                                         | andar change nahi kiya ja     |
 * |              |                                                      | sakta).                       |
 * |--------------|------------------------------------------------------|-------------------------------|
 * | Data Flow    | Local hota hai (Usi component tak simit).            | Top-To-Bottom (Parent se      |
 * |              |                                                      | Child ki taraf flow karta hai)|
 * |--------------|------------------------------------------------------|-------------------------------|
 * | Re-render    | State change hone par component re-render hota hai.  | Naye props milne par          |
 * |              |                                                      | component re-render hota hai. |
 * =======================================================================================================
 */

import { useState } from "react";
export default function Stateprops() {
    const [ageVisible, SetAgeVisible] = useState(true);
    return (
        <div>
            <User name="kuldeep" course="MCA" age="21" ageVisible={ageVisible}/>
            <User name="shubham" course="BCA" age="18" ageVisible={ageVisible}/>
            <button onClick={() => SetAgeVisible(!ageVisible)}>
                { ageVisible ? "Hide Age": "Show Age"}
            </button>
        </div>
    );
    
}
function User(userData) {
    return (
        <div>
            <p><strong>Name:</strong> {userData.name}</p> 
            <p><strong>Course:</strong> {userData.course}</p>
            { userData.ageVisible && <p><strong>Age:</strong> {userData.age}</p>}
        </div>
    )
}
