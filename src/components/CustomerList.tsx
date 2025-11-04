import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

interface Customer {
    Id: number;
    FirstName: string;
    LastName: string;
    Email: string;
    Phone: string;
    Address: string;
}

type SortKey = keyof Customer;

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

export function CustomerList() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [search, setSearch] = useState<string>("");
    const [sortKey, setSortKey] = useState<SortKey>("Id");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [page, setPage] = useState<number>(1);

    useEffect(() => {
        fetch("/data/customers.json")
            .then(res => res.json())
            .then((data: Customer[]) => setCustomers(data));
    }, []);

    const filtered = customers.filter(c =>
        c.FirstName.toLowerCase().includes(search.toLowerCase()) ||
        c.LastName.toLowerCase().includes(search.toLowerCase()) ||
        c.Email.toLowerCase().includes(search.toLowerCase())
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
            <h2>Customers</h2>
            <input className="form-control mb-3" placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
            <div className="row mb-3">
                {paged.map((c, idx) => {
                    const border = borderColors[idx % borderColors.length];
                    const bg = bgColors[idx % bgColors.length];
                    return (
                        <div className="col-md-3 mb-3" key={c.Id}>
                            <div className={`card h-100 ${border} ${bg}`} style={{ boxShadow: "02px8px rgba(0,0,0,0.08)" }}>
                                <div className="card-body">
                                    <h5 className="card-title">{c.FirstName} {c.LastName}</h5>
                                    <h6 className="card-subtitle mb-2 text-muted">ID: {c.Id}</h6>
                                    <p className="card-text">
                                        <strong>Email:</strong> {c.Email}<br />
                                        <strong>Phone:</strong> {c.Phone}<br />
                                        <strong>Address:</strong> {c.Address}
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
