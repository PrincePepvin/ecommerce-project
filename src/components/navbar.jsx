import React from 'react'

function Navbar({ search, setSearch }) {
  return (
    <nav>
      <h2>E commerce </h2>
      <input
        type='text'
        placeholder='Search Product'
        value={search}
        onChange={(e) => setSearch(e.target.value)

        }
      />
    </nav>
  );
}

export default Navbar;
