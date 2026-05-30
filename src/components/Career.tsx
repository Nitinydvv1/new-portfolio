import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. — Computer Science & Engineering</h4>
                <h5>Chandigarh University</h5>
              </div>
              <h3>2022 - 2026</h3>
            </div>
            <p>
              Currently pursuing my B.E. with a CGPA of 7.1/10. Completed CBSE Intermediate (Class XII) with 82% and Matriculation (Class X) with 84% from Rishi Public School, Rewari, Haryana.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Professional Certifications</h4>
                <h5>NPTEL, IIT & Metacrafters</h5>
              </div>
              <h3>CREDENTIALS</h3>
            </div>
            <p>
              • Blockchain & Web3 — Metacrafters<br />
              • Cloud Computing — NPTEL, IIT<br />
              • Cloud, IoT, Edge & ML — NPTEL, IIT<br />
              • Computer Organization & Architecture — NPTEL, IIT
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Achievements & Leadership</h4>
                <h5>Competitions & Extracurriculars</h5>
              </div>
              <h3>AWARDS</h3>
            </div>
            <p>
              • 6x District Chess Gold Medalist — strategic thinking, discipline, and consistent high performance in competitive environments.<br />
              • 2nd Place — Group Discussion Competition — strong communication, analytical reasoning, and leadership under pressure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
