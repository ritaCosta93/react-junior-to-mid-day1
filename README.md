
---

# 🛒 Products List App

A simple **React + TypeScript** product listing application with **search, filtering, sorting, and pagination**. This project demonstrates state management with React hooks and clean UI layout using utility-first CSS (e.g., Tailwind).

---

![Products List App Screenshot](./public/screenshot.png)

## ✨ Features

* 🔍 **Search** products by name
* 🏷️ **Filter** by category (Tech, Food, Clothing)
* 💲 **Order by price** (Ascending / Descending)
* 🔤 **Sort by name** (A–Z / Z–A)
* 📄 **Pagination** with Previous & Next controls
* ⚡ **Instant updates** using React state & effects
* ✅ Built with **TypeScript** for type safety

---

## 🧱 Tech Stack

* **React**
* **TypeScript**
* **RSBuild / Vite-style tooling**
* **Tailwind CSS / Utility CSS**
* **Local mock database**

---

## 📁 Project Structure

```bash
src/
│
├── components/
│   └── ProductsList.tsx
│
├── util/
│   └── db.ts        # initialProducts data
│
├── App.tsx
└── main.tsx
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
# or
pnpm install
```

### 2. Start the development server

```bash
npm run dev
# or
pnpm dev
```

The app will run at:

```
http://localhost:3000
```

---

## 🧪 Functionality Overview

### ✅ Search

Filters products by name in real time.

### ✅ Category Filter

Shows only products that match the selected category.

### ✅ Order by Price

Sorts products by price (ascending or descending).

### ✅ Sort by Name

Alphabetical sorting from A–Z or Z–A.

### ✅ Pagination

* Displays **5 products per page**
* Automatically resets to **Page 1** when filters change
* Includes **Prev / Next navigation**
* Displays:

  ```
  currentPage of totalPages
  ```

---

## 🧠 Key Logic

* Filters products using:

  ```ts
  product.name.toLowerCase().includes(searchFilter.toLowerCase())
  ```

* Pagination logic:

  ```ts
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(start, end);
  ```

* `useEffect` resets pagination when filters change:

  ```ts
  useEffect(() => {
    setCurrentPage(1);
  }, [searchFilter, categoryFilter, order, sort]);
  ```

---

## 📦 Sample Product Data

Stored in:

```ts
util/db.ts
```

Example structure:

```ts
{
  id: number;
  name: string;
  category: 'Tech' | 'Food' | 'Clothing';
  price: number;
  stock: number;
}
```

---

## 📄 License

This project is open-source and free to use for learning and personal projects.

---
