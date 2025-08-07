import React from "react";
import { useForm, ValidationError } from "@formspree/react";

import "./ui/form.css";

const Form = () => {
  const [state, handleSubmit] = useForm("xblkpdrb");
  if (state.succeeded) {
    return alert("Message sent successfully");
  }
  return (
    <div className="form">
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label htmlFor="">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email address"
            required
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
        </div>
        <div className="form-control">
          <label htmlFor="">Subject:</label>
          <input
            type="text"
            name="subject"
            id="subject"
            placeholder="Enter your email address"
            required
          />
          <ValidationError
            prefix="Subject"
            field="subject"
            errors={state.errors}
          />
        </div>
        <div className="form-control">
          <label htmlFor="">Message:</label>
          <textarea name="message" id="message" required />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />
        </div>
        <button type="submit" disabled={state.submitting}>
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Form;
