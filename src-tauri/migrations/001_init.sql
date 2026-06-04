CREATE TABLE IF NOT EXISTS companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL,
    industry TEXT,
    career_url TEXT,
    search_url_template TEXT,
    hq_city TEXT,
    company_size TEXT,
    type TEXT,
    notes TEXT,
    last_checked TEXT,
    is_active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER,
    position TEXT NOT NULL,
    job_url TEXT,
    salary_min INTEGER,
    salary_max INTEGER,
    status TEXT DEFAULT 'Wishlist',
    applied_date TEXT,
    deadline TEXT,
    notes TEXT,
    contact_person TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (company_id) REFERENCES companies(id)
);