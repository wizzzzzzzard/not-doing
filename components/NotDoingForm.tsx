"use client";
import { useState } from 'react';
import { useNavigate } from 'next/navigation';

export default function NotDoingForm() {
  const [newItem, setNewItem] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Add new item to the list
    navigate(0);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <input type="text" value={newItem} onChange={(e) => setNewItem(e.target.value)} placeholder="Add new item" className="py-2 pl-10 text-sm text-gray-700" />
      <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Add</button>
    </form>
  );
}