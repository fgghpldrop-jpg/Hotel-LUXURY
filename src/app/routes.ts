import { createBrowserRouter } from "react-router-dom";
import Root from "./components/Root";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import RoomsStandard from "./components/pages/rooms/RoomsStandard";
import RoomsLuxury from "./components/pages/rooms/RoomsLuxury";
import RoomsFamily from "./components/pages/rooms/RoomsFamily";
import ServiceRestaurant from "./components/pages/services/ServiceRestaurant";
import ServiceSpa from "./components/pages/services/ServiceSpa";
import ServiceConference from "./components/pages/services/ServiceConference";
import Gallery from "./components/pages/Gallery";
import Promotions from "./components/pages/Promotions";
import Reviews from "./components/pages/Reviews";
import Booking from "./components/pages/Booking";
import Contacts from "./components/pages/Contacts";
import TestLab from "./components/pages/TestLab";
import Profile from "./components/pages/Profile";
import AuthPage from "./components/pages/AuthPage";
import NotFound from "./components/pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "rooms/standard", Component: RoomsStandard },
      { path: "rooms/luxury", Component: RoomsLuxury },
      { path: "rooms/family", Component: RoomsFamily },
      { path: "services/restaurant", Component: ServiceRestaurant },
      { path: "services/spa", Component: ServiceSpa },
      { path: "services/conference", Component: ServiceConference },
      { path: "gallery", Component: Gallery },
      { path: "promotions", Component: Promotions },
      { path: "reviews", Component: Reviews },
      { path: "booking", Component: Booking },
      { path: "contacts", Component: Contacts },
      { path: "test-lab", Component: TestLab },
      { path: "profile", Component: Profile },
      
      // Добавляем маршрут для авторизации
      { path: "auth", Component: AuthPage }, 
      
      { path: "*", Component: NotFound },
    ],
  },
]);