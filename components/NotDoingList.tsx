"use client";
import { useState } from 'react';

export default function NotDoingList() {
  const [notDoingItems, setNotDoingItems] = useState(['Watching TV', 'Playing Video Games', 'Sleeping']);
  const [newItem, setNewItem] = useState('');

  const handleDelete = (index: number) => {
    setNotDoingItems(notDoingItems.filter((item, i) => i !== index));
  };

  return (
    <ul>
      {notDoingItems.map((item, index) => (
        <li key={index} className="flex justify-between mb-2">
          <span>{item}</span>
          <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={() => handleDelete(index)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}