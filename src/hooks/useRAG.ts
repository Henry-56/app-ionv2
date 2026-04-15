'use client';

import { useState } from 'react';
import { normativeDatabase, NormativeSnippet } from '@/data/normativeData';

export const useRAG = () => {
  const [results, setResults] = useState<NormativeSnippet[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const queryNorms = (query: string) => {
    setIsSearching(true);
    
    // Simulate thinking/retrieval time
    setTimeout(() => {
      const keywords = query.toLowerCase().split(' ');
      
      const filtered = normativeDatabase.filter(snippet => 
        keywords.some(kw => 
          snippet.title.toLowerCase().includes(kw) || 
          snippet.content.toLowerCase().includes(kw) ||
          snippet.tags.some(t => t.toLowerCase().includes(kw))
        )
      );
      
      setResults(filtered);
      setIsSearching(false);
    }, 800);
  };

  return { queryNorms, results, isSearching };
};
