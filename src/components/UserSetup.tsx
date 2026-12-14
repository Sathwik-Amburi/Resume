'use client';

import { useId, useState } from 'react';
import { useUserStore } from '@/hooks/userStore';

export function UserSetup() {
  const id = useId();
  const [name, setName] = useState('');
  const setUser = useUserStore((state) => state.setUser);
  return (
    <form
      className="local-name"
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim())
          setUser({ id: crypto.randomUUID(), name: name.trim(), avatar: '' });
      }}
    >
      <label htmlFor={id}>Name for local comments</label>
      <div>
        <input
          id={id}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={80}
        />
        <button>Continue</button>
      </div>
    </form>
  );
}
