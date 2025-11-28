import { useEffect, useState } from 'react';
import { initialProducts } from '../util/db';

const ProductsList = () => {
  type CategoryType = '' | 'Tech' | 'Food' | 'Clothing';
  type OrderType = 'asc' | 'desc';
  type SortType = 'A-Z' | 'Z-A';

  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryType>('');
  const [order, setOrder] = useState<OrderType>('asc');
  const [sort, setSort] = useState<SortType>('A-Z');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchFilter, categoryFilter, order, sort]);

  const handleSearch = (filter: string) => {
    setSearchFilter(filter);
  };

  const handleCategory = (filter: CategoryType) => {
    setCategoryFilter(filter);
  };

  const visibleProducts = initialProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchFilter.toLowerCase()) &&
      (categoryFilter === '' || product.category === categoryFilter),
  );

  const sortedProducts = [...visibleProducts].sort((a, b) => {
    // 1️⃣ SORT BY PRICE
    if (order === 'asc') return a.price - b.price;
    if (order === 'desc') return b.price - a.price;

    // 2️⃣ SORT BY NAME
    if (sort === 'A-Z') return a.name.localeCompare(b.name);
    if (sort === 'Z-A') return b.name.localeCompare(a.name);

    return 0;
  });

  const itemsPerPage = 5;
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedProducts = sortedProducts.slice(start, end);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  return (
    <div className="flex flex-col p-4">
      <div className="flex flex-row">
        <input
          type="text"
          className="border border-blue-500 w-full rounded-lg p-2"
          value={searchFilter}
          placeholder="Search..."
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>
      <div className="flex flex-row gap-2 my-2 justify-center">
        <div className="flex flex-col">
          Category
          <select
            className="rounded-lg border border-blue-600"
            value={categoryFilter}
            onChange={(e) => handleCategory(e.target.value as CategoryType)}
          >
            <option value="">All</option>
            <option value="Tech">Tech</option>
            <option value="Food">Food</option>
            <option value="Clothing">Clothing</option>
          </select>
        </div>
        <div className="flex flex-col">
          Order
          <select
            className="rounded-lg border border-blue-600"
            value={order}
            onChange={(e) => setOrder(e.target.value as OrderType)}
          >
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
        </div>
        <div className="flex flex-col">
          Sort
          <select
            className="rounded-lg border border-blue-600"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
          >
            <option value="A-Z">A-Z</option>
            <option value="Z-A">Z-A</option>
          </select>
        </div>
      </div>
      {paginatedProducts.map((product) => (
        <div className="flex flex-col gap-2" key={product.id}>
          <div className="flex flex-row">
            Name: {product.name} | Category: {product.category} | Price:{' '}
            {product.price} | Stock: {product.stock}
          </div>
        </div>
      ))}
      <div className="flex flex-row p-2 gap-2 justify-center border-t border-blue-600 my-2">
        <button
          className="bg-blue-700 text-white p-4 rounded-sm"
          type="button"
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <div className="flex items-center">
          <span className="items-middle">
            {currentPage} of {totalPages}
          </span>
        </div>

        <button
          className="bg-blue-700 text-white p-4 rounded-sm"
          type="button"
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductsList;
