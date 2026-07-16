import { useState } from "react";
import Login from "./components/Login/Login";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import JobCard from "./components/JobCard";
import ApplyForm from "./Components/ApplyForm/ApplyForm";
import Companies from "./components/Companies";
import Footer from "./components/Footer";

import { jobs } from "./data/jobs";

import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [search, setSearch] = useState("");

  // Apply Form State
  const [selectedJob, setSelectedJob] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <>
      <Navbar />

      <Hero />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="job-list">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
            onApply={setSelectedJob}
          />
        ))}
      </div>

      {selectedJob && (
        <ApplyForm
          jobTitle={selectedJob}
          onClose={() => setSelectedJob("")}
        />
      )}

      <Companies />

      <Footer />
    </>
  );
}

export default App;