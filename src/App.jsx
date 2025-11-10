import NavigationBar from "./components/NavBar";
import { Outlet } from "react-router-dom";

function MainApp() {
  return (
    <>
      <NavigationBar />
      <Outlet />
    </>
  );
}

export default MainApp;
