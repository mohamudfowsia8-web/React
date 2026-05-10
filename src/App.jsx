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
import UserList from "./components/UserList";
import NameForm from  "./components/NameForm";
import UncontrolledInput from "./components/UncontrolledInput";
function APP() {
  return( 
    <>

      <NameForm />
      <ThemeToggle />
      <UncontrolledInput />
      <UserList />
      <Header />
      
      <Notification hasNewMessagges ={true} />
      <Dashboard isLoggedIn = {true}/>
      <Greeting name="Fowsia" surname="Mohamud" />
      <WelcomeMessage  isLoggedIn = {true} />
      <Clicker />
      <Greeting name="Fowsia" surname="Mohamud" />
      <Inputer />
      <Tiriye />
    </>
  );
 }


export default APP;

