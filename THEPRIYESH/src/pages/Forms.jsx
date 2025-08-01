// import React from 'react'

// const Forms = () => {
//   return (
//     <div>
//       <h1>Form....</h1>
//     </div>
//   )
// }

// export default Forms

import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import emailjs from "@emailjs/browser";
import '../cssContainer/form.css'



const Forms = () => {

  const fromsRef = useRef()
useGSAP(() => {
  gsap.from(fromsRef.current, {
    scrollTrigger: {
      trigger:fromsRef.current,
      start: "top 77%", // start animation when h1 enters 80% from top
      toggleActions: "play none none reverse",
     
    },
     x:400,
    opacity: 0,
    duration: 1,
    ease:"power2.out"
  })
});


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    setSubmitted(true);

    const serviceID = "service_upvk3am";
    const templateID = "template_ra4eklc";
    const publicKey = "lRjDI3l-AU3G8opvC";

    const templateParams = {
        name: data.name,
       email: data.email,
      phone: data.phone || "Not Provided",
      message: data.message,
    };

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      alert("Message sent successfully!");
      reset();
    } catch (error) {
      console.error("Email sending error:", error);
      alert("Failed to send message. Please try again.");
    }

    setTimeout(() => {
      setSubmitted(false);
    }, 2000); // prevent rapid resubmissions
  };




  return (
    <form className="contact-form" ref={fromsRef} onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Name</label>
        <input
          {...register("name", { required: "Name is required" })}
          placeholder="Your Name"
        />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          placeholder="example@gmail.com"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
              message: "Invalid email format",
            },
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      <div>
        <label>Phone (Optional)</label>
        <input
          type="tel"
          placeholder="+91 1234567890"
          {...register("phone", {
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit phone number",
            },
          })}
        />
        {errors.phone && <p className="error">{errors.phone.message}</p>}
      </div>

      <div>
        <label>Message</label>
        <textarea
          rows="5"
          placeholder="Your Message..."
          {...register("message", { required: "Message is required" })}
        />
        {errors.message && <p className="error">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting || submitted}>
        {submitted ? "Submitting..." : "Send Message"}
      </button>
    </form>
  );
};

export default Forms;
