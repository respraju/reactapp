import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import TopBar from "./components/TopBar";
import CustomerList from "./components/CustomerList";
import ProductList from "./components/ProductList";
import OrderList from "./components/OrderList";

function App() {
 return (
 <Router>
 <TopBar />
 <Routes>
 <Route path="/customers" element={<CustomerList />} />
 <Route path="/products" element={<ProductList />} />
 <Route path="/orders" element={<OrderList />} />
 <Route path="/" element={<CustomerList />} />
 </Routes>
 </Router>
 );
}

export default App;
