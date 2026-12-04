import { useState,useRef } from "react";
import { submitApplication } from "../services/applicationApi";
function ApplicationForm() {
const[email,setEmail]=useState("");
const[motivation,setMotivation]=useState("");
const[portfolio,setPortfolio]=useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const [emailError, setEmailError] = useState("");
const [motivationError, setMotivationError] = useState("");
const [portfolioError, setPortfolioError] = useState("");
const isRequesting = useRef(false);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
 if (isRequesting.current) {
  return;
} 
  if(email.trim() === ""){
    setEmailError("Email daxil edin.");
    return;
  }if(!emailPattern.test(email)){
    setEmailError("Düzgün email ünvanı daxil edin.");
  return;
}
  else{
    setEmailError("");
  }
  if (motivation.trim().length < 100) {
  setMotivationError("Motivasiya məktubu minimum 100 simvol olmalıdır.");
  return;
} else {
  setMotivationError("");
}
let isValidUrl=true;
if(portfolio.trim() !== "") {
    if (!portfolio.startsWith("https://")) {
       try{
        const url = new URL(portfolio);
    isValidUrl = url.protocol === "https:" || url.protocol === "http:";
       } catch{
isValidUrl=false;
       }
    }
    if (!isValidUrl) {
  setPortfolioError("Düzgün portfolio URL daxil edin.");
  return;
} else {
  setPortfolioError("");
}
}

setLoading(true);
isRequesting.current = true;
setError("");
setSuccess("");
try {
  const result = await submitApplication("success");
  setSuccess(result.message);
} catch (error) {
  setError("Müraciət göndərilmədi.");
} finally {
  setLoading(false);
  isRequesting.current = false;
}
};

  return (
    <div className="application-container">
      <div className="application-card">
        <h1>Talora — Müraciət formu</h1>
        <h2>Bizə qoşul!</h2>
        <p>
          Təcrübə proqramına müraciət etmək üçün məlumatlarını daxil et.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input onChange={(e) => setEmail(e.target.value)} value={email} id="email"  type="text"  placeholder="example@gmail.com"  autoComplete="email" aria-invalid={!!emailError} aria-describedby="email-help email-error" />
          <p id="email-help">Əlaqə üçün email ünvanını daxil et.</p>
{emailError && <p id="email-error" className="error-message">{emailError}</p>}
          <label htmlFor="motivation">Motivasiya məktubu</label>
          <textarea  onChange={(e) => setMotivation(e.target.value)} value={motivation} id="motivation"  placeholder="Motivasiya məktubunuzu daxil edin..."   maxLength={1000} aria-invalid={!!motivationError} aria-describedby="motivation-help motivation-error"/>
          <p id="motivation-help">Minimum 100, maksimum 1000 simvol.</p>
{motivationError && <p id="motivation-error" className="error-message">{motivationError}</p>}
          <label htmlFor="portfolio">Portfolio URL (optional)</label>
          <input  onChange={(e) => setPortfolio(e.target.value)} value={portfolio} id="portfolio" type="text"   placeholder="https://your-portfolio.com" aria-invalid={!!portfolioError} aria-describedby="portfolio-help portfolio-error"/>
          <p id="portfolio-help">Portfolio linkini əlavə edə bilərsən.</p>
{portfolioError && <p id="portfolio-error" className="error-message">{portfolioError}</p>}

          <button type="submit"  disabled={loading}>
    {loading ? "Göndərilir..." : "Müraciət et"}        
          </button>
{loading && <p>Müraciət göndərilir...</p>}
{error && <p className="error-message">{error}</p>}
{success && <p className="success-message">{success}</p>}

        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;
