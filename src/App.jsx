import './App.css';
import { useReducer, createContext } from 'react';
import { reducer, initStore } from './reducer/reducer';

import BoxContainer from './components/BoxContainer'
import PannelContainer from './components/PannelContainer'


export const AppContext = createContext(null);

const App = () => {
  const [state, dispatch] = useReducer(reducer, initStore)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <div className='container'>
        <BoxContainer/>
        <PannelContainer />
      </div>
    </AppContext.Provider>
  )
}

export default App;
