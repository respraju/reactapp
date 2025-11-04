import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

interface Product {
    Id: number;
    ProductName: string;
    Category: string;
    Unit: string;
    Color: string;
}

type SortKey = keyof Product;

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

export function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState<string>("");
    const [sortKey, setSortKey] = useState<SortKey>("Id");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [page, setPage] = useState<number>(1);

    useEffect(() => {
        fetch("/data/products.json")
            .then(res => res.json())
            .then((data: Product[]) => setProducts(data));
    }, []);

    const filtered = products.filter(p =>
        p.ProductName.toLowerCase().includes(search.toLowerCase()) ||
        p.Category.toLowerCase().includes(search.toLowerCase())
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
            <h2>Products</h2>
            <input className="form-control mb-3" placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
            <div className="row mb-3">
                {paged.map((p, idx) => {
                    const border = borderColors[idx % borderColors.length];
                    const bg = bgColors[idx % bgColors.length];
                    return (
                        <div className="col-md-3 mb-3" key={p.Id}>
                            <div className={`card h-100 ${border} ${bg}`} style={{ boxShadow: "02px8px rgba(0,0,0,0.08)" }}>
                                <div className="card-body">
                                    <h5 className="card-title">{p.ProductName}</h5>
                                    <h6 className="card-subtitle mb-2 text-muted">ID: {p.Id}</h6>
                                    <p className="card-text">
                                        <strong>Category:</strong> {p.Category}<br />
                                        <strong>Unit:</strong> {p.Unit}<br />
                                        <strong>Color:</strong> {p.Color}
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
