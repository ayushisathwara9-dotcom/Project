import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SearchResults() {
  const query = useQuery().get("query")?.toLowerCase() || "";
  const navigate = useNavigate();

  useEffect(() => {

    // Gujarati
    if (query.includes("gujarati") && query.includes("ring")) {
      navigate("/rings");
    } 
    else if (query.includes("gujarati") && query.includes("necklace")) {
      navigate("/necklaces");
    }
    else if (query.includes("gujarati") && query.includes("earring")) {
      navigate("/earrings");
    }
    else if (query.includes("gujarati") && query.includes("bangle")) {
      navigate("/bangles");
    }
    else if (query.includes("gujarati") && query.includes("anklet")) {
      navigate("/anklets");
    }

    // Rajasthani
    else if (query.includes("rajasthani") && query.includes("ring")) {
      navigate("/ring");
    }
    else if (query.includes("rajasthani") && query.includes("necklace")) {
      navigate("/necklace");
    }
    else if (query.includes("rajasthani") && query.includes("earring")) {
      navigate("/earring");
    }
    else if (query.includes("rajasthani") && query.includes("bangle")) {
      navigate("/bangle");
    }
    else if (query.includes("rajasthani") && query.includes("anklet")) {
      navigate("/anklet");
    }

    // Marathi
    else if (query.includes("marathi") && query.includes("ring")) {
      navigate("/ring1");
    }
    else if (query.includes("marathi") && query.includes("necklace")) {
      navigate("/necklace1");
    }
    else if (query.includes("marathi") && query.includes("earring")) {
      navigate("/earring1");
    }
    else if (query.includes("marathi") && query.includes("bangle")) {
      navigate("/bangle1");
    }
    else if (query.includes("marathi") && query.includes("anklet")) {
      navigate("/anklet1");
    }

    // South Indian
    else if (query.includes("south") && query.includes("ring")) {
      navigate("/ring2");
    }
    else if (query.includes("south") && query.includes("necklace")) {
      navigate("/necklace2");
    }
    else if (query.includes("south") && query.includes("earring")) {
      navigate("/earring2");
    }
    else if (query.includes("south") && query.includes("bangle")) {
      navigate("/bangle2");
    }
    else if (query.includes("south") && query.includes("anklet")) {
      navigate("/anklet2");
    }

  }, [query, navigate]);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Searching for "{query}"...</h2>
    </div>
  );
}