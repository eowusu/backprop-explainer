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
    <div className="matrix-math-guide">
      <div className="sections-container">
        {sections.map(sec => (
          <button 
            key={sec.id}
            onClick={() => {
              setActiveSection(sec.id);
              setHoveredRow(null);
              setHoveredCol(null);
            }}
            className={activeSection === sec.id ? 'active' : ''}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* --- Section 1: Dot Product --- */}
      {activeSection === 'dot' && (
        <div className="card">
          <h3>The Dot Product (Inner Product)</h3>
          <p>
            The fundamental operation. It measures similarity or alignment.
            <br />
            <strong>Rule:</strong> Zip matching teeth together. Multiply pairs, then sum.
          </p>

          {/* Calculation Visualization */}
          <div className="calculation-visualization">
            <div className="calculation-step">
              <div className="vector">
                {v1.map((val, i) => (
                   <div key={i} className="vector-element blue">
                     {val}
                   </div>
                ))}
              </div>
              <div className="operator">·</div>
              <div className="vector">
                {v2.map((val, i) => (
                   <div key={i} className="vector-element green">
                     {val}
                   </div>
                ))}
              </div>
              <div className="operator">=</div>
              <div className="calculation-breakdown">
                 {v1.map((val, i) => (
                    <div key={i} className="calculation-line">
                      <span className="blue-text">{val}</span>
                      <span>×</span>
                      <span className="green-text">{v2[i]}</span>
                      <span>=</span>
                      <span>{val * v2[i]}</span>
                    </div>
                 ))}
              </div>
            </div>
            <div className="sum-total">
               <span>Sum:</span>
               <span>4 + 10 + 18</span>
               <span>=</span>
               <span className="sum-result">32</span>
            </div>
          </div>

          {/* Similarity Visualization */}
          <div className="similarity-visualization">
            <h4>
              <Brain style={{width: '1.25rem', height: '1.25rem'}} />
              Geometric Intuition: Similarity
            </h4>
            <p>
              If we normalize vectors, the Dot Product tells us the <strong>cosine similarity</strong>.
            </p>
            
            <div className="similarity-grid">
              
              {/* Aligned */}
              <div className="similarity-card">
                 <div className="similarity-chart">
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
                 <div className="similarity-label green-text">Aligned</div>
                 <div className="similarity-value">Dot Product &gt; 0</div>
                 <div className="similarity-interpretation">"Similar"</div>
              </div>

              {/* Orthogonal */}
              <div className="similarity-card">
                 <div className="similarity-chart">
                    <svg width="80" height="80" viewBox="0 0 100 100">
                       <line x1="10" y1="90" x2="90" y2="90" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead-g)" />
                       <line x1="10" y1="90" x2="10" y2="10" stroke="#2563eb" strokeWidth="3" strokeDasharray="4" markerEnd="url(#arrowhead-b)" />
                       <rect x="10" y="80" width="10" height="10" fill="none" stroke="#94a3b8" />
                    </svg>
                 </div>
                 <div className="similarity-label">Orthogonal</div>
                 <div className="similarity-value">Dot Product = 0</div>
                 <div className="similarity-interpretation">"Unrelated"</div>
              </div>

              {/* Opposing */}
              <div className="similarity-card">
                 <div className="similarity-chart">
                    <svg width="80" height="80" viewBox="0 0 100 100">
                       <line x1="50" y1="50" x2="90" y2="10" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead-g)" />
                       <line x1="50" y1="50" x2="10" y2="90" stroke="#2563eb" strokeWidth="3" strokeDasharray="4" markerEnd="url(#arrowhead-b)" />
                    </svg>
                 </div>
                 <div className="similarity-label red-text">Opposing</div>
                 <div className="similarity-value">Dot Product &lt; 0</div>
                 <div className="similarity-interpretation">"Opposite"</div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* --- Section 2: Matrix-Vector --- */}
      {activeSection === 'matvec' && (
        <div className="card">
           <h3>Matrix-Vector Multiplication</h3>
           <p>
             Used in <strong>Forward Pass</strong> (<em>Ax</em>). 
             <br />
             <strong>Analogy:</strong> "The Row-Bot". Matrix <strong>Rows</strong> attack the Vector.
           </p>

           <div className="matrix-vector-visualization">
              
              {/* Matrix A */}
              <div className="matrix-container">
                 <div className="matrix">
                    {matA.map((row, i) => (
                       <div 
                          key={i} 
                          className={`matrix-row ${hoveredRow === i ? 'active' : ''}`}
                          onMouseEnter={() => setHoveredRow(i)}
                          onMouseLeave={() => setHoveredRow(null)}
                       >
                          {row.map((val, j) => (
                             <div key={j} className="matrix-element">
                               {val}
                             </div>
                          ))}
                       </div>
                    ))}
                 </div>
                 <div className="matrix-label">Matrix (2x2)</div>
              </div>

              <div className="operator">×</div>

              {/* Vector B */}
              <div className="matrix-container">
                  <div className="vector-container green">
                    {vecB.map((val, i) => (
                        <div key={i} className="vector-element green">
                           {val}
                        </div>
                    ))}
                  </div>
                  <div className="matrix-label">Vector (2x1)</div>
              </div>

              <div className="operator">=</div>

              {/* Result */}
              <div className="matrix-container">
                 <div className="result-vector">
                    {matA.map((row, i) => {
                       // Calculate dot product
                       const res = row[0]*vecB[0] + row[1]*vecB[1];
                       const highlight = hoveredRow === i;
                       return (
                          <div 
                            key={i} 
                            className={`result-element ${highlight ? 'active' : ''}`}
                          >
                             {highlight ? (
                               <span className="calculation-line small">{row[0]}×{vecB[0]} + {row[1]}×{vecB[1]} = <strong>{res}</strong></span>
                             ) : (
                               <span>{res}</span>
                             )}
                          </div>
                       )
                    })}
                 </div>
                 <div className="matrix-label">Vector (2x1)</div>
              </div>

           </div>
        </div>
      )}

      {/* --- Section 3: Vector-Matrix --- */}
      {activeSection === 'vecmat' && (
        <div className="card">
           <h3>Vector-Matrix Multiplication</h3>
           <p>
             Used in <strong>Backward Pass</strong> (<em>xA</em>).
             <br />
             <strong>Analogy:</strong> "The Column-ist". The Vector interviews every <strong>Column</strong>.
           </p>

           <div className="matrix-vector-visualization">
              
              {/* Row Vector */}
              <div className="matrix-container">
                  <div className="vector-container blue horizontal">
                    {rowVec.map((val, i) => (
                        <div key={i} className="vector-element blue">
                           {val}
                        </div>
                    ))}
                  </div>
                  <div className="matrix-label">Row Vector (1x2)</div>
              </div>

              <div className="operator">×</div>

              {/* Matrix */}
              <div className="matrix-container">
                 <div className="matrix horizontal">
                    {[0, 1].map((colIdx) => (
                       <div 
                          key={colIdx} 
                          className={`matrix-col ${hoveredCol === colIdx ? 'active' : ''}`}
                          onMouseEnter={() => setHoveredCol(colIdx)}
                          onMouseLeave={() => setHoveredCol(null)}
                       >
                          {matVM.map((row, rowIdx) => (
                             <div key={rowIdx} className="matrix-element">
                               {row[colIdx]}
                             </div>
                          ))}
                       </div>
                    ))}
                 </div>
                 <div className="matrix-label">Matrix (2x2)</div>
              </div>

              <div className="operator">=</div>

              {/* Result */}
              <div className="matrix-container">
                 <div className="result-vector horizontal">
                    {[0, 1].map((i) => {
                       // Calculate dot product of rowVec and col i of Matrix
                       const res = rowVec[0]*matVM[0][i] + rowVec[1]*matVM[1][i];
                       const highlight = hoveredCol === i;
                       return (
                          <div 
                            key={i} 
                            className={`result-element wide ${highlight ? 'active' : ''}`}
                          >
                             {highlight ? (
                               <span className="calculation-line small">{rowVec[0]}×{matVM[0][i]} + ... = {res}</span>
                             ) : (
                               <span>{res}</span>
                             )}
                          </div>
                       )
                    })}
                 </div>
                 <div className="matrix-label">Row Vector (1x2)</div>
              </div>

           </div>
        </div>
      )}

       {/* --- Section 4: Outer Product --- */}
       {activeSection === 'outer' && (
        <div className="card">
           <h3>The Outer Product</h3>
           <p>
             Crucial for <strong>Weight Updates</strong>. Creates a matrix from two vectors.
             <br />
             <strong>Analogy:</strong> "The Skyscraper". Tall meets Wide makes a Grid.
             <br/>
             <code>Matrix[i][j] = Col[i] * Row[j]</code>
           </p>

           <div className="matrix-vector-visualization">
              
              {/* Col Vector */}
              <div className="matrix-container">
                  <div className="vector-container blue">
                    {colVec.map((val, i) => (
                       <div 
                        key={i} 
                        className={`vector-element blue ${hoveredRow === i ? 'active' : ''}`}
                        onMouseEnter={() => setHoveredRow(i)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                           {val}
                        </div>
                    ))}
                  </div>
                  <div className="matrix-label">Col (2x1)</div>
              </div>

              <div className="operator">×</div>

              {/* Row Vector */}
              <div className="matrix-container">
                 <div className="vector-container green horizontal">
                    {rowVecOut.map((val, i) => (
                       <div 
                        key={i} 
                        className={`vector-element green ${hoveredCol === i ? 'active' : ''}`}
                        onMouseEnter={() => setHoveredCol(i)}
                        onMouseLeave={() => setHoveredCol(null)}
                      >
                          {val}
                       </div>
                    ))}
                 </div>
                 <div className="matrix-label">Row (1x3)</div>
              </div>

              <div className="operator">=</div>

              {/* Result Matrix */}
              <div className="matrix-container">
                  <div className="result-matrix">
                      {colVec.map((rVal, i) => (
                         <div key={i} className="result-matrix-row">
                            {rowVecOut.map((cVal, j) => {
                               const isActive = hoveredRow === i || hoveredCol === j;
                               const isTarget = hoveredRow === i && hoveredCol === j;
                               return (
                                  <div 
                                    key={j}
                                    className={`result-matrix-element ${isTarget ? 'target' : isActive ? 'active' : ''}`}
                                    onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j);}}
                                    onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null);}}
                                  >
                                     {rVal * cVal}
                                  </div>
                               )
                            })}
                         </div>
                      ))}
                  </div>
                  <div className="matrix-label">Matrix (2x3)</div>
              </div>

           </div>
        </div>
      )}

      {/* --- Section 5: Matrix-Matrix --- */}
      {activeSection === 'matmat' && (
        <div className="card">
           <h3>Matrix-Matrix Multiplication</h3>
           <p>
             <strong>Analogy:</strong> "Run & Dive". Run along the Row, Dive down the Column.
           </p>

           {/* Dimensions Checker */}
           <div className="dimensions-checker">
              <div className="dimensions-checker-grid">
                 <span className="dim-box">
                   2 × <span className="dim-highlight">3</span>
                 </span>
                 <span className="dim-operator">·</span>
                 <span className="dim-box">
                   <span className="dim-highlight">3</span> × 2
                 </span>
                 <ArrowRight style={{width: '1.25rem', height: '1.25rem', color: '#94a3b8'}} />
                 <span className="dim-box result">
                   2 × 2
                 </span>
              </div>
              <div className="dim-match">
                 <Check style={{width: '1rem', height: '1rem'}} />
                 Inner dimensions match.
              </div>
           </div>

            {/* The Domino Rule Visualizer */}
            <div className="domino-rule">
               <div className="domino-icon">🀄</div>
               <div>
                  <div className="domino-title">The "Domino Rule"</div>
                  <div className="domino-text">
                     Just like dominoes, the touching numbers must match to connect.
                  </div>
                  <div className="domino-formula">
                     (Row × <span className="domino-highlight">Col</span>) • (<span className="domino-highlight">Row</span> × Col)
                  </div>
               </div>
            </div>

           <div className="matrix-vector-visualization">
               
               {/* Matrix C (Rows) */}
               <div className="matrix-container">
                  <div className="matrix">
                      {matC.map((row, i) => (
                         <div key={i} className={`matrix-row small ${hoveredRow === i ? 'active' : ''}`}>
                            {row.map((val, j) => (
                               <div key={j} className="matrix-element small">
                                  {val}
                               </div>
                            ))}
                         </div>
                      ))}
                  </div>
                  <div className="matrix-label">2x3 Matrix</div>
               </div>

               <div className="operator">×</div>

               {/* Matrix D (Cols) */}
               <div className="matrix-container">
                  <div className="matrix horizontal">
                      {[0, 1].map((colIndex) => (
                         <div key={colIndex} className={`matrix-col small ${hoveredCol === colIndex ? 'active' : ''}`}>
                            {matD.map((row, rowIndex) => (
                               <div key={rowIndex} className="matrix-element small">
                                  {row[colIndex]}
                               </div>
                            ))}
                         </div>
                      ))}
                  </div>
                  <div className="matrix-label">3x2 Matrix</div>
               </div>

               <div className="operator">=</div>

               {/* Result Matrix */}
               <div className="matrix-container">
                  <div className="result-matrix">
                      {[0, 1].map((i) => (
                         <div key={i} className="result-matrix-row">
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
                                     className={`result-matrix-element large ${isActive ? 'target' : ''}`}
                                  >
                                     {val}
                                  </button>
                               )
                            })}
                         </div>
                      ))}
                  </div>
                  <div className="matrix-label">2x2 Result</div>
               </div>

           </div>

           {hoveredRow !== null && hoveredCol !== null && (
              <div className="calculation-details">
                 <div className="calculation-details-title">Calculating Element [{hoveredRow}, {hoveredCol}]</div>
                 <div className="calculation-details-body">
                    <span className="dim-operator">(</span>
                    <span className="blue-text">{matC[hoveredRow][0]}</span>×<span className="green-text">{matD[0][hoveredCol]}</span>
                    <span className="dim-operator">) + (</span>
                    <span className="blue-text">{matC[hoveredRow][1]}</span>×<span className="green-text">{matD[1][hoveredCol]}</span>
                    <span className="dim-operator">) + (</span>
                    <span className="blue-text">{matC[hoveredRow][2]}</span>×<span className="green-text">{matD[2][hoveredCol]}</span>
                    <span className="dim-operator">) = </span>
                    <span className="sum-result">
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
        <div className="card">
           <h3>The Transpose (A<sup>T</sup>)</h3>
           <p>
             <strong>Flipping the Matrix.</strong> Rows become Columns, Columns become Rows.
             <br />
             Crucial for backprop: "Sending the signal back where it came from."
           </p>

           <div className="matrix-vector-visualization">
             
             <div className="transpose-container">
               <div className="transpose-label">Original A (2x3)</div>
               <div className="matrix-display">
                  {matT.map((row, i) => (
                     <div key={i} className="matrix-row small">
                        {row.map((val, j) => (
                           <div key={j} className={`matrix-element small ${hoveredRow === i ? 'active' : ''}`}
                                onMouseEnter={() => setHoveredRow(i)} onMouseLeave={() => setHoveredRow(null)}>
                              {val}
                           </div>
                        ))}
                     </div>
                  ))}
               </div>
             </div>

             <ArrowRight style={{width: '2rem', height: '2rem', color: '#cbd5e1'}} />

             <div className="transpose-container">
               <div className="transpose-label">Transpose A<sup>T</sup> (3x2)</div>
               <div className="matrix-display horizontal">
                   {matT[0].map((_, colIndex) => (
                      <div key={colIndex} className={`matrix-col small ${hoveredRow === colIndex ? 'active' : ''}`}>
                         {matT.map((row, rowIndex) => (
                            <div key={rowIndex} className={`matrix-element small ${hoveredRow === rowIndex ? 'active' : ''}`}>
                              {row[colIndex]}
                            </div>
                         ))}
                      </div>
                   ))}
               </div>
             </div>

           </div>
           
           <div className="transpose-explanation">
              Hover over the <strong>Rows</strong> on the left to see them become <strong>Columns</strong> on the right.
           </div>
        </div>
      )}

      {/* --- Section 7: Element-wise --- */}
      {activeSection === 'element' && (
        <div className="card">
           <h3>Element-wise (Hadamard) Product</h3>
           <p>
             <strong>Simply multiplying matching cells.</strong> 
             <br />
             Denoted as A ⊙ B. Used for activation functions (e.g., ReLU'(x) * grad).
             <br/>
             <span className="warning-text">⚠️ Not the same as Matrix Multiplication!</span>
           </p>

           <div className="matrix-vector-visualization">
             
             {/* Matrix 1 */}
             <div className="matrix-display">
                 {matE1.map((row, i) => (
                    <div key={i} className="matrix-row small">
                       {row.map((val, j) => (
                          <div key={j} className={`matrix-element small blue ${hoveredRow === i && hoveredCol === j ? 'active' : ''}`}
                               onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j)}} onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null)}}>
                             {val}
                          </div>
                       ))}
                    </div>
                 ))}
             </div>

             <div className="operator">⊙</div>

             {/* Matrix 2 */}
             <div className="matrix-display">
                 {matE2.map((row, i) => (
                    <div key={i} className="matrix-row small">
                       {row.map((val, j) => (
                          <div key={j} className={`matrix-element small green ${hoveredRow === i && hoveredCol === j ? 'active' : ''}`}
                               onMouseEnter={() => {setHoveredRow(i); setHoveredCol(j)}} onMouseLeave={() => {setHoveredRow(null); setHoveredCol(null)}}>
                             {val}
                          </div>
                       ))}
                    </div>
                 ))}
             </div>

             <div className="operator">=</div>

             {/* Result */}
             <div className="matrix-display">
                 {matE1.map((row, i) => (
                    <div key={i} className="matrix-row small">
                       {row.map((val, j) => {
                          const res = val * matE2[i][j];
                          return (
                            <div key={j} className={`matrix-element small purple ${hoveredRow === i && hoveredCol === j ? 'active' : ''}`}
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
        <div className="card">
           <h3>Gradient Rules (Backprop Cheatsheet)</h3>
           <p>
             Think of these operations as "Gates" that control how the gradient flows backward.
             <br/>
             <span className="subtitle">Incoming Gradient (∂L/∂y) is shown in <span className="red-text">Red</span>.</span>
           </p>

           <div className="gradient-rules-grid">
              
              {/* Plus Gate */}
              <div className="gradient-rule-card">
                  <div className="gradient-rule-title"><Plus style={{width: '1rem', height: '1rem'}} /> The Distributor</div>
                  <div className="gate-viz">
                     <div className="gate-viz-row">
                        <div className="gate-viz-grad-in">
                           <div className="red-text">1.0</div>
                           <div className="grad-arrow red"></div>
                        </div>
                        <div className="gate-viz-grad-in">
                           <div className="red-text">1.0</div>
                           <div className="grad-arrow red"></div>
                        </div>
                     </div>
                     <div className="gate-icon blue">+</div>
                     <div className="gate-viz-row">
                           <div className="grad-arrow red"></div>
                           <div className="red-text">Gradient = 1.0</div>
                     </div>
                  </div>
                  <div className="rule-explanation">
                     <strong>Rule:</strong> The gradient passes to <strong>both</strong> inputs equally.
                  </div>
              </div>

              {/* Multiply Gate */}
              <div className="gradient-rule-card">
                  <div className="gradient-rule-title"><X style={{width: '1rem', height: '1rem'}} /> The Switcheroo</div>
                  <div className="gate-viz">
                     <div className="gate-viz-row">
                        <div className="gate-viz-grad-in">
                           <span className="gate-viz-label">x=3</span>
                           <div className="red-text">2.0</div>
                           <div className="grad-arrow red"></div>
                        </div>
                        <div className="gate-viz-grad-in">
                           <span className="gate-viz-label">y=2</span>
                           <div className="red-text">3.0</div>
                           <div className="grad-arrow red"></div>
                        </div>
                     </div>
                     <div className="gate-icon purple">×</div>
                     <div className="gate-viz-row">
                           <div className="grad-arrow red"></div>
                           <div className="red-text">Gradient = 1.0</div>
                     </div>
                  </div>
                   <div className="rule-explanation">
                     <strong>Rule:</strong> Gradient for X is Y. Gradient for Y is X. (Scaled by incoming grad).
                  </div>
              </div>

              {/* Max Gate */}
              <div className="gradient-rule-card">
                  <div className="gradient-rule-title"><Split style={{width: '1rem', height: '1rem'}} /> The Router (ReLU)</div>
                   <div className="gate-viz">
                     <div className="gate-viz-row">
                        <div className="gate-viz-grad-in">
                           <span className="gate-viz-label">x=5</span>
                           <div className="red-text">1.0</div>
                           <div className="grad-arrow red"></div>
                        </div>
                        <div className="gate-viz-grad-in inactive">
                           <span className="gate-viz-label">y=1</span>
                           <div>0.0</div>
                           <div className="grad-arrow"></div>
                        </div>
                     </div>
                     <div className="gate-icon green">MAX</div>
                     <div className="gate-viz-row">
                           <div className="grad-arrow red"></div>
                           <div className="red-text">Gradient = 1.0</div>
                     </div>
                  </div>
                   <div className="rule-explanation">
                     <strong>Rule:</strong> Full gradient goes to the winner. Losers get 0.
                  </div>
              </div>

           </div>
        </div>
      )}

      {/* --- Section 9: Calculus 101 --- */}
      {activeSection === 'calculus' && (
        <div className="card">
          <h3>
            <TrendingUp style={{width: '1.25rem', height: '1.25rem', color: '#2563eb'}} />
            Calculus 101: The Derivative
          </h3>
          <p>
            The "Gradient" is just the slope of the function at a specific point.
            <br/>
            <strong>Key Rule:</strong> Use the Power Rule: <code>f(x) = xⁿ → f'(x) = n·xⁿ⁻¹</code>
          </p>

          <div className="calculus-section">
            
            {/* Example 1: Power Rule */}
            <div className="calculus-example">
              <h4>1. The Power Rule (y = x²)</h4>
              <div className="calculus-power-rule">
                <div className="calculus-slider">
                   <label>Adjust X: <strong>{calcX}</strong></label>
                   <input 
                      type="range" min="-4" max="4" step="0.5" 
                      value={calcX} onChange={(e) => setCalcX(Number(e.target.value))}
                   />
                </div>
                <div className="calculus-result">
                   <div>Function: <span className="blue-text">y = x²</span></div>
                   <div>Value: y = {calcX}² = <strong>{Math.pow(calcX, 2)}</strong></div>
                   <div className="calculus-derivative">
                      <div>Derivative (Slope):</div>
                      <div>dy/dx = 2x = 2({calcX}) = <strong className="red-text">{2 * calcX}</strong></div>
                   </div>
                </div>
              </div>
            </div>

            {/* Example 2: Linear Rule */}
            <div className="calculus-example">
              <h4>2. The Linear Rule (y = mx + b)</h4>
              <p>
                For a line like <code>y = 3x + 5</code>, the slope is constant. It doesn't matter what x is!
              </p>
              <div className="calculus-result">
                   <div>Function: y = <span className="blue-text">3</span>x + 5</div>
                   <div className="calculus-derivative">
                      <div>Derivative (Slope):</div>
                      <div>dy/dx = 3 <span>(The constant 'm')</span></div>
                   </div>
              </div>
            </div>

             {/* Example 3: Loss Function */}
             <div className="calculus-example">
              <h4>3. The Loss Derivative (L = ½(y - t)²)</h4>
              <p>
                 This is the specific gradient we calculate at the very end of the chain (dL/dy).
                 We use the Chain Rule: Outer derivative × Inner derivative.
              </p>
              <div className="calculus-result chain-rule">
                   <div className="chain-rule-step">
                      <span className="chain-rule-part blue">Outer: u²</span>
                      <ArrowRight style={{width: '1rem', height: '1rem', color: '#94a3b8'}} />
                      <span>2u (times ½) = u</span>
                   </div>
                    <div className="chain-rule-step">
                      <span className="chain-rule-part green">Inner: y - t</span>
                      <ArrowRight style={{width: '1rem', height: '1rem', color: '#94a3b8'}} />
                      <span>1</span>
                   </div>
                   <div className="calculus-derivative red-text">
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
    <div className="intro-container">
      <div className="card">
        <h2 className="intro-title">
          <BookOpen style={{width: '1.5rem', height: '1.5rem', color: '#2563eb'}} />
          What is the Chain Rule?
        </h2>
        
        <div className="prose">
          <p>
            At its heart, <strong>Backpropagation</strong> is just a fancy name for the <strong>Chain Rule</strong> from calculus. 
            It tells us how to calculate the derivative of a composite function.
          </p>
          <p>
            In deep learning, we want to know: <em>"If I nudge this weight slightly, how does the error change?"</em>
            Because the error is calculated through many layers of math, we can't calculate this directly. We have to go step-by-step backwards.
          </p>
        </div>

        {/* Analogy Section */}
        <div className="analogy-section">
          <h3 className="analogy-title">The "Relative Influence" Analogy</h3>
          
          <div className="analogy-grid">
              {/* Alice */}
              <div className="analogy-person">
                  <div className="analogy-avatar blue">🏃‍♀️</div>
                  <div className="analogy-name">Alice</div>
                  <div className="analogy-label">Running Speed</div>
              </div>
              
              <div className="analogy-arrow">
                 <span>2x faster than</span>
                 <ArrowRight style={{color: '#d1d5db', width: '2rem', height: '2rem'}} />
              </div>
              
              {/* Bob */}
               <div className="analogy-person">
                  <div className="analogy-avatar green">🚶‍♂️</div>
                  <div className="analogy-name">Bob</div>
                  <div className="analogy-label">Walking Speed</div>
              </div>

              <div className="analogy-arrow">
                 <span>3x faster than</span>
                 <ArrowRight style={{color: '#d1d5db', width: '2rem', height: '2rem'}} />
              </div>

              {/* Charlie */}
               <div className="analogy-person">
                  <div className="analogy-avatar orange">🐢</div>
                  <div className="analogy-name">Charlie</div>
                  <div className="analogy-label">Crawling Speed</div>
              </div>
          </div>

          <div className="analogy-result">
               <p>
                  How much faster is Alice than Charlie?
               </p>
               <div className="analogy-formula">
                  <span>Rate(A/C)</span>
                  <span>=</span>
                  <span className="analogy-formula-part blue">Rate(A/B)</span>
                  <span>×</span>
                  <span className="analogy-formula-part green">Rate(B/C)</span>
               </div>
               <div className="analogy-total">
                  2 × 3 = 6x Speed
               </div>
          </div>
        </div>

        {/* Math Section */}
        <div>
          <h3 className="math-title">
            <Calculator style={{width: '1rem', height: '1rem'}} />
            Formal Definition
          </h3>
          <div className="math-definition">
              <p>// If we calculate y from u, and u from x:</p>
              <div className="math-vars">
                 <div>y = f(u)</div>
                 <div>u = g(x)</div>
              </div>
              <p>// The derivative of y with respect to x is:</p>
              <div className="math-formula">
                  <span className="yellow-text">dy/dx</span> 
                  <span className="dim-operator">=</span>
                  <span className="pink-text">dy/du</span> 
                  <span className="dim-operator">·</span> 
                  <span className="blue-text">du/dx</span>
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
    <div className="simple-chain-container">
      <div className="card">
        <h3 className="simple-chain-title">
          <Calculator style={{width: '1.25rem', height: '1.25rem', color: '#2563eb'}} />
          The Computational Graph
        </h3>
        <p>
          Now let's apply the chain rule to a simple equation: <code>y = (x * w) + b</code>.
          <br/>
          Adjust the inputs to see how the error (Loss) flows backward to update the weights.
        </p>

        <div className="computational-graph">
          
          {/* Input X */}
          <div className="graph-node-container">
            <div className="graph-node">
              x={fmt(inputs.x)}
            </div>
            <div className="graph-node-label">Input</div>
            {step >= 3 && (
              <div className="grad-badge bounce">
                dL/dx={fmt(dL_dx)}
              </div>
            )}
          </div>

          {/* Edge W */}
          <div className="graph-edge">
             <div className="graph-edge-label">
               <span>Weight (w)</span>
               <div className="graph-edge-value blue">
                 {fmt(inputs.w)}
               </div>
               {step >= 3 && (
                 <div className="grad-value">grad: {fmt(dL_dw)}</div>
               )}
             </div>
             <ArrowRight style={{color: '#cbd5e1'}} />
          </div>

          {/* Node H (Multiplication) */}
          <div className="graph-node-container">
            <div className={`graph-node op ${step >= 1 ? 'active blue' : ''}`}>
              *
            </div>
             <div className="graph-node-label">h={fmt(h)}</div>
             {step >= 2 && (
              <div className="grad-badge">
                dL/dh={fmt(dL_dh)}
              </div>
            )}
          </div>

           {/* Edge B */}
           <div className="graph-edge">
             <div className="graph-edge-label">
               <span>Bias (b)</span>
               <div className="graph-edge-value green">
                 {fmt(inputs.b)}
               </div>
                {step >= 2 && (
                 <div className="grad-value">grad: {fmt(dL_db)}</div>
               )}
             </div>
             <ArrowRight style={{color: '#cbd5e1'}} />
          </div>

          {/* Node Y (Addition) */}
          <div className="graph-node-container">
            <div className={`graph-node op ${step >= 1 ? 'active green' : ''}`}>
              +
            </div>
             <div className="graph-node-label">y={fmt(y_pred)}</div>
              {step >= 1 && (
              <div className="grad-badge">
                dL/dy={fmt(dL_dy)}
              </div>
            )}
          </div>

          {/* Loss */}
          <div className="graph-edge">
             <ArrowRight style={{color: '#cbd5e1'}} />
          </div>

           <div className="graph-node-container">
            <div className={`graph-node loss ${loss < 0.1 ? 'good' : 'bad'}`}>
              <span>Loss</span>
              {fmt(loss)}
            </div>
             <div className="graph-node-label small">Target: {target}</div>
          </div>

        </div>

        {/* Controls */}
        <div className="controls-container">
          <div className="controls-inputs">
            <div>
              <label>Input (x)</label>
              <input 
                type="number" 
                value={inputs.x} 
                onChange={(e) => setInputs({...inputs, x: parseFloat(e.target.value) || 0})} 
              />
            </div>
            <div>
              <label>Target</label>
              <input 
                type="number" 
                value={target} 
                onChange={(e) => setTarget(parseFloat(e.target.value) || 0)} 
              />
            </div>
          </div>

          <div className="controls-steps">
             <button 
              onClick={() => setStep(0)} 
              className={step === 0 ? 'active' : ''}
            >
              1. Reset
            </button>
            <button 
              onClick={() => setStep(1)} 
              className={step === 1 ? 'active' : ''}
            >
              2. Forward
            </button>
            <button 
              onClick={() => setStep(2)} 
              className={step === 2 ? 'active' : ''}
              disabled={step < 1}
            >
              3. Backward Y
            </button>
            <button 
              onClick={() => setStep(3)} 
              className={step === 3 ? 'active' : ''}
              disabled={step < 2}
            >
              4. Backward X
            </button>
            <button 
              onClick={handleUpdate} 
              className="update-btn"
              disabled={step < 3}
            >
              Update Weights
            </button>
          </div>
        </div>

        <div className="math-derivation">
          <div className="derivation-title">// Mathematical Derivation</div>
          
          {step >= 0 && (
             <div className="derivation-step">
                <div className="derivation-step-title">Forward Pass</div>
                <div>h = x · w = {fmt(inputs.x)} · {fmt(inputs.w)} = {fmt(h)}</div>
                <div>y = h + b = {fmt(h)} + {fmt(inputs.b)} = {fmt(y_pred)}</div>
                <div className="loss-calc">Loss = ½(y - t)² = 0.5 · ({fmt(y_pred)} - {target})² = {fmt(loss)}</div>
             </div>
          )}

          {step >= 2 && (
            <>
              <div className="derivation-step-title blue">Step 1: Output Gradients</div>
              
              <div className="derivation-calc">
                 <div className="derivation-calc-title">1. Derivative of Loss w.r.t Output (y)</div>
                 <div className="derivation-formula">∂L/∂y = ∂(½(y-t)²)/∂y = (y - t)</div>
                 <div className="derivation-result">→ {fmt(y_pred)} - {target} = <span className="red-text">{fmt(dL_dy)}</span></div>
              </div>

              <div className="derivation-calc">
                 <div className="derivation-calc-title">2. Gradient for Bias (b)</div>
                 <div className="derivation-formula">∂y/∂b = ∂(h + b)/∂b = 1 (Local Gradient)</div>
                 <div className="derivation-formula">∂L/∂b = ∂L/∂y · ∂y/∂b (Chain Rule)</div>
                 <div className="derivation-result">→ {fmt(dL_dy)} · 1 = <span className="red-text">{fmt(dL_db)}</span></div>
              </div>
            </>
          )}
          
          {step >= 3 && (
            <>
              <div className="derivation-step-title blue">Step 2: Input Gradients</div>
              
              <div className="derivation-calc">
                 <div className="derivation-calc-title">3. Gradient for Hidden Node (h)</div>
                 <div className="derivation-formula">∂y/∂h = ∂(h + b)/∂h = 1 (Local Gradient)</div>
                 <div className="derivation-result">→ ∂L/∂h = {fmt(dL_dy)} · 1 = <span className="red-text">{fmt(dL_dh)}</span></div>
              </div>

              <div className="derivation-calc">
                 <div className="derivation-calc-title">4. Gradient for Weight (w)</div>
                 <div className="derivation-formula">∂h/∂w = ∂(x · w)/∂w = x = {fmt(inputs.x)} (Local Gradient)</div>
                 <div className="derivation-formula">∂L/∂w = ∂L/∂h · ∂h/∂w</div>
                 <div className="derivation-result">→ {fmt(dL_dh)} · {fmt(inputs.x)} = <span className="red-text">{fmt(dL_dw)}</span></div>
              </div>

              <div className="derivation-step-title green">Step 3: Parameter Update</div>
              <div className="derivation-formula">w_new = w - (learning_rate · ∂L/∂w)</div>
              <div className="derivation-result">→ {fmt(inputs.w)} - ({learningRate} · {fmt(dL_dw)}) = <strong className="green-text large">{fmt(inputs.w - learningRate * dL_dw)}</strong></div>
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
      <div className="mlp-node-container">
        <div 
          className="mlp-node"
          style={{ backgroundColor: colorClass, color: intensity > 0.5 ? 'white' : 'black' }}
        >
          {fmt(val)}
        </div>
        <span className="mlp-node-label">{label}</span>
      </div>
    );
  };

  return (
    <div className="mlp-visualizer">
      <div className="mlp-header">
        <div>
          <h3 className="mlp-title">
            <Network style={{width: '1.25rem', height: '1.25rem', color: '#9333ea'}} />
            Multi-Layer Perceptron
          </h3>
          <p className="mlp-subtitle">
            Visualizing a Forward Pass (prediction) and Backward Pass (learning).
            Green connections are positive weights, Red are negative.
          </p>
        </div>
        <div className="mlp-prediction">
          <div className="mlp-prediction-value">{fmt(out)}</div>
          <div className="mlp-prediction-label">Prediction</div>
          <div className="mlp-prediction-error">Error: {fmt(error)}</div>
        </div>
      </div>

      <div className="mlp-graph">
        
        {/* Input Layer */}
        <div className="mlp-layer">
          {inputs.map((v, i) => (
             <Node key={`in-${i}`} val={v} label={`x${i}`} isInput />
          ))}
          <div className="mlp-layer-label">Input</div>
        </div>

        {/* Connections 1 */}
        <div className="mlp-connections">
           {/* Just visual lines for demo */}
            <svg className="mlp-svg">
                {/* Lines from Input 0 */}
                <line x1="0" y1="33%" x2="100%" y2="33%" stroke={weights.w1[0][0] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[0][0])*4} opacity="0.4" />
                <line x1="0" y1="33%" x2="100%" y2="66%" stroke={weights.w1[0][1] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[0][1])*4} opacity="0.4" />
                
                 {/* Lines from Input 1 */}
                <line x1="0" y1="66%" x2="100%" y2="33%" stroke={weights.w1[1][0] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[1][0])*4} opacity="0.4" />
                <line x1="0" y1="66%" x2="100%" y2="66%" stroke={weights.w1[1][1] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w1[1][1])*4} opacity="0.4" />
                
                {/* Animated Gradient Packet (Fake) */}
                {isTraining && (
                  <circle r="4" fill="yellow" filter="url(#glow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path="M 300,80 L 0,80" />
                  </circle>
                )}
            </svg>
        </div>

        {/* Hidden Layer */}
        <div className="mlp-layer">
           {h1.map((v, i) => (
             <Node key={`h-${i}`} val={v} label={`h${i}`} />
          ))}
          <div className="mlp-layer-label">Hidden</div>
        </div>

        {/* Connections 2 */}
        <div className="mlp-connections">
            <svg className="mlp-svg">
                <line x1="0" y1="33%" x2="100%" y2="50%" stroke={weights.w2[0] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w2[0])*4} opacity="0.6" />
                <line x1="0" y1="66%" x2="100%" y2="50%" stroke={weights.w2[1] > 0 ? "#10b981" : "#ef4444"} strokeWidth={Math.abs(weights.w2[1])*4} opacity="0.6" />
                 {isTraining && (
                  <circle r="4" fill="yellow" filter="url(#glow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path="M 300,100 L 0,120" />
                  </circle>
                )}
            </svg>
        </div>

        {/* Output Layer */}
        <div className="mlp-layer">
           <Node val={out} label="y_pred" isOutput />
           <div className="mlp-layer-label">Output</div>
        </div>

      </div>

      <div className="mlp-controls">
        <button 
          onClick={() => setIsTraining(!isTraining)}
          className={`mlp-button ${isTraining ? 'stop' : 'start'}`}
        >
          {isTraining ? (
             <>
               <div className="spinner" /> Stop Training
             </>
          ) : (
             <>
               <Play style={{width: '1rem', height: '1rem', fill: 'currentColor'}} /> Start Backprop
             </>
          )}
        </button>
      </div>
      
      <div className="mlp-epoch">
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
    <div className="transformer-visualizer">
      <div className="transformer-header-bar"></div>
      
      <div className="transformer-header">
        <h3 className="transformer-title">
          <Zap style={{width: '1.25rem', height: '1.25rem'}} />
          Backprop in Attention
        </h3>
        <p>
           In a Transformer, gradients flow from the Output backwards. 
           Hover over the components to see how the error signal distributes back to the Query, Key, and Value matrices.
        </p>
      </div>

      <div className="transformer-graph">
        
        {/* SVG Connections Layer */}
        <svg className="transformer-svg">
           <defs>
             <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
               <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
             </marker>
             <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
             </filter>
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
        <div className="graph-component" style={{left: 0, top: '50%', transform: 'translateY(-50%)'}}>
          Input Emb
        </div>

        {/* Q K V Matrices */}
        <div 
           className="graph-component qkv-matrix red"
           style={{left: '150px', top: '70px'}}
           onMouseEnter={() => setHoverPath('Q')}
           onMouseLeave={() => setHoverPath(null)}
        >
          W_Query
        </div>
        <div 
           className="graph-component qkv-matrix green"
           style={{left: '150px', top: '170px'}}
           onMouseEnter={() => setHoverPath('K')}
           onMouseLeave={() => setHoverPath(null)}
        >
          W_Key
        </div>
        <div 
           className="graph-component qkv-matrix blue"
           style={{left: '150px', top: '270px'}}
           onMouseEnter={() => setHoverPath('V')}
           onMouseLeave={() => setHoverPath(null)}
        >
          W_Value
        </div>

        {/* Operations */}
        <div className="graph-component op-node" style={{left: '320px', top: '120px'}}>
           <div className="op-symbol">×</div>
           MatMul
        </div>

        <div className="graph-component op-node wide" style={{left: '450px', top: '120px'}}>
           <span className="op-label pink">Softmax</span>
           <span className="op-sublabel">Scale & Mask</span>
        </div>

        <div className="graph-component op-node" style={{left: '600px', top: '180px'}}>
           <div className="op-symbol">×</div>
           MatMul
        </div>

        {/* Output */}
        <div 
          className="graph-component output-node"
          style={{right: 0, top: '50%', transform: 'translateY(-50%)'}}
           onMouseEnter={() => setHoverPath('OUT')}
           onMouseLeave={() => setHoverPath(null)}
        >
          <div className="output-label">Context</div>
          <div className="output-value">Vector</div>
        </div>

        {/* Explanation Overlay */}
        <div className="transformer-explanation">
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
    <div id="app-container">
      
      <header>
        <div className="header-content">
          <div className="header-title">
            <div className="header-logo">
              <RotateCcw style={{width: '1.25rem', height: '1.25rem'}} />
            </div>
            <h1 className="header-text">Backprop<span>Vis</span></h1>
          </div>
          
          <nav className="desktop-nav">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={activeTab === tab.id ? 'active' : ''}
                >
                  <Icon style={{width: '1rem', height: '1rem'}} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        
        {/* Mobile Nav */}
        <div className="mobile-nav">
           {tabs.map((tab) => (
              <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={activeTab === tab.id ? 'active' : ''}
                >
                  {tab.label}
                </button>
           ))}
        </div>

        <div className="content-container">
          {activeTab === 'intro' && <ChainRuleIntro />}
          {activeTab === 'math' && <MatrixMathGuide />}
          {activeTab === 'simple' && <SimpleChain />}
          {activeTab === 'mlp' && <MLPVisualizer />}
          {activeTab === 'transformer' && <TransformerBackprop />}
        </div>

        <div className="info-box">
          <Info style={{width: '1.5rem', height: '1.5rem', flexShrink: 0, marginTop: '0.25rem'}} />
          <div>
            <h4 className="info-box-title">Why is this important?</h4>
            <p className="info-box-text">
              Backpropagation is the engine of modern AI. It allows models to learn from their mistakes by calculating exactly how much each parameter (weight) contributed to the error. Whether it's a simple regression, a deep neural net, or a massive LLM like GPT-4, the underlying mechanism is simply the chain rule of calculus applied at scale.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}