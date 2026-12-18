import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type {
  ChatBotConfig,
  CustomerProfile,
  ProfileField,
} from '../types/widget';

interface DynamicFormProps {
  onSubmit: (data: CustomerProfile) => void;
  config: ChatBotConfig;
  // Defaults to every field the chatbot collects.
  fields?: ProfileField[];
}

const FIELD_INPUT: Record<
  ProfileField,
  { type: string; autoComplete: string; label: string }
> = {
  name: { type: 'text', autoComplete: 'name', label: 'Your name' },
  email: { type: 'email', autoComplete: 'email', label: 'Your email' },
  phone: { type: 'tel', autoComplete: 'tel', label: 'Your phone' },
};

export function DynamicForm({ onSubmit, config, fields }: DynamicFormProps) {
  const formFields = fields?.length ? fields : config.fields || [];
  const [formData, setFormData] = useState<CustomerProfile>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: CustomerProfile = {};
    for (const field of formFields) {
      const value = formData[field]?.trim();
      if (value) data[field] = value;
    }
    onSubmit(data);
  };

  return (
    <div className="py-2">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
        {formFields.map((field) => {
          const input = FIELD_INPUT[field] ?? {
            type: 'text',
            autoComplete: 'off',
            label: `Your ${field}`,
          };
          return (
            <input
              key={field}
              name={field}
              type={input.type}
              autoComplete={input.autoComplete}
              aria-label={input.label}
              placeholder={input.label}
              value={formData[field] ?? ''}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, [field]: e.target.value }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-opacity-50"
              style={{ '--tw-ring-color': config.color } as React.CSSProperties}
              required
            />
          );
        })}

        <button
          type="submit"
          className="self-start px-3 py-2 text-sm bg-white text-black rounded-lg border border-gray-300 hover:opacity-90 transition-opacity flex items-center justify-center"
        >
          Submit <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
