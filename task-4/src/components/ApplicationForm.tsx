import { useState } from "react";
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
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if(email.trim() === ""){
    setEmailError("Email daxil edin.");
    return;
  }else{
    setEmailError("");
  }
  if (motivation.trim().length < 100) {
  setMotivationError("Motivasiya məktubu minimum 100 simvol olmalıdır.");
  return;
} else {
  setMotivationError("");
}
if(portfolio.trim() !== "" && !portfolio.startsWith("https://")) {
  setPortfolioError("Portfolio URL düzgün formatda olmalıdır.");
  return;
} else {
  setPortfolioError("");
}
  setLoading(true);
setError("");
setSuccess("");
try {
    await new Promise((resolve)=> setTimeout(resolve,2000));
console.log("Müraciət göndərilirdi!");
setSuccess("Müraciət uğurla göndərildi!");
  console.log(email);
  console.log(motivation);
  console.log(portfolio);
}catch (error) {
    setError("Müraciət göndərilmədi.");
} finally {
    setLoading(false);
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
          <input onChange={(e) => setEmail(e.target.value)} value={email} id="email"  type="text"  placeholder="example@gmail.com"  autoComplete="email"/>
          <p>Əlaqə üçün email ünvanını daxil et.</p>
{emailError && <p className="error-message">{emailError}</p>}
          <label htmlFor="motivation">Motivasiya məktubu</label>
          <textarea  onChange={(e) => setMotivation(e.target.value)} value={motivation} id="motivation"  placeholder="Motivasiya məktubunuzu daxil edin..."     maxLength={1000}/>
          <p>Minimum 100, maksimum 1000 simvol.</p>
{motivationError && <p className="error-message">{motivationError}</p>}
          <label htmlFor="portfolio">Portfolio URL (optional)</label>
          <input  onChange={(e) => setPortfolio(e.target.value)} value={portfolio} id="portfolio" type="text"   placeholder="https://your-portfolio.com" />
          <p>Portfolio linkini əlavə edə bilərsən.</p>
{portfolioError && <p className="error-message">{portfolioError}</p>}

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
