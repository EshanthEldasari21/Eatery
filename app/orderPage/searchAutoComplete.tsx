import React, { useState, useEffect } from "react";

type Address = {
  name?: string;
  street?: string;
  locality?: string;
  county?: string;
  postcode?: number;
  city?: string;
  state?: string;
  country?: string;
};

type Props = {
  onSelect: (
    fullAddress: string,
    name?: string,
    street?: string,
    locality?: string,
    county?: string,
    postcode?: number,
    city?: string,
    state?: string,
    country?: string
  ) => void;
};

const SearchAutoComplete: React.FC<Props> = ({ onSelect }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Address[]>([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 3) return setSuggestions([]);

      try {
        const res = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5`
        );
        const data = await res.json();

        const addresses: Address[] = data.features.map(
          (feature: any) => feature.properties
        );
        setSuggestions(addresses);
      } catch (err) {
        console.error("Photon fetch error:", err);
      }
    };

    const debounce = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounce);
  }, [query]);

  return (
    <div style={{ position: "relative" }}>
      <input
        type="text"
        placeholder="Search your address"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "90%",
          padding: "8px",
          marginBottom: "10px",
        }}
      />
      {suggestions.length > 0 && (
        <ul
          style={{
            position: "absolute",
            zIndex: 1001,
            width: "90%",
            backgroundColor: "#fff",
            border: "1px solid #ccc",
            borderRadius: "6px",
            maxHeight: "150px",
            overflowY: "auto",
            padding: 0,
            margin: 0,
            listStyle: "none",
          }}
        >
          {suggestions.map((sugg, i) => {
            const {
              name,
              street,
              locality,
              county,
              postcode,
              city,
              state,
              country,
            } = sugg;

            const fullAddress = `${name || ""} ${street || ""} ${locality || ""} ${county || ""} ${postcode || ""} ${city || ""} ${state || ""} ${country || ""}`.trim();

            return (
              <li
                key={i}
                onClick={() => {
                  onSelect(
                    fullAddress,
                    name,
                    street,
                    locality,
                    county,
                    postcode,
                    city,
                    state,
                    country
                  );
                  setQuery(fullAddress);
                  setSuggestions([]);
                }}
                style={{
                  padding: "8px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee",
                }}
              >
                {fullAddress}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SearchAutoComplete;
