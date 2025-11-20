// src/sigilEngine.tsx
import React, { useState } from 'react';
import './App.css';
import { sigilData } from './sigilData';

type Weight = 'major' | 'minor';
type Category = keyof typeof sigilData;

type SigilElement = {
  name: string;
  type: Weight;
};

type ChoiceMap = {
  [K in Category]: SigilElement | null;
};

const categories: Category[] = [
  'intentions',
  'motions',
  'structures',
  'layers',
  'archetypes',
  'accents',
];

export function SigilEngine() {
  const [choices, setChoices] = useState<ChoiceMap>({
    intentions: null,
    motions: null,
    structures: null,
    layers: null,
    archetypes: null,
    accents: null,
  });

  const handleSelect = (category: Category, value: string) => {
    const set = sigilData[category] as SigilElement[];
    const found = set.find((el) => el.name === value) || null;
    setChoices((prev) => ({ ...prev, [category]: found }));
  };

  const randomiseAll = () => {
    const next: Partial<ChoiceMap> = {};
    for (const cat of categories) {
      const set = sigilData[cat] as SigilElement[];
      next[cat] = set[Math.floor(Math.random() * set.length)];
    }
    setChoices(next as ChoiceMap);
  };

  const recipeLines = categories.map((cat) => {
    const label = cat.charAt(0).toUpperCase() + cat.slice(1);
    const choice = choices[cat];
    if (!choice) return `${label}: —`;
    return `${label}: ${choice.name} (${choice.type})`;
  });

  return (
    <div className="app-shell">
      <div className="engine-root">
        <header className="engine-header">
          <h1>Sigil Engine v2.0</h1>
          <p>Choose or randomise elements to generate a sigil recipe.</p>
        </header>

        <div className="engine-grid">
          {categories.map((cat) => {
            const set = sigilData[cat] as SigilElement[];
            const label = cat.charAt(0).toUpperCase() + cat.slice(1);
            const selected = choices[cat]?.name || '';

            return (
              <div key={cat} className="field">
                <label className="field-label">{label}</label>
                <select
                  className="field-select"
                  value={selected}
                  onChange={(e) => handleSelect(cat, e.target.value)}
                >
                  <option value="">— choose —</option>
                  {set.map((el) => (
                    <option key={el.name} value={el.name}>
                      {el.name} ({el.type})
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        <div className="engine-actions">
          <button className="btn-primary" onClick={randomiseAll}>
            Full random seed
          </button>
        </div>

        <section className="recipe-panel">
          {recipeLines.map((line) => (
            <div key={line} className="recipe-line">
              {line}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
