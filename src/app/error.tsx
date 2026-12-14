"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="px-5 pt-20 md:px-8">
      <div className="mx-auto max-w-lg text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink">দুঃখিত, কিছু একটা সমস্যা হয়েছে</h1>
        <p className="mt-3 leading-relaxed text-muted">
          আবার চেষ্টা করুন। সমস্যা থাকলে দোকানে call করুন, আমরা সাহায্য করব।
        </p>
        <button onClick={reset} className="btn-primary mt-7 px-8">আবার চেষ্টা করুন</button>
      </div>
    </div>
  );
}
