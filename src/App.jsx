import "./App.css";
import Greeting from "./components/greeting";
import Header from "./components/header";
import { Tiriye } from "./components/counter";
import ThemeToggle from "./ThemeSwitcher";
import Clicker from "./components/Clicker";
import Inputer from "./components/Inputer";
import WelcomeMessage from "./components/WelcomeMessage";
import Dashboard from "./components/Dashboard";
import Notification from "./components/Notification";
function App() {
  return (
    <>
      <ThemeToggle />
      <Header />
      <Notification hasNewMessagges ={true} />
      <Dashboard isLoggedIn = {true}/>
      <Greeting name="Fowsia" surname="Mohamud" />
      <WelcomeMessage  isLoggedIn = {true} />
      <Clicker />
      <Inputer />
      <Tiriye />
      
    </>
  );
}

export default App;