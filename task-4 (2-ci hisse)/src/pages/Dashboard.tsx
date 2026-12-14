import { applications } from "../data/applications";
import SearchBar from "../components/SearchBar";
import { useState } from "react";
import StatusFilter from "../components/StatusFilter";
import Pagination from "../components/Pagination";
function Dashboard() {
const[search,setSearch]=useState("");
const [status, setStatus] = useState("all");
const[currentPage,setCurrentPage]=useState(1);
const itemsPerPage = 2;

const filteredApplications=applications.filter((application)=>{
    const matchesSearch= application.name.toLowerCase().includes(search.toLowerCase())
const matchesStatus =status === "all" || application.status === status;
  return matchesSearch && matchesStatus;
});
const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
const indexOfLastItem = currentPage * itemsPerPage;
const indexOfFirstItem = indexOfLastItem - itemsPerPage;
const currentItems = filteredApplications.slice(indexOfFirstItem,indexOfLastItem);
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Applications</h1>
          <p>Manage and track all applications.</p>
        </div>
        <span className="admin-label">Admin Panel</span>
      </header>

      <div className="dashboard_search">
        <SearchBar search={search} setSearch={setSearch}/>
        <StatusFilter status={status} setStatus={setStatus} />
      </div>

      <section className="dashboard-content">
        <div className="table-header">
          <h2>All Applications</h2>
          <span>{applications.length} Applications</span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
 {currentItems.map((application) => (
                <tr key={application.id}>
                  <td>{application.name}</td>
                  <td>{application.email}</td>
                  <td>{application.position}</td>
                  <td>
                    <span className={`status ${application.status}`}>
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Pagination currentPage={currentPage}  totalPages={totalPages} setCurrentPage={setCurrentPage}/>
    </div>
  );
}
export default Dashboard;
