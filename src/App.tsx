import { useState } from 'react';
import UseContextTheme from "./tasks/1.1. useContext";
import UseCallbackExample from './tasks/1.2. useCallback';
import UseMemoExample from './tasks/1.3. useMemo';
import UseRefExample from './tasks/1.4. useRef';
import UseReducerExample from './tasks/1.5. useReducer';
import UseReactMemoExample from './tasks/1.6. React.Memo';
import BadForm from './forms/2.1. BadForm';
import GoodForm from './forms/2.2. GoodForm';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <UseContextTheme />
      <UseCallbackExample />
      <UseMemoExample />
      <UseRefExample />
      <UseReducerExample />
      <UseReactMemoExample /> */}

      {/* <BadForm /> */}
      <GoodForm />
    </>
  )
}

export default App
