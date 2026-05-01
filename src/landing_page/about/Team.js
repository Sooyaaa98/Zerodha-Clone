import React from "react";

const teamMembers = [
    {
        name: "Aarav Sharma",
        role: "Product Lead",
        bio: "Designing seamless trading experiences for every investor.",
    },
    {
        name: "Nisha Patel",
        role: "Frontend Engineer",
        bio: "Building responsive interfaces with performance and polish.",
    },
    {
        name: "Rohan Mehta",
        role: "Backend Engineer",
        bio: "Keeping data flow fast, reliable, and secure.",
    },
    {
        name: "Priya Kapoor",
        role: "Growth Strategist",
        bio: "Driving adoption through user-first marketing and analytics.",
    },
];

function Team() {
    return (
        <section className="team-section">
            <div className="team-header">
                <p className="team-subtitle">Our Team</p>
                <h2 className="team-title">Meet the people behind the product</h2>
                <p className="team-description">
                    A small, dedicated team working together to build a modern trading platform
                    that feels fast, clean, and intuitive.
                </p>
            </div>

            <div className="team-grid">
                {teamMembers.map((member) => (
                    <article className="team-card" key={member.name}>
                        <div className="team-avatar">{member.name.charAt(0)}</div>
                        <div className="team-info">
                            <h3 className="team-name">{member.name}</h3>
                            <p className="team-role">{member.role}</p>
                            <p className="team-bio">{member.bio}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Team;