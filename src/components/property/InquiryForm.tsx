'use client';

import { useState } from 'react';
import { Button, Input, Textarea } from '@/components/ui';
import type { Property } from '@/types';

interface InquiryFormProps {
    property?: Property;
}

export function InquiryForm({ property }: InquiryFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setIsSubmitting(false);
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="text-center py-4">
                <div className="w-12 h-12 bg-[#005fa3] flex items-center justify-center mx-auto mb-3">
                    <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                    Thank You
                </h3>
                <p className="text-xs text-gray-600">
                    We will contact you within 24 hours.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div>
                <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
                    Full Name
                </label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3]"
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
                    Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3]"
                />
            </div>

            <div>
                <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
                    Phone (Optional)
                </label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+34 XXX XXX XXX"
                    className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3]"
                />
            </div>

            <div>
                <label htmlFor="message" className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    placeholder={
                        property
                            ? `I am interested in ${property.title}. Please contact me with more details.`
                            : 'How can we help you?'
                    }
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3] resize-none"
                />
            </div>

            <div className="flex items-start gap-2">
                <input
                    id="gdpr"
                    name="gdpr"
                    type="checkbox"
                    required
                    className="mt-0.5 w-3.5 h-3.5 border-gray-300"
                />
                <label htmlFor="gdpr" className="text-xs text-gray-600">
                    I agree to the{' '}
                    <a href="/privacy" className="text-[#005fa3] underline">
                        privacy policy
                    </a>{' '}
                    and consent to being contacted regarding my inquiry.
                </label>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Inquiry'}
            </Button>
        </form>
    );
}
