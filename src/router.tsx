
import { createBrowserRouter} from "react-router";
import { Auth } from "./pages/auth/Auth";
import { LayoutPrivate } from "./layouts/Private";
import { PremiumPage } from "./pages/dailyTracking/PremiumPage";
import { GenerateOrders } from "./pages/Generate Orders/GenerateOrders";
import { FreePage } from "./pages/dailyTracking/FreePage";
import { ViewOrders } from "./pages/View Orders/ViewOrders";
import { MyOrders } from "./pages/My orders/MyOrders";
import { PreventivesPage } from "./pages/PreventivesPage/PreventivesPage";

export const router = createBrowserRouter([
  {
    path: "/auth",
    element:<Auth/>

  },
  {
    path: "/",
    element:<FreePage/>,
    index:true
  },
  {
    path: "/private",
    element: <LayoutPrivate/>,
    errorElement:<PremiumPage/>,
    children:[
      {
        index:true,
        element:<PremiumPage/>
      },
      {
        path:"/private/daily-tracking",
        element:<PremiumPage/>
      },
      {
        path:"/private/generate-orders",
        element:<GenerateOrders/>
      },
      {
        path:"/private/view-orders",
        element:<ViewOrders/>
      },
      {
        path:"/private/my-orders",
        element:<MyOrders/>
      },
      {
        path:"/private/preventives",
        element:<PreventivesPage/>
      }
    ]
  },
  {
    path:"*",
    element:<FreePage/>
  }
]);

