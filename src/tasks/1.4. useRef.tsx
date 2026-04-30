import "./styles.css";
import { useEffect, useRef, useState } from "react";

const UseRefExample = () => {
    const [text, setText] = useState("");
    const curRef = useRef<HTMLInputElement>(null);
    const prevRef = useRef("");

    useEffect(() => { prevRef.current = text });

    const handleClick = () => {
        curRef.current?.focus();
    }

    return (
        <>
            <h2>1.4. useRef — Фокус и предыдущее значение</h2>
            <div style={{ display: "flex" }}>
                <input type="text" name="text" id="text"
                    value={text}
                    ref={curRef}
                    onChange={(e) => setText(() => e.target.value)}
                />
                <button type="button" className="btn" onClick={handleClick}>Focus on input</button>
            </div>
            <p>{prevRef.current || ""}</p>
        </>
    )
}

export default UseRefExample;