import React, { useEffect, useState, memo, useCallback, useMemo } from "react";

// Parent Component
export default function ReRender() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  const handleClick = useCallback(() => {
    console.log("Parent Clicked");
  },[]);

  const user = useMemo(() => {
    return {
        name : "Anshika"
    }
  },[]);

  return (
    <div style={{ padding: "20px", textAlignment: "center" }}>
      { show && <h2>This is some another text</h2>}
      <button onClick={() => setShow(!show)}>{show ? "Hide karo": "Show karo"}</button>
      <br/><br/>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button onClick={() => setCount((c) => c - 1)}>-</button>

      {/* Rendering Childs */}
      <Count count = {count} onclick={handleClick} user = {user}/>
    </div>
  );
}

const Count = memo(({count, onclick, user}) => {
  console.log("Child rendered");
  return (
    <div>
        <h1>Count {count}</h1>
        <h2>{user.name}</h2>
        <button onClick={onclick}>Child Button</button>
    </div>
  );
});
