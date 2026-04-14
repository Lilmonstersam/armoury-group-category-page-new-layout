import { useState } from 'react';

const products = [
  { id: 'sunvisors', name: 'Sunvisors', label: 'VISORS', tags: ['Kenworth', 'Volvo'] },
  { id: 'flares', name: 'Flares', label: 'FLARES', tags: ['Kenworth K200', 'Kenworth T610'] },
  { id: 'grills', name: 'Grill Bar & Mesh', label: 'GRILLS', tags: ['Kenworth', 'Volvo'] },
  { id: 'mirrorbacks', name: 'Mirrorbacks', label: 'MIRRORS', tags: ['Kenworth', 'Volvo'] },
  { id: 'steps', name: 'Steps & Tank Skirts', label: 'STEPS', tags: ['Kenworth', 'Volvo'] },
  { id: 'lighting', name: 'Tail Light Bars & Drop Sections', label: 'LIGHTING', tags: ['Kenworth', 'Volvo'] },
  { id: 'mudflaps', name: 'Mudflap Brackets', label: 'MUDFLAPS', tags: ['Kenworth', 'Volvo'] },
  { id: 'aircleaners', name: 'Aircleaner Panels & Shrouds', label: 'AIRCLEANERS', tags: ['Kenworth'] },
  { id: 'bunks', name: 'Bunk Wings & Skirts', label: 'BUNKS', tags: ['Kenworth', 'Volvo'] },
  { id: 'latches', name: 'Bonnet Latch Covers', label: 'LATCHES', tags: ['Kenworth'] },
  { id: 'guards', name: 'Quarter & Drive Guards', label: 'GUARDS', tags: ['Kenworth', 'Volvo'] },
  { id: 'surrounds', name: 'Headlight Surrounds', label: 'SURROUNDS', tags: ['Kenworth T909', 'Kenworth T659'] },
];

const MODELS = [
  { id: 'legend-sar', name: 'LEGEND SAR', make: 'kenworth' },
  { id: 'k200', name: 'KENWORTH K200', make: 'kenworth' },
  { id: 'k220', name: 'KENWORTH K220', make: 'kenworth' },
  { id: 't360', name: 'KENWORTH T360', make: 'kenworth' },
  { id: 't410', name: 'KENWORTH T410', make: 'kenworth' },
  { id: 't610', name: 'KENWORTH T610', make: 'kenworth' },
  { id: 't659', name: 'KENWORTH T659', make: 'kenworth' },
  { id: 't909', name: 'KENWORTH T909', make: 'kenworth' },
  { id: 'c509', name: 'KENWORTH C509', make: 'kenworth' },
  { id: 't409', name: 'KENWORTH T409', make: 'kenworth' },
  { id: 'volvo-all', name: 'ALL VOLVO MODELS', make: 'volvo' },
];

function App() {
  const [selectedMakes, setSelectedMakes] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleMakeChange = (make: string) => {
    setSelectedMakes(prev => 
      prev.includes(make) ? prev.filter(m => m !== make) : [...prev, make]
    );
    // Optional: Clear models that don't match the newly selected makes if needed
  };

  const handleModelChange = (model: string) => {
    setSelectedModels(prev =>
      prev.includes(model) ? prev.filter(m => m !== model) : [...prev, model]
    );
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const filteredModels = MODELS.filter(m => selectedMakes.length === 0 || selectedMakes.includes(m.make));

  let headerText = 'All Categories';
  if (selectedCategories.length > 0) {
    const names = selectedCategories.map(c => products.find(p => p.id === c)?.name).filter(Boolean);
    headerText = names.length <= 2 ? names.join(', ') : `${names.length} Categories selected`;
  }

  // Filter products based on categories (models/makes filtering can be added similarly)
  const filteredProducts = products.filter(p => 
    selectedCategories.length === 0 || selectedCategories.includes(p.id)
  );

  return (
    <>
      {/* Header */}
      <header className="border-b border-armoury-border bg-armoury-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="https://armourygroup.com.au/wp-content/uploads/2024/05/Armoury_Stainless_Logo_No_Shield_REV_RGB.svg" alt="Armoury Stainless" className="h-10" />
          </div>
          
          <nav className="hidden md:flex gap-8 font-medium text-sm tracking-wide text-zinc-400">
            <a href="#" className="text-zinc-100 hover:text-armoury-accent transition-colors">ACCESSORIES</a>
            <a href="#" className="hover:text-armoury-accent transition-colors">WHEELS</a>
            <a href="#" className="hover:text-armoury-accent transition-colors">COMPANY</a>
            <a href="#" className="hover:text-armoury-accent transition-colors">CONTACT</a>
          </nav>
          
          <a href="tel:1300005576" className="hidden md:flex items-center gap-2 text-sm font-semibold hover:text-armoury-accent transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M222.37,158.46l-47.11-21.11a16,16,0,0,0-15.17,1.4l-16.5,12.37a97.09,97.09,0,0,1-32.33-32.33l12.37-16.5a16,16,0,0,0,1.4-15.17L103.92,39.08a16,16,0,0,0-15.8-9.08H35.63A16,16,0,0,0,20,45.89C21.67,133.56,92.51,204.4,180.18,226A16,16,0,0,0,196,210.45V158.07A16,16,0,0,0,222.37,158.46ZM180.34,210A164.21,164.21,0,0,1,36,65.66V36H88.12l27.12,47-19.16,25.56a8,8,0,0,0-.73,8.06A113.1,113.1,0,0,0,131.81,153a8,8,0,0,0,8.06-.73l25.56-19.16,47,27.12v52.2Z"></path></svg>
            1300 005 576
          </a>
        </div>
      </header>

      {/* Part Finder Hero */}
      <section className="relative bg-armoury-panel border-b border-armoury-border overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==')]"></div>
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-armoury-accent/10 blur-3xl rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 stagger-1">
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight uppercase mb-4 text-balance">
            Precision <span className="text-armoury-accent">Stainless</span> Accessories
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mb-10 leading-relaxed">
            Use the Part Finder below to instantly locate premium, guaranteed-fitment stainless accessories for your specific rig.
          </p>

          <form action="#results" className="bg-armoury-black p-6 md:p-8 rounded-xl border border-armoury-border shadow-2xl flex flex-col md:flex-row gap-4 items-end">
            <div className="w-full flex-1 focus-within:ring-2 focus-within:ring-armoury-accent rounded-lg transition-shadow">
              <label htmlFor="find-make" className="block text-xs font-semibold tracking-wider text-zinc-400 uppercase mb-2">1. Select Make</label>
              <select id="find-make" name="make" defaultValue="" className="w-full bg-armoury-panel border border-armoury-border text-zinc-100 rounded-lg p-4 outline-none appearance-none cursor-pointer">
                <option value="">Any Make</option>
                <option value="kenworth">ALL KENWORTH</option>
                <option value="volvo">VOLVO</option>
              </select>
            </div>

            <div className="w-full flex-1 focus-within:ring-2 focus-within:ring-armoury-accent rounded-lg transition-shadow">
              <label htmlFor="find-model" className="block text-xs font-semibold tracking-wider text-zinc-400 uppercase mb-2">2. Select Model</label>
              <select id="find-model" name="model" defaultValue="" className="w-full bg-armoury-panel border border-armoury-border text-zinc-100 rounded-lg p-4 outline-none appearance-none cursor-pointer opacity-70">
                <option value="">Any Model</option>
                <optgroup label="Kenworth">
                  <option value="legend-sar">LEGEND SAR</option>
                  <option value="k200">KENWORTH K200</option>
                  <option value="k220">KENWORTH K220</option>
                  <option value="t360">KENWORTH T360</option>
                  <option value="t410">KENWORTH T410</option>
                  <option value="t610">KENWORTH T610</option>
                  <option value="t659">KENWORTH T659</option>
                  <option value="t909">KENWORTH T909</option>
                  <option value="c509">KENWORTH C509</option>
                  <option value="t409">KENWORTH T409</option>
                </optgroup>
                <optgroup label="Volvo">
                  <option value="volvo-all">ALL VOLVO MODELS</option>
                </optgroup>
              </select>
            </div>
            
            <button type="submit" className="w-full md:w-auto bg-armoury-accent hover:bg-armoury-darkaccent text-zinc-950 py-4 px-10 rounded-lg font-bold tracking-wide transition-colors whitespace-nowrap min-h-[58px]">
              Find Fits
            </button>
          </form>
        </div>
      </section>

      {/* Main Content Grid */}
      <main id="results" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex flex-col lg:flex-row gap-10">
        
        {/* Faceted Search Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 stagger-2">
          <div className="sticky top-28 space-y-8">
            <div>
              <h3 className="font-display text-xl uppercase tracking-wider mb-4 border-b border-armoury-border pb-2">Filter By Make</h3>
              <div className="space-y-3 mb-8">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    value="kenworth"
                    checked={selectedMakes.includes('kenworth')}
                    onChange={() => handleMakeChange('kenworth')}
                    className="w-5 h-5 accent-armoury-accent bg-armoury-panel border-armoury-border rounded cursor-pointer" 
                  />
                  <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">ALL KENWORTH</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    value="volvo"
                    checked={selectedMakes.includes('volvo')}
                    onChange={() => handleMakeChange('volvo')}
                    className="w-5 h-5 accent-armoury-accent bg-armoury-panel border-armoury-border rounded cursor-pointer" 
                  />
                  <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">VOLVO</span>
                </label>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase tracking-wider mb-4 border-b border-armoury-border pb-2">Filter By Model</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar mb-8">
                {filteredModels.map(m => (
                  <label key={m.id} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      value={m.id}
                      checked={selectedModels.includes(m.id)}
                      onChange={() => handleModelChange(m.id)}
                      className="w-5 h-5 accent-armoury-accent bg-armoury-panel border-armoury-border rounded cursor-pointer" 
                    />
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{m.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase tracking-wider mb-4 border-b border-armoury-border pb-2">Category</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {products.map(p => (
                  <label key={p.id} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      value={p.id} 
                      checked={selectedCategories.includes(p.id)}
                      onChange={() => handleCategoryChange(p.id)}
                      className="w-5 h-5 accent-armoury-accent bg-armoury-panel border-armoury-border rounded cursor-pointer" 
                    />
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{p.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1 stagger-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-zinc-400">Showing <strong className="text-white">{headerText}</strong></p>
            <select aria-label="Sort products" className="bg-armoury-panel border border-armoury-border text-sm rounded-md py-2 px-3 outline-none text-zinc-300 cursor-pointer">
              <option>Most Popular</option>
              <option>A-Z</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xlg:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredProducts.map(p => (
              <a key={p.id} href="#" className="group interactive-card block bg-armoury-panel border border-armoury-border rounded-xl overflow-hidden flex flex-col h-full hover:border-armoury-accent transition-colors">
                <div className="aspect-[4/3] bg-zinc-800 relative flex items-center justify-center p-6 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(24, 24, 27, 0.5), rgba(24, 24, 27, 0.9)), url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==')" }}>
                  <h4 className="font-display text-4xl uppercase tracking-wide text-zinc-300 group-hover:text-white transition-colors absolute z-10 opacity-40">{p.label}</h4>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {p.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-zinc-800/80 border border-zinc-700 text-zinc-400 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="font-display text-2xl uppercase tracking-wide group-hover:text-armoury-accent transition-colors mt-1">{p.name}</h4>
                  </div>
                  <div className="mt-4 pt-4 border-t border-armoury-border flex items-center justify-between text-sm font-medium text-armoury-accent">
                    View Fitment Options
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-armoury-black border-t border-armoury-border mt-12 py-8 text-center text-zinc-500 font-medium text-sm">
        <p>&copy; 2026 Armoury Group. Mockup Reference for Digilari.</p>
      </footer>
    </>
  );
}

export default App;

