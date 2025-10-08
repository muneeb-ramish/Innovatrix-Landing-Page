
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Here you would typically handle form submission (e.g., API call)
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="isolate bg-brand-dark px-6 py-16 sm:py-24 lg:px-8 animate-fade-in-up">
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Contact Us</h2>
                <p className="mt-2 text-lg leading-8 text-gray-400">
                    Have a project in mind or want to learn more? We'd love to hear from you.
                </p>
            </div>

            <div className="mx-auto mt-16 max-w-xl sm:mt-20">
                {isSubmitted ? (
                    <div className="text-center p-8 bg-brand-gray rounded-lg">
                        <h3 className="text-2xl font-semibold text-white">Thank You!</h3>
                        <p className="mt-4 text-gray-300">Your message has been sent successfully. We will get back to you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold leading-6 text-gray-200">Full name</label>
                            <div className="mt-2.5">
                                <input type="text" name="name" id="name" autoComplete="name" required value={formData.name} onChange={handleChange} className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-blue sm:text-sm sm:leading-6 transition-colors duration-300" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-200">Email</label>
                            <div className="mt-2.5">
                                <input type="email" name="email" id="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-blue sm:text-sm sm:leading-6 transition-colors duration-300" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-gray-200">Message</label>
                            <div className="mt-2.5">
                                <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-brand-blue sm:text-sm sm:leading-6 transition-colors duration-300"></textarea>
                            </div>
                        </div>
                        <div className="mt-10">
                            <button type="submit" className="block w-full rounded-md bg-brand-blue px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-300">Let's talk</button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ContactPage;
