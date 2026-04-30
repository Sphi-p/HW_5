import "./styles.css";
import { memo, useCallback, useState } from "react";

const ChildNoMemo = ({ addition }: { addition: () => void }) => {
    console.log("❌ memo ❌ callback")
    return (
        <div className="child-card">
            <p>Child NO memo</p>
            <button className="btn" type="button" onClick={addition}>+1 to counter</button>
        </div>
    )
}

const ChildMemo = memo(function ChildMemo({ addition, callback }: { addition: () => void, callback: boolean }) {
    console.log("✅ memo", callback ? " ✅ callback" : "❌ callback")
    return (
        <div className="child-card">
            <p>Child with memo</p>
            <button className="btn" type="button" onClick={addition}>+1 to counter</button>
        </div>
    )
})

const UseCallbackExample = () => {
    const [count, setCount] = useState(0);

    const addition = () => setCount(curCount => curCount + 1);

    const additionCallback = useCallback(() => {
        setCount(curCount => curCount + 1);
    }, []);

    return (<>
        <h2>1.2. useCallback — Оптимизация обработчиков</h2>
        <div style={{ display: "flex" }}>
            <div>
                <p>Counter: {count}</p>
                <button type="button" className="btn" onClick={additionCallback}>+1 to counter</button>
            </div>
            <ChildNoMemo addition={addition} />

            <ChildMemo addition={addition} callback={false} />
            <ChildMemo addition={additionCallback} callback={true} />
        </div>
    </>
    )
}

export default UseCallbackExample;