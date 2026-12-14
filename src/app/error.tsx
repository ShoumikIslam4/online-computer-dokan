"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="px-4 pt-16">
      <div className="card mx-auto max-w-lg text-center">
        <p className="text-5xl">🙏</p>
        <h1 className="mt-3 text-xl font-extrabold text-deep">দুঃখিত, কিছু একটা সমস্যা হয়েছে</h1>
        <p className="mt-2 text-gray-600">আবার চেষ্টা করুন। সমস্যা থাকলে দোকানে call করুন, আমরা সাহায্য করব।</p>
        <button onClick={reset} className="btn-primary mt-5">আবার চেষ্টা করুন</button>
      </div>
    </div>
  );
}
