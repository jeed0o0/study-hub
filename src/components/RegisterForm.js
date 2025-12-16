import emailjs from "@emailjs/browser";
import { useState } from "react";
import { Card } from "react-bootstrap";
import { register } from "../redux TK/slices/register-course";
import { useDispatch } from "react-redux";

function RegisterForm(props) {
  const dispatch = useDispatch();

  const course = props.course;
  const onCancle = props.onCancle;
  const onRegister = props.register;

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmedEmail, setConfirmedEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!userName || !email) {
      alert("Please enter your name and email");
      return;
    }

    setLoading(true);

    const templateParams = {
      to_name: userName,
      to_email: email,
      course_name: course?.name || "",
    };

    console.log("templateParams:", templateParams);

    try {
      await emailjs.send("service_bddt5ow", "template_qvs58ly", templateParams);

      setConfirmedEmail("Confirmation email sent successfully ✅");
      dispatch(register(course));
      if (typeof onRegister === "function") onRegister();

      setUserName("");
      setEmail("");
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="register-form">
      <h2 className="head-register-form">{course.name}</h2>

      <form onSubmit={sendEmail}>
        <div className="inputs">
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Your Name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="buttons">
          <button
            type="submit"
            className="btn btn-primary m-2"
            disabled={loading}
          >
            {loading ? "Sending..." : "Submit"}
          </button>

          <button type="button" className="btn btn-danger" onClick={onCancle}>
            Cancel
          </button>
        </div>

        {confirmedEmail && <p className="confirmed-email">{confirmedEmail}</p>}
      </form>
    </Card>
  );
}

export default RegisterForm;
