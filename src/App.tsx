import * as React from 'react';
import TopBar from './components/TopBar';
import { CustomerList } from './components/CustomerList';
import { ProductList } from './components/ProductList';
import { OrderList } from './components/OrderList';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
 return (
 <>
 <TopBar />
 <Routes>
 <Route path="/customers" element={<CustomerList />} />
 <Route path="/products" element={<ProductList />} />
 <Route path="/orders" element={<OrderList />} />
 <Route path="/" element={<CustomerList />} />
 </Routes>
 </>
 );
}

export default App;
