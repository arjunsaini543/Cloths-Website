import "./App.css";
import { useState } from "react";
import men_cateogary from "../public/Men.js";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Outlet,
} from "react-router-dom";

import Rootlayout from "../Pages/Rootlayout";
import Shop from "../Components/Shop";
import Men from "../Pages/Men";
import Women from "../Pages/Women";
import Kids from "../Pages/Kids";
import Cart from "../Pages/Cart";
import CheckoutPage from "../Pages/Checkout";
import Order from "../Pages/Order";
import Details from "../Pages/Details";

function App() {
  const [itemcount, setitemcount] = useState({});

  const handleAdd = (id) => {
    setitemcount((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleRemove = (id) => {
    setitemcount((prev) => {
      const updated = { ...prev };
      if (!updated[id] || updated[id] <= 1) {
        delete updated[id];
      } else {
        updated[id] -= 1;
      }
      return updated;
    });
  };

  const cartamount = () => {
    let totalamount = 0;
    for (const item in itemcount) {
      if (itemcount[item] > 0) {
        let iteminfo = men_cateogary.find(
          (product) => product.id === Number(item)
        );
        if (iteminfo) {
          totalamount += iteminfo.new_price * itemcount[item];
        }
      }
    }
    return totalamount;
  };

  const LayoutWrapper = () => {
    return (
      <Rootlayout>
        <Outlet context={{ itemcount, cartamount, handleAdd, handleRemove }} />
      </Rootlayout>
    );
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<LayoutWrapper />}>
        <Route index element={<Shop />} />
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
        <Route path="kids" element={<Kids />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="checkout/orderPage" element={<Order />} />
        <Route path="details/:id" element={<Details />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
