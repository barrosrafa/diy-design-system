import React, { useState } from 'react';
import { cn } from '../../lib/utils';

export interface MentionUser {
  id: string;
  name: string;
}

export interface DiyMentionsInputProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  users: MentionUser[];
  onChange?: (val: string) => void;
}

export const DiyMentionsInput = React.forwardRef<HTMLTextAreaElement, DiyMentionsInputProps>(
  ({ className, users, value, onChange, ...props }, ref) => {
    const [text, setText] = useState((value as string) || '');
    const [mentionSearch, setMentionSearch] = useState<string | null>(null);
    const [mentionIndex, setMentionIndex] = useState(-1);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const val = e.target.value;
      setText(val);
      onChange?.(val);

      const cursorPosition = e.target.selectionStart;
      const textBeforeCursor = val.slice(0, cursorPosition);
      const match = textBeforeCursor.match(/@(\w*)$/);

      if (match) {
        setMentionSearch(match[1]);
        setMentionIndex(cursorPosition - match[1].length - 1);
      } else {
        setMentionSearch(null);
      }
    };

    const handleSelectMention = (user: MentionUser) => {
      if (mentionIndex !== -1) {
        const newText = text.slice(0, mentionIndex) + `@${user.name} ` + text.slice(mentionIndex + (mentionSearch?.length || 0) + 1);
        setText(newText);
        onChange?.(newText);
        setMentionSearch(null);
      }
    };

    const filteredUsers = mentionSearch !== null
      ? users.filter(u => u.name.toLowerCase().includes(mentionSearch.toLowerCase()))
      : [];

    return (
      <div className={cn("relative w-full", className)}>
        <textarea
          ref={ref}
          value={text}
          onChange={handleChange}
          className="w-full min-h-[100px] rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          {...props}
        />
        {mentionSearch !== null && filteredUsers.length > 0 && (
          <div className="absolute left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
            {filteredUsers.map(user => (
              <div
                key={user.id}
                onClick={() => handleSelectMention(user)}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                {user.name}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);
DiyMentionsInput.displayName = "DiyMentionsInput";
