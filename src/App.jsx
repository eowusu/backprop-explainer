import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, ArrowRight, Info, Brain, Network, Zap, Calculator, BookOpen, Grid, X, Plus, Divide, Check, Ban, ArrowUpRight, Copy, GitBranch, Split, TrendingUp } from 'lucide-react';

// Utility to format numbers
const fmt = (n) => n.toFixed(3);

// --- Tab 1: Math Primer (Matrix Ops & Calculus) ---

const MatrixMathGuide = () => {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredCol, setHoveredCol] = useState(null);
  const [activeSection, setActiveSection] = useState('dot'); 
  
  // Calculus Demo State
  const [calcX, setCalcX] = useState(2);

  // Data for visualizations
  const v1 = [1, 2, 3];
  const v2 = [4, 5, 6];
  
  const matA = [
    [1, 2],
    [3, 4]
  ];
  const vecB = [5, 6];

  // For Vector-Matrix
  const rowVec = [1, 2];
  const matVM = [[1, 2], [3, 4]];

  // For Outer Product
  const colVec = [1, 2]; // Vertical
  const rowVecOut = [3, 4, 5]; // Horizontal

  // For Matrix-Matrix (Dimensions 2x3 and 3x2)
  const matC = [
    [1, 2, 1],
    [0, 1, 2]
  ];
  const matD = [
    [1, 2],
    [3, 1],
    [0, 2]
  ];

  // For Transpose
  const matT = [
    [1, 2, 3],
    [4, 5, 6]
  ];

  // For Element-wise
  const matE1 = [
    [1, 2],
    [3, 4]
  ];
  const matE2 = [
    [0.5, 2],
    [1, 0]
  ];

  const sections = [
    { id: 'dot', label: '1. Dot Product' },
    { id: 'matvec', label: '2. Matrix-Vector' },
    { id: 'vecmat', label: '3. Vector-Matrix' },
    { id: 'outer', label: '4. Outer Product' },
    { id: 'matmat', label: '5. Matrix-Matrix' },
    { id: 'transpose', label: '6. Transpose' },
    { id: 'element', label: '7. Element-wise' },
    { id: 'gradients', label: '8. Gradient Rules' },
    { id: 'calculus', label: '9. Calculus 101' },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {sections.map(sec => (
          <button 
            key={sec.id}
            onClick={() => {
              setActiveSection(sec.id);
              setHoveredRow(null);
              setHoveredCol(null);
            }}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${activeSection === sec.id ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* --- Section 1: Dot Product --- */}
      {activeSection === 'dot' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
          <h3 className="text-xl font-bold text-slate-800 mb-4">The Dot Product (Inner Product)</h3>
          <p className="text-slate-600 mb-6">
            The fundamental operation. It measures similarity or alignment.
            <br />
            <strong>Rule:</strong> Zip matching teeth together. Multiply pairs, then sum.
          </p>

          {/* Calculation Visualization */}
          <div className="flex flex-col items-center gap-8 mb-12">
            <div className="flex items-center gap-4 font-mono text-xl md:text-2xl bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex flex-col gap-2">
                {v1.map((val, i) => (
                   <div key={i} className="w-12 h-12 flex items-center justify-center bg-blue-100 text-blue-800 border border-blue-200 rounded">
                     {val}
                   </div>
                ))}
              </div>
              <div className="text-slate-400">·</div>
              <div className="flex flex-col gap-2">
                {v2.map((val, i) => (
                   <div key={i} className="w-12 h-12 flex items-center justify-center bg-green-100 text-green-800 border border-green-200 rounded">
                     {val}
                   </div>
                ))}
              </div>
              <div className="text-slate-400">=</div>
              <div className="flex flex-col gap-2 text-base md:text-lg">
                 {v1.map((val, i) => (
                    <div key={i} className="h-12 flex items-center gap-2 text-slate-600">
                      <span className="text-blue-600 font-bold">{val}</span>
                      <span>×</span>
                      <span className="text-green-600 font-bold">{v2[i]}</span>
                      <span>=</span>
                      <span className="font-bold">{val * v2[i]}</span>
                    </div>
                 ))}
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-900 text-white p-4 rounded-lg font-mono shadow-lg">
               <span>Sum:</span>
               <span className="text-slate-400">4 + 10 + 18</span>
               <span>=</span>
               <span className="text-yellow-400 font-bold text-2xl">32</span>
            </div>
          </div>

          {/* Similarity Visualization */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h4 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5" />
              Geometric Intuition: Similarity
            </h4>
            <p className="text-sm text-slate-600 mb-6">
              If we normalize vectors, the Dot Product tells us the <strong>cosine similarity</strong>.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              
              {/* Aligned */}
              <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                 <div className="h-24 flex items-center justify-center mb-2">
                    <svg width="80" height="80" viewBox="0 0 100 100">
                       <defs>
                         <marker id="arrowhead-g" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                           <polygon points="0 0, 10 3.5, 0 7" fill="#16a34a" />
                         </marker>
                         <marker id="arrowhead-b" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                           <polygon points="0 0, 10 3.5, 0 7" fill="#2563eb" />
                         </marker>
                       </defs>
                       <line x1="10" y1="90" x2="80" y2="20" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead-g)" />
                       <line x1="10" y1="90" x2="70" y2="30" stroke="#2563eb" strokeWidth="3" strokeDasharray="4" markerEnd="url(#arrowhead-b)" />
                    </svg>
                 </div>
                 <div className="font-bold text-green-600">Aligned</div>
                 <div className="text-xs text-slate-500">Dot Product &gt; 0</div>
                 <div className="text-xs text-slate-400 mt-1">"Similar"</div>
              </div>

              {/* Orthogonal */}
              <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                 <div className="h-24 flex items-center justify-center mb-2">
                    <svg width="80" height="80" viewBox="0 0 100 100">
                       <line x1="10" y1="90" x2="90" y2="90" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead-g)" />
                       <line x1="10" y1="90" x2="10" y2="10" stroke="#2563eb" strokeWidth="3" strokeDasharray="4" markerEnd="url(#arrowhead-b)" />
                       <rect x="10" y="80" width="10" height="10" fill="none" stroke="#94a3b8" />
                    </svg>
                 </div>
                 <div className="font-bold text-slate-600">Orthogonal</div>
                 <div className="text-xs text-slate-500">Dot Product = 0</div>
                 <div className="text-xs text-slate-400 mt-1">"Unrelated"</div>
              </div>

              {/* Opposing */}
              <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                 <div className="h-24 flex items-center justify-center mb-2">
                    <svg width="80" height="80" viewBox="0 0 100 100">
                       <line x1="50" y1="50" x2="90" y2="10" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead-g)" />
                       <line x1="50" y1="50" x2="10" y2="90" stroke="#2563eb" strokeWidth="3" strokeDasharray="4" markerEnd="url(#arrowhead-b)" />
                    </svg>
                 </div>
                 <div className="font-bold text-red-600">Opposing</div>
                 <div className="text-xs text-slate-500">Dot Product &lt; 0</div>
                 <div className="text-xs text-slate-400 mt-1">"Opposite"</div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* --- Section 2: Matrix-Vector --- */}
      {activeSection === 'matvec' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">Matrix-Vector Multiplication</h3>
           <p className="text-slate-600 mb-8">
             Used in <strong>Forward Pass</strong> (<em>Ax</em>). 
             <br />
             <strong>Analogy:</strong> "The Row-Bot". Matrix <strong>Rows</strong> attack the Vector.
           </p>

           <div className="flex flex-col md:flex-row items-center justify-center gap-8 font-mono">
              
              {/* Matrix A */}
              <div className="relative p-4 border-l-2 border-r-2 border-slate-800 rounded-lg">
                 <div className="grid grid-rows-2 gap-4">
                    {matA.map((row, i) => (
                       <div 
                          key={i} 
                          className={`flex gap-4 p-2 rounded cursor-pointer transition-colors ${hoveredRow === i ? 'bg-blue-100 ring-2 ring-blue-400' : 'hover:bg-slate-50'}`}
                          onMouseEnter={() => setHoveredRow(i)}
                          onMouseLeave={() => setHoveredRow(null)}
                       >
                          {row.map((val, j) => (
                             <div key={j} className="w-12 h-12 flex items-center justify-center bg-slate-100 rounded font-bold text-slate-700">
                               {val}
                             </div>
                          ))}
                       </div>
                    ))}
                 </div>
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Matrix (2x2)</div>
              </div>

              <div className="text-2xl text-slate-400">×</div>

              {/* Vector B */}
              <div className="relative p-2 border-l-2 border-r-2 border-slate-800 rounded-lg">
                  <div className="flex flex-col gap-4 p-2 bg-green-50 rounded ring-2 ring-green-200">
                    {vecB.map((val, i) => (
                        <div key={i} className="w-12 h-12 flex items-center justify-center bg-green-200 text-green-800 font-bold rounded">
                           {val}
                        </div>
                    ))}
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Vector (2x1)</div>
              </div>

              <div className="text-2xl text-slate-400">=</div>

              {/* Result */}
              <div className="relative p-2 border-l-2 border-r-2 border-slate-800 rounded-lg min-w-[140px]">
                 <div className="flex flex-col gap-4">
                    {matA.map((row, i) => {
                       // Calculate dot product
                       const res = row[0]*vecB[0] + row[1]*vecB[1];
                       const highlight = hoveredRow === i;
                       return (
                          <div 
                            key={i} 
                            className={`h-12 flex items-center justify-center px-4 rounded transition-all ${highlight ? 'bg-blue-600 text-white scale-110 shadow-lg' : 'bg-slate-100 text-slate-700'}`}
                          >
                             {highlight ? (
                               <span className="text-sm">{row[0]}×{vecB[0]} + {row[1]}×{vecB[1]} = <strong>{res}</strong></span>
                             ) : (
                               <span className="font-bold">{res}</span>
                             )}
                          </div>
                       )
                    })}
                 </div>
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Vector (2x1)</div>
              </div>

           </div>
        </div>
      )}

      {/* --- Section 3: Vector-Matrix --- */}
      {activeSection === 'vecmat' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">Vector-Matrix Multiplication</h3>
           <p className="text-slate-600 mb-8">
             Used in <strong>Backward Pass</strong> (<em>xA</em>).
             <br />
             <strong>Analogy:</strong> "The Column-ist". The Vector interviews every <strong>Column</strong>.
           </p>

           <div className="flex flex-col md:flex-row items-center justify-center gap-8 font-mono">
              
              {/* Row Vector */}
              <div className="relative p-2 border-l-2 border-r-2 border-slate-800 rounded-lg">
                  <div className="flex gap-4 p-2 bg-blue-50 rounded ring-2 ring-blue-200">
                    {rowVec.map((val, i) => (
                        <div key={i} className="w-12 h-12 flex items-center justify-center bg-blue-200 text-blue-800 font-bold rounded">
                           {val}
                        </div>
                    ))}
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Row Vector (1x2)</div>
              </div>

              <div className="text-2xl text-slate-400">×</div>

              {/* Matrix */}
              <div className="relative p-4 border-l-2 border-r-2 border-slate-800 rounded-lg">
                 <div className="flex gap-4">
                    {[0, 1].map((colIdx) => (
                       <div 
                          key={colIdx} 
                          className={`flex flex-col gap-4 p-2 rounded cursor-pointer transition-colors ${hoveredCol === colIdx ? 'bg-green-100 ring-2 ring-green-400' : 'hover:bg-slate-50'}`}
                          onMouseEnter={() => setHoveredCol(colIdx)}
                          onMouseLeave={() => setHoveredCol(null)}
                       >
                          {matVM.map((row, rowIdx) => (
                             <div key={rowIdx} className="w-12 h-12 flex items-center justify-center bg-slate-100 rounded font-bold text-slate-700">
                               {row[colIdx]}
                             </div>
                          ))}
                       </div>
                    ))}
                 </div>
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Matrix (2x2)</div>
              </div>

              <div className="text-2xl text-slate-400">=</div>

              {/* Result */}
              <div className="relative p-2 border-l-2 border-r-2 border-slate-800 rounded-lg">
                 <div className="flex gap-4">
                    {[0, 1].map((i) => {
                       // Calculate dot product of rowVec and col i of Matrix
                       const res = rowVec[0]*matVM[0][i] + rowVec[1]*matVM[1][i];
                       const highlight = hoveredCol === i;
                       return (
                          <div 
                            key={i} 
                            className={`w-24 h-12 flex items-center justify-center px-2 rounded transition-all ${highlight ? 'bg-purple-600 text-white scale-110 shadow-lg' : 'bg-slate-100 text-slate-700'}`}
                          >
                             {highlight ? (
                               <span className="text-xs font-bold">{rowVec[0]}×{matVM[0][i]} + ... = {res}</span>
                             ) : (
                               <span className="font-bold">{res}</span>
                             )}
                          </div>
                       )
                    })}
                 </div>
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Row Vector (1x2)</div>
              </div>

           </div>
        </div>
      )}

       {/* --- Section 4: Outer Product --- */}
       {activeSection === 'outer' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">The Outer Product</h3>
           <p className="text-slate-600 mb-8">
             Crucial for <strong>Weight Updates</strong>. Creates a matrix from two vectors.
             <br />
             <strong>Analogy:</strong> "The Skyscraper". Tall meets Wide makes a Grid.
             <br/>
             <code className="text-xs bg-slate-100 p-1 rounded">Matrix[i][j] = Col[i] * Row[j]</code>
           </p>

           <div className="flex flex-col md:flex-row items-center justify-center gap-8 font-mono">
              
              {/* Col Vector */}
              <div className="relative p-2 border-l-2 border-r-2 border-slate-800 rounded-lg">
                  <div className="flex flex-col gap-2 p-2 bg-blue-50 rounded ring-2 ring-blue-200">
                    {colVec.map((val, i) => (
                       <div 
                        key={i} 
                        className={`w-12 h-12 flex items-center justify-center text-blue-800 font-bold rounded transition-colors ${hoveredRow === i ? 'bg-blue-400 text-white' : 'bg-blue-200'}`}
                        onMouseEnter={() => setHoveredRow(i)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                           {val}
                        </div>
                    ))}
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Col (2x1)</div>
              </div>

              <div className="text-2xl text-slate-400">×</div>

              {/* Row Vector */}
              <div className="relative p-2 border-l-2 border-r-2 border-slate-800 rounded-lg">
                 <div className="flex gap-2 p-2 bg-green-50 rounded ring-2 ring-green-200">
                    {rowVecOut.map((val, i) => (
                       <div 
                        key={i} 
                        className={`w-12 h-12 flex items-center justify-center text-green-800 font-bold rounded transition-colors ${hoveredCol === i ? 'bg-green-400 text-white' : 'bg-green-200'}`}
                        onMouseEnter={() => setHoveredCol(i)}
                        onMouseLeave={() => setHoveredCol(null)}
                      >
                          {val}
                       </div>
                    ))}
                 </div>
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Row (1x3)</div>
              </div>

              <div className="text-2xl text-slate-400">=</div>

              {/* Result Matrix */}
              <div className="relative p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-inner">
                  <div className="flex flex-col gap-2">
                      {colVec.map((rVal, i) => (
                         <div key={i} className="flex gap-2">
                            {rowVecOut.map((cVal, j) => {
                               const isActive = hoveredRow === i || hoveredCol === j;
                               const isTarget = hoveredRow === i && hoveredCol === j;
                               return (
                                  <div 
                                    key={j}
                                    className={`w-16 h-16 flex items-center justify-center rounded border text-sm transition-all duration-300
                                      ${isTarget ? 'bg-purple-600 text-white scale-110 font-bold shadow-lg border-purple-600' : 
                                        isActive ? 'bg-purple-100 border-purple-200 text-purple-800' : 'bg-white border-slate-200 text-slate-400'}
                                    `}
                                    onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j);}}
                                    onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null);}}
                                  >
                                     {isTarget ? rVal * cVal : rVal * cVal}
                                  </div>
                               )
                            })}
                         </div>
                      ))}
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 font-bold">Matrix (2x3)</div>
              </div>

           </div>
        </div>
      )}

      {/* --- Section 5: Matrix-Matrix --- */}
      {activeSection === 'matmat' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">Matrix-Matrix Multiplication</h3>
           <p className="text-slate-600 mb-8">
             <strong>Analogy:</strong> "Run & Dive". Run along the Row, Dive down the Column.
           </p>

           {/* Dimensions Checker */}
           <div className="bg-slate-100 p-4 rounded-lg mb-8 text-center font-mono flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-4 text-lg">
                 <span className="bg-white px-3 py-2 rounded border border-slate-300 shadow-sm">
                   2 × <span className="text-green-600 font-bold ring-2 ring-green-200 px-1 rounded">3</span>
                 </span>
                 <span className="text-slate-400 font-bold">·</span>
                 <span className="bg-white px-3 py-2 rounded border border-slate-300 shadow-sm">
                   <span className="text-green-600 font-bold ring-2 ring-green-200 px-1 rounded">3</span> × 2
                 </span>
                 <ArrowRight className="w-5 h-5 text-slate-400" />
                 <span className="bg-purple-100 px-3 py-2 rounded border border-purple-300 text-purple-800 font-bold shadow-sm">
                   2 × 2
                 </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-700 mt-2 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                 <Check className="w-4 h-4" />
                 Inner dimensions match.
              </div>
           </div>

            {/* The Domino Rule Visualizer */}
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mt-4 mb-8 text-sm text-yellow-800 flex items-start gap-3 text-left mx-auto max-w-md shadow-sm">
               <div className="mt-1 text-2xl">🀄</div>
               <div>
                  <div className="font-bold text-yellow-900 mb-1">The "Domino Rule"</div>
                  <div className="mb-2 leading-relaxed">
                     Just like dominoes, the touching numbers must match to connect.
                  </div>
                  <div className="font-mono bg-white/60 px-2 py-1 rounded border border-yellow-300 inline-block">
                     (Row × <span className="font-bold text-red-600 bg-yellow-200 px-1 rounded">Col</span>) • (<span className="font-bold text-red-600 bg-yellow-200 px-1 rounded">Row</span> × Col)
                  </div>
               </div>
            </div>

           <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 font-mono">
               
               {/* Matrix C (Rows) */}
               <div className="relative group">
                  <div className="grid grid-rows-2 gap-2">
                      {matC.map((row, i) => (
                         <div key={i} className={`flex gap-2 p-1 rounded ${hoveredRow === i ? 'bg-blue-100 ring-2 ring-blue-500' : ''}`}>
                            {row.map((val, j) => (
                               <div key={j} className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded font-bold text-slate-700 text-sm">
                                  {val}
                               </div>
                            ))}
                         </div>
                      ))}
                  </div>
                  <div className="text-center text-xs font-sans text-slate-500 mt-2 font-bold">2x3 Matrix</div>
               </div>

               <div className="text-xl text-slate-400">×</div>

               {/* Matrix D (Cols) */}
               <div className="relative group">
                  <div className="flex gap-2">
                      {[0, 1].map((colIndex) => (
                         <div key={colIndex} className={`flex flex-col gap-2 p-1 rounded ${hoveredCol === colIndex ? 'bg-green-100 ring-2 ring-green-500' : ''}`}>
                            {matD.map((row, rowIndex) => (
                               <div key={rowIndex} className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded font-bold text-slate-700 text-sm">
                                  {row[colIndex]}
                               </div>
                            ))}
                         </div>
                      ))}
                  </div>
                  <div className="text-center text-xs font-sans text-slate-500 mt-2 font-bold">3x2 Matrix</div>
               </div>

               <div className="text-xl text-slate-400">=</div>

               {/* Result Matrix */}
               <div className="relative bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-inner">
                  <div className="grid grid-rows-2 gap-2">
                      {[0, 1].map((i) => (
                         <div key={i} className="flex gap-2">
                            {[0, 1].map((j) => {
                               // Calculation: Dot product of Row i from matC and Col j from matD
                               const val = matC[i][0]*matD[0][j] + 
                                           matC[i][1]*matD[1][j] + 
                                           matC[i][2]*matD[2][j];
                               
                               const isActive = hoveredRow === i && hoveredCol === j;
                               
                               return (
                                  <button
                                     key={j}
                                     onMouseEnter={() => { setHoveredRow(i); setHoveredCol(j); }}
                                     onMouseLeave={() => { setHoveredRow(null); setHoveredCol(null); }}
                                     className={`w-16 h-16 flex items-center justify-center rounded font-bold transition-all duration-200 ${isActive ? 'bg-purple-600 text-white scale-110 shadow-lg' : 'bg-white border border-slate-300 hover:bg-purple-50'}`}
                                  >
                                     {val}
                                  </button>
                               )
                            })}
                         </div>
                      ))}
                  </div>
                  <div className="text-center text-xs font-sans text-slate-500 mt-2 font-bold">2x2 Result</div>
               </div>

           </div>

           {hoveredRow !== null && hoveredCol !== null && (
              <div className="mt-6 text-center bg-slate-900 text-white p-4 rounded-lg font-mono animate-in fade-in zoom-in duration-200 text-sm md:text-base">
                 <div className="text-slate-400 text-xs mb-2 uppercase tracking-wide">Calculating Element [{hoveredRow}, {hoveredCol}]</div>
                 <div className="flex flex-wrap justify-center gap-1 items-center">
                    <span className="text-slate-400">(</span>
                    <span className="text-blue-400">{matC[hoveredRow][0]}</span>×<span className="text-green-400">{matD[0][hoveredCol]}</span>
                    <span className="text-slate-400">) + (</span>
                    <span className="text-blue-400">{matC[hoveredRow][1]}</span>×<span className="text-green-400">{matD[1][hoveredCol]}</span>
                    <span className="text-slate-400">) + (</span>
                    <span className="text-blue-400">{matC[hoveredRow][2]}</span>×<span className="text-green-400">{matD[2][hoveredCol]}</span>
                    <span className="text-slate-400">) = </span>
                    <span className="text-yellow-400 font-bold">
                        {matC[hoveredRow][0]*matD[0][hoveredCol] + 
                         matC[hoveredRow][1]*matD[1][hoveredCol] + 
                         matC[hoveredRow][2]*matD[2][hoveredCol]}
                    </span>
                 </div>
              </div>
           )}
        </div>
      )}

      {/* --- Section 6: Transpose --- */}
      {activeSection === 'transpose' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">The Transpose (A<sup>T</sup>)</h3>
           <p className="text-slate-600 mb-8">
             <strong>Flipping the Matrix.</strong> Rows become Columns, Columns become Rows.
             <br />
             Crucial for backprop: "Sending the signal back where it came from."
           </p>

           <div className="flex flex-col md:flex-row items-center justify-center gap-8 font-mono">
             
             <div className="text-center">
               <div className="font-bold text-slate-500 mb-2">Original A (2x3)</div>
               <div className="grid grid-rows-2 gap-2 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  {matT.map((row, i) => (
                     <div key={i} className="flex gap-2">
                        {row.map((val, j) => (
                           <div key={j} className={`w-12 h-12 flex items-center justify-center rounded font-bold bg-white border border-slate-300 text-slate-700 ${hoveredRow === i ? 'bg-blue-100 border-blue-400' : ''}`}
                                onMouseEnter={() => setHoveredRow(i)} onMouseLeave={() => setHoveredRow(null)}>
                              {val}
                           </div>
                        ))}
                     </div>
                  ))}
               </div>
             </div>

             <ArrowRight className="w-8 h-8 text-slate-300" />

             <div className="text-center">
               <div className="font-bold text-slate-500 mb-2">Transpose A<sup>T</sup> (3x2)</div>
               <div className="flex gap-2 p-4 bg-slate-50 rounded-xl border border-slate-200">
                   {matT.map((row, i) => ( // Iterating original rows acts as columns here
                      <div key={i} className={`flex flex-col gap-2 ${hoveredRow === i ? 'ring-2 ring-blue-400 rounded' : ''}`}>
                         {row.map((val, j) => (
                            <div key={j} className={`w-12 h-12 flex items-center justify-center rounded font-bold bg-white border border-slate-300 text-slate-700 ${hoveredRow === i ? 'bg-blue-100' : ''}`}>
                              {val}
                            </div>
                         ))}
                      </div>
                   ))}
               </div>
             </div>

           </div>
           
           <div className="text-center mt-6 text-sm text-slate-500">
              Hover over the <strong>Rows</strong> on the left to see them become <strong>Columns</strong> on the right.
           </div>
        </div>
      )}

      {/* --- Section 7: Element-wise --- */}
      {activeSection === 'element' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">Element-wise (Hadamard) Product</h3>
           <p className="text-slate-600 mb-8">
             <strong>Simply multiplying matching cells.</strong> 
             <br />
             Denoted as A ⊙ B. Used for activation functions (e.g., ReLU'(x) * grad).
             <br/>
             <span className="text-red-500 text-sm font-bold">⚠️ Not the same as Matrix Multiplication!</span>
           </p>

           <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 font-mono">
             
             {/* Matrix 1 */}
             <div className="grid grid-rows-2 gap-2">
                 {matE1.map((row, i) => (
                    <div key={i} className="flex gap-2">
                       {row.map((val, j) => (
                          <div key={j} className={`w-12 h-12 flex items-center justify-center bg-blue-100 rounded font-bold text-blue-800 transition-transform ${hoveredRow === i && hoveredCol === j ? 'scale-110 ring-2 ring-blue-400' : ''}`}
                               onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j)}} onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null)}}>
                             {val}
                          </div>
                       ))}
                    </div>
                 ))}
             </div>

             <div className="text-2xl text-slate-400">⊙</div>

             {/* Matrix 2 */}
             <div className="grid grid-rows-2 gap-2">
                 {matE2.map((row, i) => (
                    <div key={i} className="flex gap-2">
                       {row.map((val, j) => (
                          <div key={j} className={`w-12 h-12 flex items-center justify-center bg-green-100 rounded font-bold text-green-800 transition-transform ${hoveredRow === i && hoveredCol === j ? 'scale-110 ring-2 ring-green-400' : ''}`}
                               onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j)}} onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null)}}>
                             {val}
                          </div>
                       ))}
                    </div>
                 ))}
             </div>

             <div className="text-2xl text-slate-400">=</div>

             {/* Result */}
             <div className="grid grid-rows-2 gap-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                 {matE1.map((row, i) => (
                    <div key={i} className="flex gap-2">
                       {row.map((val, j) => {
                          const res = val * matE2[i][j];
                          return (
                            <div key={j} className={`w-16 h-12 flex items-center justify-center bg-white border border-slate-300 rounded font-bold text-slate-800 transition-all ${hoveredRow === i && hoveredCol === j ? 'bg-purple-600 text-white scale-110 shadow-lg' : ''}`}
                                 onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j)}} onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null)}}>
                               {res}
                            </div>
                          )
                       })}
                    </div>
                 ))}
             </div>

           </div>
        </div>
      )}
      
      {/* --- Section 8: Gradient Rules --- */}
      {activeSection === 'gradients' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
           <h3 className="text-xl font-bold text-slate-800 mb-4">Gradient Rules (Backprop Cheatsheet)</h3>
           <p className="text-slate-600 mb-8">
             Think of these operations as "Gates" that control how the gradient flows backward.
             <br/>
             <span className="text-sm text-slate-500">Incoming Gradient (∂L/∂y) is shown in <span className="text-red-500 font-bold">Red</span>.</span>
           </p>

           <div className="grid md:grid-cols-3 gap-6">
              
              {/* Plus Gate */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative flex flex-col items-center text-center">
                  <div className="font-bold text-slate-700 mb-2 flex items-center gap-2"><Plus className="w-4 h-4" /> The Distributor</div>
                  <div className="flex-1 flex flex-col justify-center items-center gap-2 my-4 w-full">
                     <div className="flex justify-between w-full px-4 text-sm font-mono">
                        <div className="flex flex-col items-center">
                           <div className="text-red-500 font-bold">1.0</div>
                           <div className="h-8 w-0.5 bg-red-300"></div>
                        </div>
                        <div className="flex flex-col items-center">
                           <div className="text-red-500 font-bold">1.0</div>
                           <div className="h-8 w-0.5 bg-red-300"></div>
                        </div>
                     </div>
                     <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center border-2 border-blue-300 font-bold text-xl text-blue-600">+</div>
                     <div className="flex flex-col items-center">
                           <div className="h-8 w-0.5 bg-red-300"></div>
                           <div className="text-red-500 font-bold text-sm">Gradient = 1.0</div>
                     </div>
                  </div>
                  <div className="text-xs text-slate-600 bg-white p-2 rounded border border-slate-100 w-full">
                     <strong>Rule:</strong> The gradient passes to <strong>both</strong> inputs equally.
                  </div>
              </div>

              {/* Multiply Gate */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative flex flex-col items-center text-center">
                  <div className="font-bold text-slate-700 mb-2 flex items-center gap-2"><X className="w-4 h-4" /> The Switcheroo</div>
                  <div className="flex-1 flex flex-col justify-center items-center gap-2 my-4 w-full">
                     <div className="flex justify-between w-full px-4 text-sm font-mono relative">
                        <div className="flex flex-col items-center relative group">
                           <span className="text-slate-400 text-[10px] absolute -top-4">x=3</span>
                           <div className="text-red-500 font-bold">2.0</div>
                           <div className="h-8 w-0.5 bg-red-300"></div>
                        </div>
                        <div className="flex flex-col items-center relative group">
                           <span className="text-slate-400 text-[10px] absolute -top-4">y=2</span>
                           <div className="text-red-500 font-bold">3.0</div>
                           <div className="h-8 w-0.5 bg-red-300"></div>
                        </div>
                     </div>
                     <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center border-2 border-purple-300 font-bold text-xl text-purple-600">×</div>
                     <div className="flex flex-col items-center">
                           <div className="h-8 w-0.5 bg-red-300"></div>
                           <div className="text-red-500 font-bold text-sm">Gradient = 1.0</div>
                     </div>
                  </div>
                   <div className="text-xs text-slate-600 bg-white p-2 rounded border border-slate-100 w-full">
                     <strong>Rule:</strong> Gradient for X is Y. Gradient for Y is X. (Scaled by incoming grad).
                  </div>
              </div>

              {/* Max Gate */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative flex flex-col items-center text-center">
                  <div className="font-bold text-slate-700 mb-2 flex items-center gap-2"><Split className="w-4 h-4" /> The Router (ReLU)</div>
                   <div className="flex-1 flex flex-col justify-center items-center gap-2 my-4 w-full">
                     <div className="flex justify-between w-full px-4 text-sm font-mono">
                        <div className="flex flex-col items-center opacity-100">
                           <span className="text-slate-400 text-[10px] absolute -top-4">x=5</span>
                           <div className="text-red-500 font-bold">1.0</div>
                           <div className="h-8 w-0.5 bg-red-300"></div>
                        </div>
                        <div className="flex flex-col items-center opacity-30 grayscale">
                           <span className="text-slate-400 text-[10px] absolute -top-4">y=1</span>
                           <div className="text-slate-400 font-bold">0.0</div>
                           <div className="h-8 w-0.5 bg-slate-300"></div>
                        </div>
                     </div>
                     <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center border-2 border-green-300 font-bold text-sm text-green-800">MAX</div>
                     <div className="flex flex-col items-center">
                           <div className="h-8 w-0.5 bg-red-300"></div>
                           <div className="text-red-500 font-bold text-sm">Gradient = 1.0</div>
                     </div>
                  </div>
                   <div className="text-xs text-slate-600 bg-white p-2 rounded border border-slate-100 w-full">
                     <strong>Rule:</strong> Full gradient goes to the winner. Losers get 0.
                  </div>
              </div>

           </div>
        </div>
      )}

      {/* --- Section 9: Calculus 101 --- */}
      {activeSection === 'calculus' && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-2">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Calculus 101: The Derivative
          </h3>
          <p className="text-slate-600 mb-6">
            The "Gradient" is just the slope of the function at a specific point.
            <br/>
            <strong>Key Rule:</strong> Use the Power Rule: <span className="font-mono bg-slate-100 px-1 rounded">f(x) = xⁿ → f'(x) = n·xⁿ⁻¹</span>
          </p>

          <div className="space-y-8">
            
            {/* Example 1: Power Rule */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-700 mb-4">1. The Power Rule (y = x²)</h4>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2">
                   <label className="text-sm text-slate-500 mb-2 block">Adjust X: <strong>{calcX}</strong></label>
                   <input 
                      type="range" min="-4" max="4" step="0.5" 
                      value={calcX} onChange={(e) => setCalcX(Number(e.target.value))}
                      className="w-full accent-blue-600"
                   />
                </div>
                <div className="bg-white p-4 rounded border border-slate-200 shadow-sm flex-1 font-mono text-sm">
                   <div className="mb-2">Function: <span className="text-blue-600">y = x²</span></div>
                   <div className="mb-2">Value: y = {calcX}² = <strong>{Math.pow(calcX, 2)}</strong></div>
                   <div className="border-t pt-2 mt-2">
                      <div className="text-slate-500 text-xs mb-1">Derivative (Slope):</div>
                      <div>dy/dx = 2x = 2({calcX}) = <strong className="text-red-600">{2 * calcX}</strong></div>
                   </div>
                </div>
              </div>
            </div>

            {/* Example 2: Linear Rule */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-700 mb-4">2. The Linear Rule (y = mx + b)</h4>
              <p className="text-sm text-slate-600 mb-4">
                For a line like <span className="font-mono">y = 3x + 5</span>, the slope is constant. It doesn't matter what x is!
              </p>
              <div className="bg-white p-4 rounded border border-slate-200 shadow-sm font-mono text-sm">
                   <div className="mb-1">Function: y = <span className="text-blue-600">3</span>x + 5</div>
                   <div className="text-slate-500 text-xs mt-2">Derivative (Slope):</div>
                   <div>dy/dx = 3 <span className="text-slate-400">(The constant 'm')</span></div>
              </div>
            </div>

             {/* Example 3: Loss Function */}
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-700 mb-4">3. The Loss Derivative (L = ½(y - t)²)</h4>
              <p className="text-sm text-slate-600 mb-4">
                 This is the specific gradient we calculate at the very end of the chain (dL/dy).
                 We use the Chain Rule: Outer derivative × Inner derivative.
              </p>
              <div className="bg-white p-4 rounded border border-slate-200 shadow-sm font-mono text-sm space-y-2">
                   <div className="flex items-center gap-2">
                      <span className="bg-blue-100 px-2 rounded text-blue-700">Outer: u²</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                      <span>2u (times ½) = u</span>
                   </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-green-100 px-2 rounded text-green-700">Inner: y - t</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                      <span>1</span>
                   </div>
                   <div className="border-t pt-2 mt-2 font-bold text-red-600">
                      Result: dL/dy = (y - t) * 1 = y - t
                   </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// --- Tab 1: Introduction / Concept ---

const ChainRuleIntro = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-blue-600" />
          What is the Chain Rule?
        </h2>
        
        <div className="prose text-slate-600 mb-8 leading-relaxed">
          <p className="mb-4">
            At its heart, <strong>Backpropagation</strong> is just a fancy name for the <strong>Chain Rule</strong> from calculus. 
            It tells us how to calculate the derivative of a composite function.
          </p>
          <p className="mb-4">
            In deep learning, we want to know: <em className="text-blue-600 font-medium">"If I nudge this weight slightly, how does the error change?"</em>
            Because the error is calculated through many layers of math, we can't calculate this directly. We have to go step-by-step backwards.
          </p>
        </div>

        {/* Analogy Section */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
          <h3 className="font-bold text-slate-700 mb-6 text-center uppercase tracking-wide text-sm">The "Relative Influence" Analogy</h3>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center mb-6">
              {/* Alice */}
              <div className="flex flex-col items-center relative group">
                  <div className="w-20 h-20 bg-blue-100 border-4 border-white shadow-lg rounded-full flex items-center justify-center text-3xl mb-3 z-10">🏃‍♀️</div>
                  <div className="font-bold text-slate-800">Alice</div>
                  <div className="text-xs text-slate-500 bg-white px-2 py-1 rounded mt-1 border">Running Speed</div>
              </div>
              
              <div className="flex-1 flex flex-col items-center">
                 <span className="text-xs font-bold text-slate-400 mb-1">2x faster than</span>
                 <ArrowRight className="text-slate-300 w-8 h-8" />
              </div>
              
              {/* Bob */}
               <div className="flex flex-col items-center relative group">
                  <div className="w-20 h-20 bg-green-100 border-4 border-white shadow-lg rounded-full flex items-center justify-center text-3xl mb-3 z-10">🚶‍♂️</div>
                  <div className="font-bold text-slate-800">Bob</div>
                  <div className="text-xs text-slate-500 bg-white px-2 py-1 rounded mt-1 border">Walking Speed</div>
              </div>

              <div className="flex-1 flex flex-col items-center">
                 <span className="text-xs font-bold text-slate-400 mb-1">3x faster than</span>
                 <ArrowRight className="text-slate-300 w-8 h-8" />
              </div>

              {/* Charlie */}
               <div className="flex flex-col items-center relative group">
                  <div className="w-20 h-20 bg-orange-100 border-4 border-white shadow-lg rounded-full flex items-center justify-center text-3xl mb-3 z-10">🐢</div>
                  <div className="font-bold text-slate-800">Charlie</div>
                  <div className="text-xs text-slate-500 bg-white px-2 py-1 rounded mt-1 border">Crawling Speed</div>
              </div>
          </div>

          <div className="text-center bg-white p-5 rounded-lg border border-slate-200 shadow-sm max-w-lg mx-auto">
               <p className="text-slate-600 mb-3 text-sm">
                  How much faster is Alice than Charlie?
               </p>
               <div className="flex items-center justify-center gap-2 font-mono text-lg md:text-xl text-slate-700 flex-wrap">
                  <span>Rate(A/C)</span>
                  <span>=</span>
                  <span className="bg-blue-50 px-2 rounded text-blue-700">Rate(A/B)</span>
                  <span>×</span>
                  <span className="bg-green-50 px-2 rounded text-green-700">Rate(B/C)</span>
               </div>
               <div className="mt-3 font-bold text-2xl text-indigo-600">
                  2 × 3 = 6x Speed
               </div>
          </div>
        </div>

        {/* Math Section */}
        <div>
          <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            Formal Definition
          </h3>
          <div className="bg-slate-900 text-slate-200 p-6 rounded-xl font-mono text-sm shadow-inner">
              <p className="mb-4 text-slate-400">// If we calculate y from u, and u from x:</p>
              <div className="flex flex-col gap-2 mb-6 pl-4 border-l-2 border-slate-700">
                 <div>y = f(u)</div>
                 <div>u = g(x)</div>
              </div>
              <p className="mb-4 text-slate-400">// The derivative of y with respect to x is:</p>
              <div className="text-lg md:text-2xl text-center bg-slate-800/50 py-6 rounded-lg border border-slate-700">
                  <span className="text-yellow-400">dy/dx</span> 
                  <span className="mx-3 text-slate-500">=</span>
                  <span className="text-pink-400">dy/du</span> 
                  <span className="mx-2 text-slate-400">·</span> 
                  <span className="text-blue-400">du/dx</span>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Tab 3: Simple Chain Rule (Interactive) ---

const SimpleChain = () => {
  const [inputs, setInputs] = useState({ x: 2, w: 3, b: 1 });
  const [target, setTarget] = useState(10);
  const [step, setStep] = useState(0);
  const [learningRate, setLearningRate] = useState(0.01);

  // Forward Pass
  const h = inputs.x * inputs.w;
  const y_pred = h + inputs.b;
  const loss = 0.5 * Math.pow(target - y_pred, 2);

  // Backward Pass (Gradients)
  // dL/dy = (y - target)
  const dL_dy = y_pred - target;
  
  // dy/db = 1 -> dL/db = dL/dy * 1
  const dL_db = dL_dy * 1;
  
  // dy/dh = 1 -> dL/dh = dL/dy * 1
  const dL_dh = dL_dy * 1;
  
  // dh/dw = x -> dL/dw = dL/dh * x
  const dL_dw = dL_dh * inputs.x;
  
  // dh/dx = w -> dL/dx = dL/dh * w
  const dL_dx = dL_dh * inputs.w;

  const handleUpdate = () => {
    setInputs({
      x: inputs.x, // Input usually doesn't change in training
      w: inputs.w - learningRate * dL_dw,
      b: inputs.b - learningRate * dL_db
    });
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-blue-500" />
          The Computational Graph
        </h3>
        <p className="text-slate-600 mb-6">
          Now let's apply the chain rule to a simple equation: <code className="bg-slate-100 px-1 rounded">y = (x * w) + b</code>.
          <br/>
          Adjust the inputs to see how the error (Loss) flows backward to update the weights.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 my-12 text-sm md:text-base">
          
          {/* Input X */}
          <div className="relative group">
            <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center font-mono font-bold z-10 relative">
              x={fmt(inputs.x)}
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500">Input</div>
            {step >= 3 && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-100 text-red-800 px-2 py-1 rounded text-xs animate-bounce">
                dL/dx={fmt(dL_dx)}
              </div>
            )}
          </div>

          {/* Edge W */}
          <div className="flex-1 h-1 bg-slate-300 relative min-w-[100px]">
             <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-center">
               <span className="text-xs font-bold text-slate-500">Weight (w)</span>
               <div className="font-mono bg-white px-1 border border-slate-200 rounded text-blue-600 cursor-pointer hover:bg-blue-50">
                 {fmt(inputs.w)}
               </div>
               {step >= 3 && (
                 <div className="text-red-600 text-xs font-bold mt-1">grad: {fmt(dL_dw)}</div>
               )}
             </div>
             <ArrowRight className="absolute -right-2 -top-2 text-slate-300" />
          </div>

          {/* Node H (Multiplication) */}
          <div className="relative">
            <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center font-mono font-bold z-10 relative transition-colors duration-500 ${step >= 1 ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-slate-100 border-slate-300'}`}>
              *
            </div>
             <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500">h={fmt(h)}</div>
             {step >= 2 && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                dL/dh={fmt(dL_dh)}
              </div>
            )}
          </div>

           {/* Edge B */}
           <div className="flex-1 h-1 bg-slate-300 relative min-w-[100px]">
             <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-center">
               <span className="text-xs font-bold text-slate-500">Bias (b)</span>
               <div className="font-mono bg-white px-1 border border-slate-200 rounded text-green-600">
                 {fmt(inputs.b)}
               </div>
                {step >= 2 && (
                 <div className="text-red-600 text-xs font-bold mt-1">grad: {fmt(dL_db)}</div>
               )}
             </div>
             <ArrowRight className="absolute -right-2 -top-2 text-slate-300" />
          </div>

          {/* Node Y (Addition) */}
          <div className="relative">
            <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center font-mono font-bold z-10 relative transition-colors duration-500 ${step >= 1 ? 'bg-green-50 border-green-500 text-green-700' : 'bg-slate-100 border-slate-300'}`}>
              +
            </div>
             <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500">y={fmt(y_pred)}</div>
              {step >= 1 && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                dL/dy={fmt(dL_dy)}
              </div>
            )}
          </div>

          {/* Loss */}
          <div className="flex-1 h-1 bg-slate-300 relative min-w-[60px]">
             <ArrowRight className="absolute -right-2 -top-2 text-slate-300" />
          </div>

           <div className="relative">
            <div className={`w-20 h-20 rounded-lg border-2 flex flex-col items-center justify-center font-mono font-bold z-10 relative transition-colors duration-500 ${loss < 0.1 ? 'bg-emerald-100 border-emerald-500' : 'bg-orange-50 border-orange-400'}`}>
              <span className="text-xs text-slate-500 mb-1">Loss</span>
              {fmt(loss)}
            </div>
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 w-max">Target: {target}</div>
          </div>

        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 p-4 rounded-lg">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500">Input (x)</label>
              <input 
                type="number" 
                value={inputs.x} 
                onChange={(e) => setInputs({...inputs, x: parseFloat(e.target.value) || 0})} 
                className="w-20 p-1 border rounded text-center"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-bold text-slate-500">Target</label>
              <input 
                type="number" 
                value={target} 
                onChange={(e) => setTarget(parseFloat(e.target.value) || 0)} 
                className="w-20 p-1 border rounded text-center"
              />
            </div>
          </div>

          <div className="flex gap-2">
             <button 
              onClick={() => setStep(0)} 
              className={`px-4 py-2 rounded font-bold text-sm ${step === 0 ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border hover:bg-slate-50'}`}
            >
              1. Reset
            </button>
            <button 
              onClick={() => setStep(1)} 
              className={`px-4 py-2 rounded font-bold text-sm ${step === 1 ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border hover:bg-slate-50'}`}
            >
              2. Forward
            </button>
            <button 
              onClick={() => setStep(2)} 
              className={`px-4 py-2 rounded font-bold text-sm ${step === 2 ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border hover:bg-slate-50'}`}
              disabled={step < 1}
            >
              3. Backward Y
            </button>
            <button 
              onClick={() => setStep(3)} 
              className={`px-4 py-2 rounded font-bold text-sm ${step === 3 ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border hover:bg-slate-50'}`}
              disabled={step < 2}
            >
              4. Backward X
            </button>
            <button 
              onClick={handleUpdate} 
              className="px-4 py-2 rounded font-bold text-sm bg-green-600 text-white hover:bg-green-700 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={step < 3}
            >
              Update Weights
            </button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-slate-900 text-slate-300 rounded-lg font-mono text-sm overflow-x-auto">
          <div className="mb-2 text-green-400 font-bold">// Mathematical Derivation</div>
          
          {step >= 0 && (
             <div className="mb-4">
                <div className="text-slate-500 mb-1 text-xs uppercase tracking-wider font-bold">Forward Pass</div>
                <div>h = x · w = {fmt(inputs.x)} · {fmt(inputs.w)} = {fmt(h)}</div>
                <div>y = h + b = {fmt(h)} + {fmt(inputs.b)} = {fmt(y_pred)}</div>
                <div className="mt-1 text-yellow-200">Loss = ½(y - t)² = 0.5 · ({fmt(y_pred)} - {target})² = {fmt(loss)}</div>
             </div>
          )}

          {step >= 2 && (
            <>
              <div className="mt-4 text-blue-300 font-bold border-b border-blue-800 pb-1 mb-2 uppercase text-xs tracking-wider">Step 1: Output Gradients</div>
              
              <div className="mb-3">
                 <div className="text-white font-bold mb-1">1. Derivative of Loss w.r.t Output (y)</div>
                 <div className="pl-4 text-slate-400 text-xs mb-1">∂L/∂y = ∂(½(y-t)²)/∂y = (y - t)</div>
                 <div className="pl-4">→ {fmt(y_pred)} - {target} = <span className="text-red-400 font-bold">{fmt(dL_dy)}</span></div>
              </div>

              <div>
                 <div className="text-white font-bold mb-1">2. Gradient for Bias (b)</div>
                 <div className="pl-4 text-slate-400 text-xs mb-1">∂y/∂b = ∂(h + b)/∂b = 1 (Local Gradient)</div>
                 <div className="pl-4 text-slate-400 text-xs mb-1">∂L/∂b = ∂L/∂y · ∂y/∂b (Chain Rule)</div>
                 <div className="pl-4">→ {fmt(dL_dy)} · 1 = <span className="text-red-400 font-bold">{fmt(dL_db)}</span></div>
              </div>
            </>
          )}
          
          {step >= 3 && (
            <>
              <div className="mt-6 text-blue-300 font-bold border-b border-blue-800 pb-1 mb-2 uppercase text-xs tracking-wider">Step 2: Input Gradients</div>
              
              <div className="mb-3">
                 <div className="text-white font-bold mb-1">3. Gradient for Hidden Node (h)</div>
                 <div className="pl-4 text-slate-400 text-xs mb-1">∂y/∂h = ∂(h + b)/∂h = 1 (Local Gradient)</div>
                 <div className="pl-4">→ ∂L/∂h = {fmt(dL_dy)} · 1 = <span className="text-red-400 font-bold">{fmt(dL_dh)}</span></div>
              </div>

              <div>
                 <div className="text-white font-bold mb-1">4. Gradient for Weight (w)</div>
                 <div className="pl-4 text-slate-400 text-xs mb-1">∂h/∂w = ∂(x · w)/∂w = x = {fmt(inputs.x)} (Local Gradient)</div>
                 <div className="pl-4 text-slate-400 text-xs mb-1">∂L/∂w = ∂L/∂h · ∂h/∂w</div>
                 <div className="pl-4 mb-2">→ {fmt(dL_dh)} · {fmt(inputs.x)} = <span className="text-red-400 font-bold">{fmt(dL_dw)}</span></div>
              </div>

              <div className="mt-6 text-green-400 font-bold border-b border-green-800 pb-1 mb-2 uppercase text-xs tracking-wider">Step 3: Parameter Update</div>
              <div className="text-slate-300 text-xs mb-1">w_new = w - (learning_rate · ∂L/∂w)</div>
              <div>→ {fmt(inputs.w)} - ({learningRate} · {fmt(dL_dw)}) = <strong className="text-green-400 text-lg">{fmt(inputs.w - learningRate * dL_dw)}</strong></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};


// --- Tab 4: Neural Network (MLP) ---

const MLPVisualizer = () => {
  const [isTraining, setIsTraining] = useState(false);
  const [epoch, setEpoch] = useState(0);
  
  // Simple 2-2-1 Network state
  const [weights, setWeights] = useState({
    w1: [[0.5, -0.5], [0.5, -0.5]], // 2 inputs -> 2 hidden
    b1: [0, 0],
    w2: [0.5, -0.5], // 2 hidden -> 1 output
    b2: 0
  });
  
  // Current sample being visualized
  const inputs = [1, 0]; 
  const target = 1;
  
  // Forward pass calculation for visualization
  const h1_pre = [
    inputs[0]*weights.w1[0][0] + inputs[1]*weights.w1[1][0] + weights.b1[0],
    inputs[0]*weights.w1[0][1] + inputs[1]*weights.w1[1][1] + weights.b1[1]
  ];
  const h1 = h1_pre.map(v => Math.max(0, v)); // ReLU
  
  const out_pre = h1[0]*weights.w2[0] + h1[1]*weights.w2[1] + weights.b2;
  const out = 1 / (1 + Math.exp(-out_pre)); // Sigmoid
  
  const error = out - target;

  // Animation loop mock
  useEffect(() => {
    let interval;
    if (isTraining) {
      interval = setInterval(() => {
        setEpoch(e => e + 1);
        // Mock "Learning" by nudging weights randomly towards a better state visually
        setWeights(prev => ({
          w1: prev.w1.map(row => row.map(w => w + (Math.random() - 0.5) * 0.1)),
          b1: prev.b1.map(b => b + (Math.random() - 0.5) * 0.1),
          w2: prev.w2.map(w => w + (Math.random() - 0.5) * 0.1),
          b2: prev.b2 + (Math.random() - 0.5) * 0.1
        }));
      }, 200);
    }
    return () => clearInterval(interval);
  }, [isTraining]);

  const Node = ({ val, label, isInput, isOutput }) => {
    // Color based on value
    const intensity = Math.min(1, Math.abs(val));
    const colorClass = val > 0 ? `rgba(16, 185, 129, ${0.2 + intensity * 0.8})` : `rgba(239, 68, 68, ${0.2 + intensity * 0.8})`;
    
    return (
      <div className="flex flex-col items-center z-10">
        <div 
          className="w-12 h-12 rounded-full border-2 border-slate-400 flex items-center justify-center text-xs font-bold shadow-sm transition-colors duration-300"
          style={{ backgroundColor: colorClass, color: intensity > 0.5 ? 'white' : 'black' }}
        >
          {fmt(val)}
        </div>
        <span className="text-xs text-slate-500 mt-1 font-mono">{label}</span>
      </div>
    );
  };

  return (
    <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Network className="w-5 h-5 text-purple-500" />
            Multi-Layer Perceptron
          </h3>
          <p className="text-sm text-slate-600 max-w-md mt-2">
            Visualizing a Forward Pass (prediction) and Backward Pass (learning).
            Green connections are positive weights, Red are negative.
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-slate-700 font-mono">{fmt(out)}</div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">Prediction</div>
          <div className="text-xs font-mono text-red-500 mt-1">Error: {fmt(error)}</div>
        </div>
      </div>

      <div className="relative h-64 flex justify-between items-center px-8 max-w-2xl mx-auto">
        
        {/* Input Layer */}
        <div className="flex flex-col gap-12 h-full justify-center relative">
          {inputs.map((v, i) => (
             <Node key={`in-${i}`} val={v} label={`x${i}`} isInput />
          ))}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400 uppercase">Input</div>
        </div>

        {/* Connections 1 */}
        <div className="flex-1 h-full relative mx-4">
           {/* Just visual lines for demo */}
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                {/* Lines from Input 0 */}
                <line x1="0" y1="33%" x2="100%" y2="33%" stroke={weights.w1[0][0] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[0][0])*4} opacity="0.4" />
                <line x1="0" y1="33%" x2="100%" y2="66%" stroke={weights.w1[0][1] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[0][1])*4} opacity="0.4" />
                
                 {/* Lines from Input 1 */}
                <line x1="0" y1="66%" x2="100%" y2="33%" stroke={weights.w1[1][0] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[1][0])*4} opacity="0.4" />
                <line x1="0" y1="66%" x2="100%" y2="66%" stroke={weights.w1[1][1] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[1][1])*4} opacity="0.4" />
                
                {/* Animated Gradient Packet (Fake) */}
                {isTraining && (
                  <circle r="4" fill="yellow" filter="drop-shadow(0 0 2px orange)">
                    <animateMotion dur="1s" repeatCount="indefinite" path="M 300,80 L 0,80" />
                  </circle>
                )}
            </svg>
        </div>

        {/* Hidden Layer */}
        <div className="flex flex-col gap-12 h-full justify-center relative">
           {h1.map((v, i) => (
             <Node key={`h-${i}`} val={v} label={`h${i}`} />
          ))}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400 uppercase">Hidden</div>
        </div>

        {/* Connections 2 */}
        <div className="flex-1 h-full relative mx-4">
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <line x1="0" y1="33%" x2="100%" y2="50%" stroke={weights.w2[0] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w2[0])*4} opacity="0.6" />
                <line x1="0" y1="66%" x2="100%" y2="50%" stroke={weights.w2[1] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w2[1])*4} opacity="0.6" />
                 {isTraining && (
                  <circle r="4" fill="yellow" filter="drop-shadow(0 0 2px orange)">
                    <animateMotion dur="1s" repeatCount="indefinite" path="M 300,100 L 0,120" />
                  </circle>
                )}
            </svg>
        </div>

        {/* Output Layer */}
        <div className="flex flex-col gap-8 h-full justify-center relative">
           <Node val={out} label="y_pred" isOutput />
           <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400 uppercase">Output</div>
        </div>

      </div>

      <div className="flex justify-center mt-8 gap-4">
        <button 
          onClick={() => setIsTraining(!isTraining)}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${isTraining ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-500/30'}`}
        >
          {isTraining ? (
             <>
               <div className="w-3 h-3 bg-white rounded-sm animate-spin" /> Stop Training
             </>
          ) : (
             <>
               <Play className="w-4 h-4 fill-current" /> Start Backprop
             </>
          )}
        </button>
      </div>
      
      <div className="text-center mt-4 text-xs text-slate-400">
        Epoch: {epoch}
      </div>
    </div>
  );
};


// --- Tab 5: Transformer Visualization ---

const TransformerBackprop = () => {
  const [hoverPath, setHoverPath] = useState(null);

  // Styles for the paths
  const pathBase = "transition-all duration-500 stroke-2";
  const pathActive = "stroke-yellow-400 stroke-[3px] filter drop-shadow(0 0 4px gold)";
  const pathInactive = "stroke-slate-200";

  return (
    <div className="bg-slate-900 text-white p-8 rounded-xl shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"></div>
      
      <div className="mb-8">
        <h3 className="text-xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
          <Zap className="w-5 h-5 text-purple-400" />
          Backprop in Attention
        </h3>
        <p className="text-slate-400 text-sm max-w-xl mt-2">
           In a Transformer, gradients flow from the Output backwards. 
           Hover over the components to see how the error signal distributes back to the Query, Key, and Value matrices.
        </p>
      </div>

      <div className="relative h-[400px] w-full max-w-3xl mx-auto select-none">
        
        {/* SVG Connections Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
           <defs>
             <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
               <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
             </marker>
             <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#a855f7" />
             </linearGradient>
           </defs>

           {/* Paths from Input to QKV */}
           <path d="M 50,200 C 100,200 100,100 150,100" fill="none" className={hoverPath === 'Q' ? pathActive : "stroke-slate-600"} markerEnd="url(#arrowhead)"/>
           <path d="M 50,200 C 100,200 100,200 150,200" fill="none" className={hoverPath === 'K' ? pathActive : "stroke-slate-600"} markerEnd="url(#arrowhead)"/>
           <path d="M 50,200 C 100,200 100,300 150,300" fill="none" className={hoverPath === 'V' ? pathActive : "stroke-slate-600"} markerEnd="url(#arrowhead)"/>

           {/* Paths from QKV to Operations */}
           <path d="M 250,100 L 320,130" fill="none" className={hoverPath === 'Q' ? pathActive : "stroke-slate-600"} /> {/* Q -> MatMul */}
           <path d="M 250,200 L 320,170" fill="none" className={hoverPath === 'K' ? pathActive : "stroke-slate-600"} /> {/* K -> MatMul */}
           
           <path d="M 380,150 L 450,150" fill="none" className={hoverPath === 'ATTN' ? pathActive : "stroke-slate-600"} /> {/* MatMul -> Softmax */}
           <path d="M 550,150 L 600,200" fill="none" className={hoverPath === 'ATTN' ? pathActive : "stroke-slate-600"} /> {/* Softmax -> Final Mul */}
           
           <path d="M 250,300 L 600,220" fill="none" className={hoverPath === 'V' ? pathActive : "stroke-slate-600"} /> {/* V -> Final Mul */}

           <path d="M 660,210 L 750,210" fill="none" className={hoverPath === 'OUT' ? pathActive : "stroke-slate-600"} markerEnd="url(#arrowhead)" /> {/* Final -> Out */}

        </svg>

        {/* Components Layer */}
        
        {/* Input Embedding */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-slate-800 border border-slate-600 rounded flex items-center justify-center text-xs font-bold text-slate-300 z-10">
          Input Emb
        </div>

        {/* Q K V Matrices */}
        <div 
           className="absolute left-[150px] top-[70px] w-24 h-12 bg-red-900/30 border border-red-500/50 rounded flex items-center justify-center text-xs font-bold text-red-300 cursor-pointer hover:bg-red-900/50 transition-colors"
           onMouseEnter={() => setHoverPath('Q')}
           onMouseLeave={() => setHoverPath(null)}
        >
          W_Query
        </div>
        <div 
           className="absolute left-[150px] top-[170px] w-24 h-12 bg-green-900/30 border border-green-500/50 rounded flex items-center justify-center text-xs font-bold text-green-300 cursor-pointer hover:bg-green-900/50 transition-colors"
           onMouseEnter={() => setHoverPath('K')}
           onMouseLeave={() => setHoverPath(null)}
        >
          W_Key
        </div>
        <div 
           className="absolute left-[150px] top-[270px] w-24 h-12 bg-blue-900/30 border border-blue-500/50 rounded flex items-center justify-center text-xs font-bold text-blue-300 cursor-pointer hover:bg-blue-900/50 transition-colors"
           onMouseEnter={() => setHoverPath('V')}
           onMouseLeave={() => setHoverPath(null)}
        >
          W_Value
        </div>

        {/* Operations */}
        <div className="absolute left-[320px] top-[120px] w-16 h-16 rounded-full bg-slate-800 border border-slate-600 flex flex-col items-center justify-center text-[10px] text-slate-400 z-10">
           <div className="font-bold text-white text-lg">×</div>
           MatMul
        </div>

        <div className="absolute left-[450px] top-[120px] w-24 h-16 bg-slate-800 border border-slate-600 rounded flex flex-col items-center justify-center text-xs text-slate-300 z-10">
           <span className="font-bold text-pink-400">Softmax</span>
           <span className="text-[10px] opacity-50">Scale & Mask</span>
        </div>

        <div className="absolute left-[600px] top-[180px] w-16 h-16 rounded-full bg-slate-800 border border-slate-600 flex flex-col items-center justify-center text-[10px] text-slate-400 z-10">
           <div className="font-bold text-white text-lg">×</div>
           MatMul
        </div>

        {/* Output */}
        <div 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex flex-col items-center justify-center text-white shadow-lg cursor-pointer hover:scale-105 transition-transform"
           onMouseEnter={() => setHoverPath('OUT')}
           onMouseLeave={() => setHoverPath(null)}
        >
          <div className="text-xs opacity-75">Context</div>
          <div className="font-bold">Vector</div>
        </div>

        {/* Explanation Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-slate-800/90 backdrop-blur p-4 text-xs text-slate-300 border-t border-slate-700">
           {hoverPath === 'Q' && "Gradient flows through the attention scores to update how the model asks questions (Query)."}
           {hoverPath === 'K' && "Gradient flows to update how the model advertises information (Keys)."}
           {hoverPath === 'V' && "Gradient flows DIRECTLY from the output to the Value matrix, making it the primary carrier of content information."}
           {hoverPath === 'OUT' && "The error signal starts here (dL/dOutput) and propagates backward through the entire graph."}
           {!hoverPath && "Hover over the blocks to see the gradient pathway."}
        </div>

      </div>
    </div>
  );
};


// --- Main App Shell ---

export default function App() {
  const [activeTab, setActiveTab] = useState('math');

  const tabs = [
    { id: 'math', label: '1. Math Primer', icon: Grid },
    { id: 'intro', label: '2. Concept', icon: BookOpen },
    { id: 'simple', label: '3. Interactive Chain', icon: Calculator },
    { id: 'mlp', label: '4. Neural Network', icon: Network },
    { id: 'transformer', label: '5. Transformer', icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans selection:bg-blue-200">
      
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">Backprop<span className="text-blue-600">Vis</span></h1>
          </div>
          
          <nav className="hidden md:flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                    activeTab === tab.id 
                      ? 'bg-slate-100 text-blue-700' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Mobile Nav */}
        <div className="md:hidden mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
           {tabs.map((tab) => (
              <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap flex-shrink-0 ${
                    activeTab === tab.id 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
           ))}
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'intro' && <ChainRuleIntro />}
          {activeTab === 'math' && <MatrixMathGuide />}
          {activeTab === 'simple' && <SimpleChain />}
          {activeTab === 'mlp' && <MLPVisualizer />}
          {activeTab === 'transformer' && <TransformerBackprop />}
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100 flex gap-4 items-start">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-blue-800 mb-1">Why is this important?</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              Backpropagation is the engine of modern AI. It allows models to learn from their mistakes by calculating exactly how much each parameter (weight) contributed to the error. Whether it's a simple regression, a deep neural net, or a massive LLM like GPT-4, the underlying mechanism is simply the chain rule of calculus applied at scale.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}