interface StatusFilterProps {
  status: string;
  setStatus: (value: string) => void;
}

function StatusFilter({ status, setStatus }: StatusFilterProps) {
  return (
    <select className="status-filter"  value={status} onChange={(e) => setStatus(e.target.value)}>
      <option value="all">All Statuses</option>
      <option value="pending">Pending</option>
      <option value="approved">Approved</option>
      <option value="rejected">Rejected</option>
    </select>
  );
}

export default StatusFilter;