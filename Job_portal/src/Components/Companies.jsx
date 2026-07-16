import "./Companies.css";

function Companies() {
  const companies = [
    "Google",
    "Microsoft",
    "Infosys",
    "TCS",
    "Wipro",
    "Accenture",
    "Capgemini",
    "IBM",
    "Deloitte",
    "Cognizant",
    "HCL",
    "Tech Mahindra",
  ];

  return (
    <section className="companies">
      <h1>Top Companies</h1>

      <div className="company-container">
        {companies.map((company, index) => (
          <div className="company-card" key={index}>
            <h3>{company}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Companies;