"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { submitContactForm } from "../actions";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("message", formData.message);

      const response = await submitContactForm(data);

      if (response.success) {
        toast.success(response.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="contact-form-card">
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="contact-field">
          <Input
            id="name"
            name="name"
            placeholder=" "
            value={formData.name}
            onChange={handleChange}
            required
            minLength={2}
            disabled={pending}
            autoComplete="name"
          />
          <label htmlFor="name">Your name</label>
        </div>
        <div className="contact-field">
          <Input
            id="email"
            name="email"
            type="email"
            placeholder=" "
            value={formData.email}
            onChange={handleChange}
            required
            disabled={pending}
            autoComplete="email"
          />
          <label htmlFor="email">Your email</label>
        </div>
        <div className="contact-field">
          <Textarea
            id="message"
            name="message"
            placeholder=" "
            value={formData.message}
            onChange={handleChange}
            required
            disabled={pending}
            rows={5}
            minLength={10}
          />
          <label htmlFor="message">Your message</label>
        </div>
        <Button type="submit" className="portfolio-button portfolio-button-primary" disabled={pending}>
          {pending ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
