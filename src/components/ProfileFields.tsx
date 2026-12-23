import type React from 'react';
import { Mail, Phone, User } from 'lucide-react';
import type { CustomerProfile, ProfileField } from '../types/widget';

const FIELD_INPUT: Record<
  ProfileField,
  {
    type: string;
    autoComplete: string;
    placeholder: string;
    inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
    icon: typeof Mail;
  }
> = {
  name: { type: 'text', autoComplete: 'name', placeholder: 'Your name', icon: User },
  email: {
    type: 'email',
    autoComplete: 'email',
    placeholder: 'Email address',
    inputMode: 'email',
    icon: Mail,
  },
  phone: {
    type: 'tel',
    autoComplete: 'tel',
    placeholder: 'Phone number',
    inputMode: 'tel',
    icon: Phone,
  },
};

interface ProfileFieldsProps {
  fields: ProfileField[];
  values: CustomerProfile;
  errors: Partial<Record<ProfileField, string | null>>;
  onChange: (field: ProfileField, value: string) => void;
  /** Enter in the last field */
  onSubmit?: () => void;
}

// Contact inputs shown as rows at the top of the reply box (pre-chat form),
// each with an icon, divided by hairlines, errors inline on the right.
export function ProfileFields({
  fields,
  values,
  errors,
  onChange,
  onSubmit,
}: ProfileFieldsProps) {
  return (
    <div className="divide-y divide-gray-100 border-b border-gray-100">
      {fields.map((field, i) => {
        const input = FIELD_INPUT[field] ?? {
          type: 'text',
          autoComplete: 'off',
          placeholder: field,
          icon: User,
        };
        const Icon = input.icon;
        const error = errors[field];
        return (
          <label key={field} className="flex items-center gap-2 px-3.5 py-2">
            <span className="sr-only">{input.placeholder}</span>
            <Icon
              className={`w-4 h-4 flex-shrink-0 ${error ? 'text-red-500' : 'text-gray-400'}`}
            />
            <input
              name={field}
              type={input.type}
              inputMode={input.inputMode}
              autoComplete={input.autoComplete}
              placeholder={input.placeholder}
              value={values[field] ?? ''}
              aria-invalid={!!error}
              onChange={(e) => onChange(field, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  // Next field, or the message after the last one
                  if (i === fields.length - 1) onSubmit?.();
                  else
                    (e.currentTarget.closest('label')?.nextElementSibling
                      ?.querySelector('input') as HTMLInputElement | null)?.focus();
                }
              }}
              className="flex-1 min-w-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            {error && (
              <span className="text-[11px] text-red-600 flex-shrink-0" role="alert">
                {error}
              </span>
            )}
          </label>
        );
      })}
    </div>
  );
}
