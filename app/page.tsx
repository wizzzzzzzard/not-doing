"use client";
import NotDoingList from '../components/NotDoingList';
import NotDoingForm from '../components/NotDoingForm';

export default function Home() {
  return (
    <div className="container mx-auto p-4 pt-6 mt-10">
      <h1 className="text-3xl font-bold mb-4">Not Doing</h1>
      <NotDoingForm />
      <NotDoingList />
    </div>
  );
}