import "./styles.css";
import { useMemo, useState } from "react";

const sum = (numbers: number[]): number => {
    console.log("❗ doing sums");
    let sum = 0;
    for(const i of numbers) {
        sum += i;
    }
    return sum;
}

function generateNumArr(length: number): number[] {
  return Array.from({ length }, () => Math.floor(Math.random() * 100) + 1);
}

const UseMemoExample = () => {
    const [numbers, setNumbers] = useState(() => generateNumArr(10));
    const [state, setState] = useState(0);

    const arrSum = useMemo(() => sum(numbers), [numbers]);

    return (
        <div>
            <h2>1.3. useMemo — Оптимизация вычислений</h2>
            Сумма массива {arrSum}
            <button type="button" className="btn" onClick={() => setNumbers(generateNumArr(10))}>Новый массив</button>
            Сторонний счетчик: {state}
            <button type="button" className="btn" onClick={() => setState(curState => curState + 1)}>+1 к стороннему счетчику</button>
        </div>
    )
}

export default UseMemoExample;