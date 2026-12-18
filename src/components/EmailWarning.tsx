import { useState } from 'react';
import { Mail } from 'lucide-react';
import { DynamicForm } from './DynamicForm';
import type { ChatBotConfig, CustomerProfile } from '../types/widget';

interface EmailWarningProps {
  onFormSubmit: (data: CustomerProfile) => void;
  config: ChatBotConfig;
}

export function EmailWarning({ onFormSubmit, config }: EmailWarningProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="px-6 py-3 bg-yellow-50 border-t border-yellow-200">
      {!showForm ? (
        <button
          type="button"
          className="w-full flex items-center gap-2 text-left text-yellow-800 hover:text-yellow-900 transition-colors"
          onClick={() => setShowForm(true)}
        >
          <Mail className="h-4 w-4 text-yellow-600" />
          <span className="text-sm flex-1">
            <span className="text-blue-600">Add your email</span> to get
            notified when we reply
          </span>
        </button>
      ) : (
        <DynamicForm
          config={config}
          fields={['email']}
          onSubmit={(value) => {
            onFormSubmit(value);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}
