"use client"

import React, { useEffect, useState } from "react";

const API_URL = "https://api.hyperscales.in";
import "./Client.css"
export const Client = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchClients = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `${API_URL}/api/clients/active`
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to load clients"
                    );
                }

                const sortedClients = [...(result.data || [])].sort(
                    (a, b) =>
                        (a.display_order || 0) -
                        (b.display_order || 0)
                );

                setClients(sortedClients);
            } catch (err) {
                console.error("Client API error:", err);
                setError("Unable to load clients.");
            } finally {
                setLoading(false);
            }
        };

        fetchClients();
    }, []);

    if (loading) {
        return (
            <section className="clients-section">
                <div className="clients-container">
                    <p className="clients-loading">
                        Loading clients...
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="clients-section">
                <div className="clients-container">
                    <p className="clients-error">{error}</p>
                </div>
            </section>
        );
    }

    if (!clients.length) {
        return null;
    }

    // Duplicate logos for seamless infinite slider
    const sliderClients = [...clients, ...clients];

    return (
        <section className="clients-section">
            <div className="clients-container">

                {/* HEADING */}
                <div className="clients-heading">
                    <span className="clients-line"></span>

                    <h2>Our Clients</h2>

                    <span className="clients-line"></span>
                </div>

                {/* SLIDER */}
                <div className="clients-slider-wrapper">
                    <div className="clients-slider">
                        {sliderClients.map((client, index) => (
                            <div
                                className="client-slide"
                                key={`${client.id}-${index}`}
                            >
                                <div className="client-logo-box">
                                    <img
                                        src={client.image}
                                        alt={
                                            client.alt ||
                                            client.name ||
                                            "Client"
                                        }
                                        className="client-logo"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Client;
