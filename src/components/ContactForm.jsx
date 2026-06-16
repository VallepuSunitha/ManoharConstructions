import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    from_name: '',
    phone: '',
    email: '',
    location: '',
    construction_type: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const constructionTypes = [
    'Independent House',
    'G+1 Building',
    'G+2 Building',
    'G+3 Building',
    'Cellar House',
    'Duplex House',
    'Villa',
    'Apartment',
    'Commercial Building',
  ];

  const budgetRanges = [
    '35 - 50 Lakhs',
    '50 - 65 Lakhs',
    '65 - 80 Lakhs',
    '80 Lakhs - 1 Crore',
    'Above 1 Crore'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.from_name.trim()) {
      newErrors.from_name = 'Full name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (
  formData.email.trim() &&
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
) {
  newErrors.email = 'Please enter a valid email address';
}

    if (!formData.location.trim()) {
      newErrors.location = 'Project location is required';
    }

    if (!formData.construction_type) {
      newErrors.construction_type = 'Please select construction type';
    }

    if (!formData.budget) {
      newErrors.budget = 'Please select your budget range';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

  
  try {
  await emailjs.send(
    "service_i1hz0b9",
    "template_dpd2n8h",
    {
      from_name: formData.from_name,
      phone: formData.phone,
      email: formData.email,
      location: formData.location,
      construction_type: formData.construction_type,
      budget: formData.budget,
      message: formData.message,
    },
    "CR0Duy4yEYF8uMMTa"
  );

  setIsSuccess(true);

  setFormData({
    from_name: "",
    phone: "",
    email: "",
    location: "",
    construction_type: "",
    budget: "",
    message: "",
  });

  setTimeout(() => {
    setIsSuccess(false);
  }, 5000);

} catch (error) {
  console.error("EmailJS Error:", error);
  setErrors({
    submit: "Failed to send message. Please try again.",
  });
}
finally {
  setIsSubmitting(false);
}
};
  if (isSuccess) {
    return (
      <div className="success-message">
        <div className="success-message-icon">
          <CheckCircle size={24} />
        </div>
        <p className="success-message-text">
          Thank you for contacting us. We will reach out shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="contact-form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="from_name">Full Name *</label>
          <input
            type="text"
            id="from_name"
            name="from_name"
            className="form-input"
            placeholder="Enter your full name"
            value={formData.from_name}
            onChange={handleChange}
          />
          {errors.from_name && <p className="form-error">{errors.from_name}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="form-input"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="form-error">{errors.phone}</p>}
        </div>
      </div>
      <div className="contact-form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="location">Project Location *</label>
          <input
            type="text"
            id="location"
            name="location"
            className="form-input"
            placeholder="Enter project location"
            value={formData.location}
            onChange={handleChange}
          />
          {errors.location && <p className="form-error">{errors.location}</p>}
        </div>
      </div>
       
      <div className="contact-form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="construction_type">Construction Type *</label>
          <select
            id="construction_type"
            name="construction_type"
            className="form-select"
            value={formData.construction_type}
            onChange={handleChange}
          >
            <option value="">Select construction type</option>
            {constructionTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.construction_type && <p className="form-error">{errors.construction_type}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="budget">Budget Range *</label>
          <select
            id="budget"
            name="budget"
            className="form-select"
            value={formData.budget}
            onChange={handleChange}
          >
            <option value="">Select your budget</option>
            {budgetRanges.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
          {errors.budget && <p className="form-error">{errors.budget}</p>}
        </div>
      </div>


      <div className="form-group">
        <label className="form-label" htmlFor="message">Message *</label>
        <textarea
          id="message"
          name="message"
          className="form-textarea"
          placeholder="Tell us about your project requirements..."
          value={formData.message}
          onChange={handleChange}
          rows={5}
        ></textarea>
        {errors.message && <p className="form-error">{errors.message}</p>}
      </div>

      {errors.submit && <p className="form-error">{errors.submit}</p>}

      <button
        type="submit"
        className="btn btn-primary btn-lg"
        disabled={isSubmitting}
        style={{ width: '100%' }}
      >
        {isSubmitting ? (
          'Sending...'
        ) : (
          <>
            Send Message
            <Send size={20} />
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
