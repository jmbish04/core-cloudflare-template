import React from 'react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center">Colby Starter Template</h1>
        <p className="text-xl text-center mt-4">
          A production-ready monorepo for AI applications.
        </p>
        <div className="flex justify-center mt-8">
          <a
            href="/dashboard"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium"
          >
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
};

export default Landing;