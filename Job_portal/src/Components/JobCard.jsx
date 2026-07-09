import "./JobCard.css";

function JobCard({ title, company, location, salary }) {
    return (
        <div className="job-card">

            <h2>{title}</h2>

            <p><b>Company:</b> {company}</p>

            <p><b>Location:</b> {location}</p>

            <p><b>Salary:</b> {salary}</p>

            <button className="apply-btn">
                Apply Now
            </button>

        </div>
    );
}

export default JobCard;