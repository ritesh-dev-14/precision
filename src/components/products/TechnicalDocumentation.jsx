import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TechnicalDocumentation({
  products,
  selectedProductId,
  onSelectProduct,
  tungstenCarbideGrades
}) {
  const activeProduct = products.find(p => (p.id || p.key) === selectedProductId);
  const [activeTab, setActiveTab] = useState('SPECIFICATIONS');
  const hasTungstenGrades =
    activeProduct?.id === 'tungsten-carbide-roll-rings' &&
    Array.isArray(tungstenCarbideGrades) &&
    tungstenCarbideGrades.length > 0;

  // Dynamically derive available tabs based on real data on active product
  const availableTabs = React.useMemo(() => {
    const tabs = [];
    if (activeProduct?.specifications) tabs.push('SPECIFICATIONS');
    if (hasTungstenGrades || activeProduct?.chemicalComposition?.length) {
      tabs.push(
        hasTungstenGrades ? 'TUNGSTEN CARBIDE GRADES' : 'COMPOSITION DATA',
      );
    }
    if (activeProduct?.dimensions) tabs.push('DIMENSIONS');
    if (activeProduct?.applications) tabs.push('APPLICATIONS');
    return tabs;
  }, [activeProduct, hasTungstenGrades]);
  
  const currentTab = availableTabs.includes(activeTab)
    ? activeTab
    : availableTabs[0];

  const compositionLabels = {
    grade: 'Grade',
    wc: 'Tungsten carbide (WC), %',
    binder: 'Binder, %',
    density: 'Density, g/cm³',
    hra: 'Hardness, HRA',
    trs: 'TRS, N/mm²',
  };

  if (!activeProduct) return null;

  return (
    <section id="technical-documentation" className="products-documentation py-16 lg:py-24 px-6 lg:px-16 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-xs font-mono font-bold text-[#006699] uppercase tracking-widest bg-cyan-50 px-3.5 py-1.5 rounded-full border border-cyan-200 inline-block mb-3 shadow-sm">
            Technical Reference
          </span>
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight uppercase text-slate-900">
            Technical Documentation
          </h2>
        </div>

        {/* Product System Selector Buttons */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto scrollbar-none gap-2 pb-1">
          {products.map((p, idx) => {
            const pid = p.id || p.key || idx;
            const isSelected = activeProduct && (activeProduct.id || activeProduct.key || idx) === pid;
            return (
              <button
                key={pid}
                onClick={() => onSelectProduct(pid)}
                type="button"
                aria-pressed={isSelected}
                aria-controls="product-detail-content"
                className={`py-3 px-5 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-all rounded-t-xl cursor-pointer ${
                  isSelected
                    ? "border-b-2 border-[#006699] text-[#006699] bg-white shadow-sm"
                    : "border-b-2 border-transparent text-[#176B96] hover:text-[#0B3554] hover:bg-slate-100/60"
                }`}
              >
                0{idx + 1} {p.name}
              </button>
            );
          })}
        </div>

        {/* Detail Specs Card Wrapper */}
        {availableTabs.length > 0 ? (
        <div id="product-detail-content" className="products-documentation__panel bg-white border border-slate-200 p-6 lg:p-8 rounded-2xl shadow-sm">
          {/* Sub-Tabs */}
          <div className="flex gap-2 border-b border-slate-200 pb-4 mb-6 overflow-x-auto">
            {availableTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                type="button"
                aria-pressed={currentTab === tab}
                aria-controls="product-detail-content"
                className={`text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 transition-all rounded-xl cursor-pointer ${
                  currentTab === tab
                    ? "bg-[#006699] text-white shadow-sm"
                    : "bg-slate-100 text-[#176B96] border border-slate-200 hover:bg-slate-200 hover:text-[#0B3554]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB CONTENT RENDERING */}

          {/* 1. Specifications Tab */}
          {currentTab === 'SPECIFICATIONS' && activeProduct.specifications && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 text-slate-900">
                    <th className="py-3.5 px-5 uppercase font-bold">Parameter</th>
                    <th className="py-3.5 px-5 uppercase font-bold">Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {Object.entries(activeProduct.specifications).map(([key, val], idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-5 font-bold capitalize text-slate-900">{key.replace(/([A-Z])/g, ' $1')}</td>
                      <td className="py-3.5 px-5 text-[#176B96] font-medium">{Array.isArray(val) ? val.join(', ') : String(val)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 2. Chemical Composition / Tungsten Grades Tab */}
          {(currentTab === 'TUNGSTEN CARBIDE GRADES' ||
            currentTab === 'COMPOSITION DATA') && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              {hasTungstenGrades ? (
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 text-slate-900">
                      <th className="py-3.5 px-5 uppercase font-bold">Grade</th>
                      <th className="py-3.5 px-5 uppercase font-bold">Tungsten carbide (WC)</th>
                      <th className="py-3.5 px-5 uppercase font-bold">Binder</th>
                      <th className="py-3.5 px-5 uppercase font-bold">Density (g/cm³)</th>
                      <th className="py-3.5 px-5 uppercase font-bold">Hardness</th>
                      <th className="py-3.5 px-5 uppercase font-bold">TRS (N/mm²)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-800">
                    {tungstenCarbideGrades.map((g) => (
                      <tr key={g.grade} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-5 font-bold text-[#006699]">{g.grade}</td>
                        <td className="py-3.5 px-5 text-[#176B96] font-medium">{g.wc || '-'}</td>
                        <td className="py-3.5 px-5 text-[#176B96] font-medium">{g.binder || g.composition || '-'}</td>
                        <td className="py-3.5 px-5 text-[#176B96] font-medium">{g.density || '-'}</td>
                        <td className="py-3.5 px-5 text-[#176B96] font-medium">{g.hardness || '-'}</td>
                        <td className="py-3.5 px-5 text-[#176B96] font-medium">{g.trs || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : Array.isArray(activeProduct.chemicalComposition) ? (
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 text-slate-900">
                      {Object.keys(activeProduct.chemicalComposition[0] || {}).map((key) => (
                        <th key={key} className="py-3.5 px-5 uppercase font-bold">
                          {compositionLabels[key] || key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-800">
                    {activeProduct.chemicalComposition.map((composition, idx) => (
                      <tr key={composition.grade || idx} className="hover:bg-slate-50 transition-colors">
                        {Object.values(composition).map((value, valueIndex) => (
                          <td key={valueIndex} className="py-3.5 px-5 text-[#176B96] font-medium">{String(value)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : activeProduct.chemicalComposition &&
                typeof activeProduct.chemicalComposition === 'object' ? (
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 text-slate-900">
                      <th className="py-3.5 px-5 uppercase font-bold">Element</th>
                      <th className="py-3.5 px-5 uppercase font-bold">Percentage Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-800">
                    {Object.entries(activeProduct.chemicalComposition).map(([elem, range]) => (
                      <tr key={elem} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-5 font-bold text-slate-900">{elem}</td>
                        <td className="py-3.5 px-5 text-[#176B96] font-medium">{String(range)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </div>
          )}

          {/* 3. Dimensions Tab */}
          {currentTab === 'DIMENSIONS' && activeProduct.dimensions && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 text-slate-900">
                    <th className="py-3.5 px-5 uppercase font-bold">Dimension Vector</th>
                    <th className="py-3.5 px-5 uppercase font-bold">Range / Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {Object.entries(activeProduct.dimensions).map(([k, v], idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-slate-900 capitalize">{k.replace(/([A-Z])/g, ' $1')}</td>
                      <td className="py-3.5 px-5 text-[#176B96] font-medium">{Array.isArray(v) ? v.join(' × ') : String(v)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 4. Applications Tab */}
          {currentTab === 'APPLICATIONS' && activeProduct.applications && (
            <div className="space-y-3 font-sans text-xs text-[#176B96]">
              {Array.isArray(activeProduct.applications) ? (
                <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 overflow-hidden">
                  {activeProduct.applications.map((app, idx) => (
                    <li key={idx} className="py-3.5 px-5 font-mono text-slate-900 flex items-center gap-3 bg-white hover:bg-slate-50 transition-colors">
                      <span className="text-[#006699] font-bold">0{idx + 1}.</span>
                      <span className="font-semibold">{typeof app === 'string' ? app : app.name || app.title}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 font-medium">{String(activeProduct.applications)}</p>
              )}
            </div> 
          )}
        </div>
        ) : (
          <p id="product-detail-content" className="products-documentation__empty text-[#176B96] text-xs font-mono bg-white p-6 rounded-2xl border border-slate-200">
            Product-specific technical information is not listed here.{" "}
            <Link to="/contact" className="text-[#006699] font-bold hover:underline">Contact us to enquire.</Link>
          </p>
        )}
      </div>
    </section>
  );
}
