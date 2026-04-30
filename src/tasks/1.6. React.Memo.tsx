import { memo, useCallback, useState } from "react";
import "./Styles.css";

const Child = ({ action }: { action: () => void }) => {
    return (
        <div className="child-card">
            🔴 Ребенок без memo
            <button type="button" className="btn" onClick={action}>Действие</button>
        </div>
    )
}

const MemoChild = memo(function MemoChild({ action, callback }: { action: () => void, callback: boolean }) {
    console.log(callback ? "🟢 Ребенок с memo, но c callback" : "🟡 Ребенок с memo, но БЕЗ callback");
    return (
        <div className="child-card">
            {callback ? "🟢 Ребенок с memo, но c callback" : "🟡 Ребенок с memo, но БЕЗ callback"}
            {callback &&
                <p>Компонент memo будет ререндериться, если один из пропсов изменяется, поэтому надо использовать useCallback для создания стабильных ссылок на ф-ции. Иначе React.memo видит каждый раз новую ф-цию. </p>}
            <button type="button" className="btn" onClick={action}>Действие</button>
        </div>
    )
})

const UseReactMemoExample = () => {
    const [parentCount, setParentCount] = useState(0);
    const [childCount, setChildCount] = useState(0);

    const handleCount = () => {
        setChildCount(curCount => curCount + 1);
    };

    const handleCountCallback = useCallback(() => {
        setChildCount(curCount => curCount + 1);
    }, []);

    return (
        <div>
            <h2>1.6. React.memo — Оптимизация рендеринга</h2>
            <button
                type="button"
                className="btn"
                onClick={() => setParentCount(curCount => curCount + 1)}>
                Счетчик родителя: {parentCount}
            </button>
            <div style={{ display: "flex" }}>
                <Child action={handleCount} />
                <MemoChild action={handleCount} callback={false} />
                <MemoChild action={handleCountCallback} callback={true} />
            </div>
        </div>
    )
}

export default UseReactMemoExample;