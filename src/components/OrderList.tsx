import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

interface Order {
    Id: number;
    CustomerId: number;
    ProductId: number;
    OrderDate: string;
    TotalAmount: number;
    Notes: string;
}

type SortKey = keyof Order;

const PAGE_SIZE = 8;
const borderColors = [
    "border-primary",
    "border-success",
    "border-info",
    "border-warning",
    "border-danger",
    "border-secondary",
    "border-dark",
    "border-light"
];
const bgColors = [
    "bg-light",
    "bg-white",
    "bg-info-subtle",
    "bg-warning-subtle",
    "bg-success-subtle",
    "bg-primary-subtle"
];

export function OrderList() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [search, setSearch] = useState<string>("");
    const [sortKey, setSortKey] = useState<SortKey>("Id");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [page, setPage] = useState<number>(1);

    useEffect(() => {
        fetch("/data/orders.json")
            .then(res => res.json())
            .then((data: Order[]) => setOrders(data));
    }, []);

    const filtered = orders.filter(o =>
        o.Notes.toLowerCase().includes(search.toLowerCase()) ||
        String(o.CustomerId).includes(search) ||
        String(o.ProductId).includes(search)
    );

    const sorted = [...filtered].sort((a, b) => {
        if (a[sortKey] < b[sortKey]) return sortOrder === "asc" ? -1 : 1;
        if (a[sortKey] > b[sortKey]) return sortOrder === "asc" ? 1 : -1;
        return0;
    });

    // Paging
    const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
    const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <div className="container">
            <h2>Orders</h2>
            <input className="form-control mb-3" placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
            <div className="row mb-3">
                {paged.map((o, idx) => {
                    const border = borderColors[idx % borderColors.length];
                    const bg = bgColors[idx % bgColors.length];
                    return (
                        <div className="col-md-3 mb-3" key={o.Id}>
                            <div className={`card h-100 ${border} ${bg}`} style={{ boxShadow: "02px8px rgba(0,0,0,0.08)" }}>
                                <div className="card-body">
                                    <h5 className="card-title">Order #{o.Id}</h5>
                                    <h6 className="card-subtitle mb-2 text-muted">Date: {o.OrderDate}</h6>
                                    <p className="card-text">
                                        <strong>Customer ID:</strong> {o.CustomerId}<br />
                                        <strong>Product ID:</strong> {o.ProductId}<br />
                                        <strong>Total:</strong> ${o.TotalAmount}<br />
                                        <strong>Notes:</strong> {o.Notes}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <nav>
                <ul className="pagination justify-content-center">
                    <li className={`page-item${page === 1 ? ' disabled' : ''}`}>
                        <button className="page-link" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
                    </li>
                    {[...Array(totalPages)].map((_, i) => (
                        <li key={i + 1} className={`page-item${page === i + 1 ? ' active' : ''}`}>
                            <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
                        </li>
                    ))}
                    <li className={`page-item${page === totalPages ? ' disabled' : ''}`}>
                        <button className="page-link" onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
