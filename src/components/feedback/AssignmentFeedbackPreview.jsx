
import React from "react";

const AssignmentFeedbackPreview = React.forwardRef(({ formData, feedbackData }, ref) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div ref={ref} style={{ fontFamily: "Arial, sans-serif", fontSize: "11pt" }}>
      {/* Header with Logo */}
      <div style={{ textAlign: "right", marginBottom: "30px" }}>
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f9f5cd7b836462c991aeeb/4ccb2df23_image.png" 
          alt="QUALIFI" 
          style={{ height: "60px" }}
        />
      </div>

      {/* Title */}
      <h2 style={{ 
        fontSize: "16pt", 
        fontWeight: "bold", 
        marginBottom: "20px"
      }}>
        Assignment Feedback Sheet
      </h2>

      {/* Basic Information Table */}
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold", width: "30%" }}>
              Learner Name:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.learner_name}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold", width: "30%" }}>
              Learner Registration ID:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.learner_registration_id}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }} colSpan="4">
              Qualification: {formData.qualification}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }} colSpan="4">
              Unit Title: {formData.unit_title}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }} colSpan="4">
              Assignment Title: {formData.assignment_title}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Assignment issued:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formatDate(formData.assignment_issued)}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Assignment submitted:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formatDate(formData.assignment_submitted)}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Learning Outcomes Table */}
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #000", padding: "8px", backgroundColor: "#f0f0f0", width: "25%" }}>
              Learning Outcomes
            </th>
            <th style={{ border: "1px solid #000", padding: "8px", backgroundColor: "#f0f0f0", width: "35%" }}>
              Assessment Criteria
            </th>
            <th style={{ border: "1px solid #000", padding: "8px", backgroundColor: "#f0f0f0", width: "10%", textAlign: "center" }}>
              A / NYA
            </th>
            <th style={{ border: "1px solid #000", padding: "8px", backgroundColor: "#f0f0f0", width: "30%" }}>
              Evidence to show achievement of the LO
            </th>
          </tr>
        </thead>
        <tbody>
          {feedbackData.learning_outcomes.map((lo, index) => (
            <tr key={index}>
              <td style={{ border: "1px solid #000", padding: "8px" }}>
                {lo.title}
              </td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>
                {lo.criteria}
              </td>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center", fontWeight: "bold" }}>
                {lo.status}
              </td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>
                {lo.evidence}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Overall Feedback */}
      <div style={{ 
        border: "1px solid #000", 
        padding: "15px", 
        marginBottom: "20px"
      }}>
        <p style={{ margin: "0 0 10px 0" }}>
          <strong>Overall Feedback:</strong> {feedbackData.overall_feedback}
        </p>
        <p style={{ margin: "10px 0 0 0" }}>
          <strong>Plagiarism Score:</strong> {feedbackData.plagiarism_score}%
        </p>
      </div>

      {/* Assessor Information */}
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold", width: "25%" }}>
              Assessor:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {feedbackData.assessor}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Signature:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {feedbackData.signature}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Date:
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {feedbackData.date}
            </td>
          </tr>
        </tbody>
      </table>

      <p style={{ 
        fontSize: "9pt", 
        fontStyle: "italic", 
        marginBottom: "20px" 
      }}>
        Please note that all feedback is provisional until verified by the accrediting body for your course.
      </p>

      <p style={{ marginBottom: "20px" }}>
        <strong>A</strong> = Achieved &nbsp;&nbsp;&nbsp; <strong>NYA</strong> = Not Yet Achieved
      </p>

      {/* Final Mark Calculation */}
      <div style={{ 
        border: "2px solid #000", 
        padding: "15px",
        marginBottom: "20px"
      }}>
        <h3 style={{ 
          fontSize: "14pt", 
          fontWeight: "bold", 
          marginTop: "0",
          marginBottom: "15px"
        }}>
          FINAL MARK CALCULATION
        </h3>

        <h4 style={{ 
          fontSize: "12pt", 
          fontWeight: "bold",
          marginBottom: "10px"
        }}>
          CRITERIA SCORE
        </h4>

        <table style={{ 
          width: "100%", 
          borderCollapse: "collapse", 
          border: "1px solid #000"
        }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #000", padding: "8px", width: "15%", textAlign: "center" }}></th>
              <th style={{ border: "1px solid #000", padding: "8px" }}>Criteria</th>
              <th style={{ border: "1px solid #000", padding: "8px", width: "15%", textAlign: "center" }}>% Score</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>1</td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>1. Content</td>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>{feedbackData.scores.content}</td>
            </tr>
            <tr>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>2</td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>2. Application of Theory and Literature</td>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>{feedbackData.scores.theory_application}</td>
            </tr>
            <tr>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>3</td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>3. Knowledge and Understanding</td>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>{feedbackData.scores.knowledge}</td>
            </tr>
            <tr>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>4</td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>4. Presentation / Writing Skills</td>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>{feedbackData.scores.presentation}</td>
            </tr>
            <tr>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>5</td>
              <td style={{ border: "1px solid #000", padding: "8px" }}>5. Referencing</td>
              <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>{feedbackData.scores.referencing}</td>
            </tr>
          </tbody>
        </table>

        <h3 style={{ 
          fontSize: "14pt", 
          fontWeight: "bold",
          marginTop: "20px"
        }}>
          TOTAL SCORE &nbsp;&nbsp;&nbsp; {feedbackData.total_score}/100 = {feedbackData.total_score}
        </h3>
      </div>

      <p style={{ 
        fontSize: "9pt", 
        fontStyle: "italic" 
      }}>
        Please note that all feedback is provisional until verified by the accrediting body for your course.
      </p>
    </div>
  );
});

AssignmentFeedbackPreview.displayName = "AssignmentFeedbackPreview";

export default AssignmentFeedbackPreview;
