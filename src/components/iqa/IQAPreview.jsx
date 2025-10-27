
import React from "react";

const IQAPreview = React.forwardRef(({ formData }, ref) => {
  return (
    <div ref={ref} style={{ fontFamily: "Arial, sans-serif", fontSize: "11pt" }}>
      {/* Header with Logo */}
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f9f5cd7b836462c991aeeb/4ccb2df23_image.png" 
          alt="QUALIFI" 
          style={{ height: "60px" }}
        />
      </div>

      {/* Title */}
      <h2 style={{ 
        textAlign: "center", 
        fontSize: "14pt", 
        fontWeight: "bold", 
        margin: "20px 0",
        color: "#000"
      }}>
        Internal Quality Assurance Checklist – Assessment Decisions
      </h2>

      {/* Main Table */}
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold",
              width: "40%"
            }}>
              Qualification Title and QAN
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              {formData.qualification_title_qan || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Unit Number and Title
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              {formData.unit_number_title || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Assignment Title
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              {formData.assignment_title || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Exam (if applicable)
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              <strong>Number of questions</strong><br />
              {formData.exam_questions || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              <strong>Time duration</strong><br />
              {formData.exam_duration || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              <strong>Mark</strong><br />
              {formData.exam_mark || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Name of Learner/s
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              {formData.learner_names || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Assessor/Marker
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.assessor_marker || " "}
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Internal Quality Assurer
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.internal_quality_assurer || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Assessment mark awarded by the Assessor where unit is graded<br />
              <em style={{ fontWeight: "normal", fontSize: "9pt" }}>
                (state % for the grade achieved)
              </em>
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center"
            }}>
              <strong>Pass (40-59%)</strong><br />
              {formData.pass_percentage || " "}
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center"
            }}>
              <strong>Merit (60-69%)</strong><br />
              {formData.merit_percentage || " "}
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center"
            }}>
              <strong>Distinction (70%+)</strong><br />
              {formData.distinction_percentage || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              If unit is pass/fail only a pass will be awarded<br />
              <em style={{ fontWeight: "normal", fontSize: "9pt" }}>
                (state Pass % achieved relevant to the assessment/qualification)
              </em>
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center"
            }} colSpan="3">
              <strong>Pass (%)</strong><br />
              {formData.pass_fail_percentage || " "}
            </td>
          </tr>

          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }} colSpan="3">
              Internal Quality Assurer Checklist
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              backgroundColor: "#f0f0f0",
              fontWeight: "bold"
            }}>
              Comments
            </td>
          </tr>

          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              Do the assessment criteria awarded match those identified by the assignment specification brief?
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              {formData.criteria_match}
            </td>
          </tr>

          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              If applicable, has the award of a merit/distinction grade been justified by the assessor?
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              {formData.grade_justified}
            </td>
          </tr>

          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              Has the work been assessed accurately?
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              {formData.assessed_accurately}
            </td>
          </tr>

          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              Were assessments checked to ensure that all learner's work submitted was their own?
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              {formData.work_own}
            </td>
          </tr>

          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              Did the Learner sign the 'Declaration of Authenticity' form stating the work was their own?
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              {formData.declaration_signed}
            </td>
          </tr>

          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              Is the feedback to the learner <em>(comment on each point as appropriate)</em>:
              <ul style={{ margin: "5px 0", paddingLeft: "20px" }}>
                <li>Constructive?</li>
                <li>Linked to relevant assessment criteria?</li>
                <li>Identifying opportunities for improved performance?</li>
                <li>Agreeing actions?</li>
              </ul>
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", textAlign: "center" }}>
              {formData.feedback_quality}
            </td>
          </tr>

          {formData.comments && (
            <tr>
              <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="4">
                {formData.comments}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Amendment Table */}
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="2" rowSpan="2">
              <strong>Does the assessment decision need to be amended?</strong>
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center",
              fontWeight: "bold"
            }}>
              YES
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center",
              fontWeight: "bold"
            }}>
              NO
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} rowSpan="2">
              {formData.amendment_needed === "NO" 
                ? "The assessment decision does not need amending"
                : " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center"
            }}>
              {formData.amendment_needed === "YES" ? "✓" : " "}
            </td>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              textAlign: "center"
            }}>
              {formData.amendment_needed === "NO" ? "✓" : " "}
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="5">
              <em>#If 'YES' is recorded and the IQA recommends remedial action before the decision is issued, the Assessor and the IQA should confirm that remedial action has been undertaken below.</em>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Signature Tables */}
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              width: "40%",
              fontWeight: "bold"
            }}>
              Assessor Signature
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", width: "40%" }}>
              {formData.assessor_signature || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", width: "10%", fontWeight: "bold" }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.assessor_date || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              Internal Verifier Signature
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.iqa_signature || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.iqa_date || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              Lead Internal Verifier Signature<br />
              <span style={{ fontWeight: "normal", fontSize: "9pt" }}>(if required)</span>
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.lead_iqa_signature || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.lead_iqa_date || " "}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Remedial Action */}
      <h3 style={{ fontWeight: "bold", marginTop: "30px", marginBottom: "10px" }}>
        Confirm Remedial Action Completed
      </h3>
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              Remedial action taken
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="3">
              {formData.remedial_action || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              width: "40%",
              fontWeight: "bold"
            }}>
              Assessor Signature
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", width: "40%" }}>
              {formData.remedial_assessor_signature || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", width: "10%", fontWeight: "bold" }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.remedial_assessor_date || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              Internal Verifier Signature
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.remedial_iqa_signature || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.remedial_iqa_date || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              Lead Internal Verifier Signature<br />
              <span style={{ fontWeight: "normal", fontSize: "9pt" }}>(if required)</span>
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.remedial_lead_iqa_signature || " "}
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.remedial_lead_iqa_date || " "}
            </td>
          </tr>
        </tbody>
      </table>

      {/* External Quality Assurance */}
      <h3 style={{ fontWeight: "bold", marginTop: "30px", marginBottom: "10px" }}>
        External Quality Assurance
      </h3>
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        border: "1px solid #000",
        marginBottom: "20px"
      }}>
        <tbody>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold",
              verticalAlign: "top"
            }} rowSpan="3">
              EQA comments
            </td>
            <td style={{ border: "1px solid #000", padding: "8px", height: "100px" }} colSpan="2">
              {formData.eqa_comments || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              width: "30%",
              fontWeight: "bold"
            }}>
              EQA Name
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.eqa_name || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              Date
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }}>
              {formData.eqa_date || " "}
            </td>
          </tr>
          <tr>
            <td style={{ 
              border: "1px solid #000", 
              padding: "8px",
              fontWeight: "bold"
            }}>
              EQA Signature
            </td>
            <td style={{ border: "1px solid #000", padding: "8px" }} colSpan="2">
              {formData.eqa_signature || " "}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Footer */}
      <div style={{ 
        fontSize: "9pt", 
        color: "#666",
        textAlign: "center",
        marginTop: "30px",
        paddingTop: "10px",
        borderTop: "1px solid #ccc"
      }}>
        IQA TEMPLATE JANUARY 2024
      </div>
    </div>
  );
});

IQAPreview.displayName = "IQAPreview";

export default IQAPreview;
