import { useState,type FormEvent } from "react";

function ApplicationForm() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[position,setPosition]=useState("");
    const [isDirty, setIsDirty] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);
  await new Promise(resolve => setTimeout(resolve, 2000));
  setIsSubmitting(false);
  setIsSuccess(true);
  setName("");
  setEmail("");
  setPosition("");
  setIsDirty(false);
};
  return (
    <form className="application-form" onSubmit={handleSubmit}>
      <input className="form-input" value={name} onChange={(e) => {setName(e.target.value);setIsDirty(true);setIsSuccess(false);}}  type="text"  placeholder="Full Name..."/>

      <input className="form-input"  value={email} onChange={(e) =>{ setEmail(e.target.value);setIsDirty(true);setIsSuccess(false);}}  type="email"  placeholder="Email..."/>

      <select className="form-select" value={position} onChange={(e)=>{setPosition(e.target.value);setIsDirty(true);setIsSuccess(false);}} name="position" defaultValue="">
        <option value="" disabled>Select Position</option>
        <option value="frontend">Frontend Developer</option>
        <option value="backend">Backend Developer</option>
        <option value="fullstack">Full Stack Developer</option>
        <option value="uiux">UI/UX Designer</option>
      </select>

      <button className="form-button" type="submit" disabled={isSubmitting}>
       {isSubmitting ? "Submitting..." : "Submit Application"}
      </button>
 {isSuccess && (
  <p className="success-message">
    Application submitted successfully!
  </p>
)}     
{isDirty && <p>Unsaved changes</p>}
    </form>
  );
}

export default ApplicationForm;