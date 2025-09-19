import React, { useState } from 'react';
import { RiAddLine, RiEditLine, RiDeleteBinLine, RiSearchLine } from 'react-icons/ri';

const ProductsManagement = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Vanilla Latte', category: 'Coffee', price: '$19.90', stock: 42, status: 'Active' },
    { id: 2, name: 'Classic Coffee', category: 'Coffee', price: '$19.90', stock: 35, status: 'Active' },
    { id: 3, name: 'Mocha Coffee', category: 'Coffee', price: '$19.90', stock: 28, status: 'Active' },
    { id: 4, name: 'Iced Coffee Mocha', category: 'Cold Coffee', price: '$15.90', stock: 15, status: 'Active' },
    { id: 5, name: 'Coffee with Cream', category: 'Coffee', price: '$11.90', stock: 0, status: 'Out of Stock' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  return (
    <div className="products-management">
      <div className="section-header">
        <h2>Products Management</h2>
        <button className="btn-primary">
          <RiAddLine /> Add New Product
        </button>
      </div>

      <div className="search-box">
        <RiSearchLine className="search-icon" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product.id}>
                <td>#{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.price}</td>
                <td>
                  <span className={`stock-indicator ${product.stock === 0 ? 'out-of-stock' : 'in-stock'}`}>
                    {product.stock}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${product.status.toLowerCase().replace(' ', '-')}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-edit">
                      <RiEditLine />
                    </button>
                    <button className="btn-delete" onClick={() => deleteProduct(product.id)}>
                      <RiDeleteBinLine />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsManagement;