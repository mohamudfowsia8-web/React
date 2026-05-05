import './App.css';
import Greeting from './components/greeting';
import Header from './components/header';
import Counter from './components/counter';

function App() {
  return (
    <>
    <Header/>
    <Greeting name="Fowsia" surname="Mohamud"/>
    
    <Counter/>
    
  </>

  );
}

export default App;
