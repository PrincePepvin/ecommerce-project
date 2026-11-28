import React, { useState } from "react";

import products from "../utils/products.json";
import categories from "../utils/category.json";

import Navbar from "../components/navbar";
import Card from "../components/card";

function Home() {


    const [search, setSearch] = useState("");


    const [category, setCategory] = useState("All");



    const filteredProducts = products.filter((item) => {


        const matchCategory =
            category === "All" || item.category === category;


        const matchSearch =
            item.name
                .toLowerCase()
                .includes(search.toLowerCase());



        return matchCategory && matchSearch;
    });


    return (
        <div>

            <Navbar
                search={search}
                setSearch={setSearch}
            />


            <div className="buttons">

                {categories.map((cat) => (

                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                    >
                        {cat}
                    </button>

                ))}

            </div>



            <div className="container">

                {filteredProducts.map((item) => (

                    <Card
                        key={item._id}
                        product={item}
                    />

                )
                )
                }

            </div>

        </div>
    );
}

export default Home;