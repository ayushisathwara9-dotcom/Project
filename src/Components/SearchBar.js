import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import searchIcon from "../Assets/search.png";
import "./Search.css";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    navigate(`/search?query=${encodeURIComponent(query)}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search for jewelry..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">
        <img src={searchIcon} alt="Search" />
      </button>
    </form>
  );
};

export default SearchBar;