import { useState } from "react";
import "./Quote.css";

function Quote() {

    const [quote, setQuote] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    async function getQuote() {

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "https://dummyjson.com/quotes/random"
            );

            if (!response.ok) {
                throw new Error("API failed");
            }

            const data = await response.json();

            setQuote(data.quote);

        } catch (error) {
            setError("Could not load quote");
        }

        setLoading(false);
    }


   return (
    <div className="quote-box">

        <button onClick={getQuote}>
            Get Quote
        </button>

        {loading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        {quote && (
            <p>
                💡 {quote}
            </p>
        )}

    </div>
);

}

export default Quote;