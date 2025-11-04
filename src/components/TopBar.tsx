import React from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const TopBar: React.FC = () => {
 return (
 <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
 <div className="container-fluid">
 <Link className="navbar-brand" to="/">Management</Link>
 <div className="collapse navbar-collapse">
 <ul className="navbar-nav me-auto mb-2 mb-lg-0">
 <li className="nav-item">
 <Link className="nav-link" to="/customers">Customers</Link>
 </li>
 <li className="nav-item">
 <Link className="nav-link" to="/products">Products</Link>
 </li>
 <li className="nav-item">
 <Link className="nav-link" to="/orders">Orders</Link>
 </li>
 </ul>
 </div>
 </div>
 </nav>
 );
};

export default TopBar;
