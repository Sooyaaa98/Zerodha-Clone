import React from "react";

function SupportPage() {
    return (
        <main className="support-page">
            <section className="support-page__hero">
                <h1>Support</h1>
                <p>Find answers, contact support, and get help with your account.</p>
            </section>

            <section className="support-page__content">
                <div className="support-card">
                    <h2>Help Center</h2>
                    <p>Search articles and FAQs for fast solutions.</p>
                </div>

                <div className="support-card">
                    <h2>Contact Us</h2>
                    <p>Reach out to support for personalized assistance.</p>
                </div>

                <div className="support-card">
                    <h2>Account Issues</h2>
                    <p>Troubleshoot login, verification, and trading problems.</p>
                </div>
            </section>
        </main>
    );
}

export default SupportPage;