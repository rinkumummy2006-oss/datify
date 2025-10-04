
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InputForm } from './components/InputForm';
import { DateIdeaCard } from './components/DateIdeaCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { generateDateIdeas } from './services/geminiService';
import type { DateIdea } from './types';
import { Welcome } from './components/Welcome';
import { ErrorDisplay } from './components/ErrorDisplay';

const App: React.FC = () => {
  const [dateIdeas, setDateIdeas] = useState<DateIdea[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);

  const handleGenerateIdeas = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    setHasGenerated(true);

    try {
      const ideas = await generateDateIdeas(prompt);
      setDateIdeas(ideas);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
      setDateIdeas([]);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return <ErrorDisplay message={error} />;
    }
    if (dateIdeas.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {dateIdeas.map((idea, index) => (
            <DateIdeaCard key={index} idea={idea} />
          ))}
        </div>
      );
    }
    if (!hasGenerated) {
        return <Welcome />;
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center">
        <div className="w-full max-w-3xl text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-charcoal tracking-wide">Looking for inspiration?</h2>
            <p className="text-charcoal/80 text-base md:text-lg">
                Tell us what you're in the mood for, and we'll craft the perfect date ideas for you and your partner.
            </p>
        </div>
        <InputForm onGenerate={handleGenerateIdeas} isLoading={isLoading} />
        <div className="mt-16 w-full max-w-6xl flex justify-center">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
