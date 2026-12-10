import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { company, contact, portfolio } from "../data/company";
import { products, tungstenCarbideGrades } from "../data/products";
import TechnicalDocumentation from "../components/products/TechnicalDocumentation";
import "../styles/products.css";

const BRAND = {
  blue: "#176B96",
  deepBlue: "#0B3554",
  accent: "#00A6D6",
  steel: "#929BA5",
  background: "#F5F8FA",
  white: "#FFFFFF",
  text: "#142B40",
  secondaryText: "#64748B",
  border: "#DCE3E8",
};

export default function Products() {
  const [searchParams] = useSearchParams();

  const requestedProduct = searchParams.get("product");

  const initialProduct = products.find(
    (product) => product.id === requestedProduct
  );

  const [selectedProductId, setSelectedProductId] = useState(
    initialProduct?.id || (requestedProduct ? null : products[0]?.id)
  );

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId
  );

  const selectProduct = (productId, scrollToDetails = false) => {
    setSelectedProductId(productId);

    if (scrollToDetails) {
      document
        .getElementById("technical-documentation")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }
  };

  const buttonClass =
    "blue-button inline-flex items-center gap-3 bg-[#176B96] hover:bg-[#0B3554] text-white px-7 py-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300";

  // Invalid product fallback
  if (requestedProduct && !initialProduct) {
    return (
      <div className="products-page min-h-screen bg-[#F5F8FA] text-[#142B40] py-32" style={{ backgroundColor: BRAND.background, color: BRAND.text }}>
        <section className="max-w-7xl mx-auto px-6 space-y-7">
          <span className="text-xs uppercase tracking-[0.2em] text-[#176B96] font-semibold">
            Product Catalogue / 404
          </span>

          <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
            Product not found.
          </h1>

          <p className="text-[#64748B] max-w-lg leading-relaxed">
            This product is not listed in our current catalogue.
            Contact our engineering team to discuss your requirements.
          </p>

          <Link to="/contact" className={buttonClass}>
            Technical enquiry
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    );
  }

  // No selected product fallback
  if (!selectedProduct) {
    return (
      <div className="products-page min-h-screen bg-[#F5F8FA] text-[#142B40] py-32" style={{ backgroundColor: BRAND.background, color: BRAND.text }}>
        <section className="max-w-7xl mx-auto px-6 space-y-7">
          <span className="text-xs uppercase tracking-[0.2em] text-[#176B96] font-semibold">
            Product Catalogue
          </span>

          <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
            Product information unavailable.
          </h1>

          <p className="text-[#64748B] max-w-lg">
            Contact us to discuss your rolling mill requirements.
          </p>

          <Link to="/contact" className={buttonClass}>
            Contact us
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div
      className="products-page min-h-screen bg-white text-[#142B40] font-sans antialiased"
      style={{
        backgroundColor: BRAND.white,
        color: BRAND.text,
        "--brand-blue": BRAND.blue,
        "--brand-deep": BRAND.deepBlue,
        "--brand-accent": BRAND.accent,
        "--brand-steel": BRAND.steel,
        "--brand-bg": BRAND.background,
      }}
    >

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative bg-[#F5F8FA] pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden" style={{ backgroundColor: BRAND.background }}>

        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          {/* Top information bar */}

          <div className="flex justify-between items-center border-b border-[#DCE3E8] pb-5 mb-16" style={{ borderColor: BRAND.border }}>

            <span className="text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase text-[#176B96]">
              Rolling Mill Rolls & Components
            </span>

            <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-[#929BA5]">
              Product Catalogue / 01
            </span>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Hero content */}

            <div className="lg:col-span-7 space-y-9">

              <div className="space-y-6">

                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#176B96]">
                  {company.name}
                </span>

                <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-medium tracking-[-0.055em] leading-[1.05] text-[#142B40]">

                  Rolls and
                  <br />

                  Components

                  <span className="block text-[#176B96] font-normal">
                    for demanding mills.
                  </span>

                </h1>

              </div>

              <p className="text-[#64748B] text-base md:text-lg max-w-xl leading-[1.9]">
                {company.intro}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">

                <Link
                  to="/contact"
                  className={buttonClass}
                >
                  Technical enquiry
                  <ArrowUpRight size={17} />
                </Link>

                <a
                  href="#product-catalogue"
                  className="inline-flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-[#142B40] hover:text-[#176B96] transition-colors"
                >
                  Explore products
                  <ArrowRight size={16} />
                </a>

              </div>

              {/* Technical information */}

              <div className="grid grid-cols-2 gap-8 pt-10 mt-10 border-t border-[#DCE3E8] max-w-lg" style={{ borderColor: BRAND.border }}>

                <div>
                  <span className="block text-2xl font-medium text-[#176B96]">
                    TC
                  </span>

                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#82909C] mt-2 block">
                    Tungsten Carbide
                  </span>
                </div>

                <div>
                  <span className="block text-2xl font-medium text-[#176B96]">
                    TMT
                  </span>

                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#82909C] mt-2 block">
                    Rolling Mill Applications
                  </span>
                </div>

              </div>

            </div>

            {/* Product visual */}

            <div className="lg:col-span-5 relative">

              <div className="relative min-h-[400px] md:min-h-[480px] flex items-center justify-center bg-white border border-[#E1E7EB] p-8" style={{ backgroundColor: BRAND.white, borderColor: BRAND.border }}>

                {/* Background index */}

                <span className="absolute top-6 left-6 text-[10px] tracking-[0.2em] uppercase text-[#929BA5]">
                  Featured Product
                </span>

                <span className="absolute top-6 right-6 font-mono text-xs text-[#176B96]">
                  01 / 01
                </span>

                <img
                  key={selectedProduct.id}
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fetchPriority="high"
                  className="w-full h-[300px] md:h-[360px] object-contain transition-all duration-500"
                />

                {/* Bottom product information */}

                <div className="absolute bottom-0 left-0 right-0 border-t border-[#E1E7EB] bg-white px-6 py-5 flex items-center justify-between gap-4" style={{ backgroundColor: BRAND.white, borderColor: BRAND.border }}>

                  <div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#929BA5] block mb-1">
                      Selected Product
                    </span>

                    <h3 className="text-sm font-semibold text-[#142B40]">
                      {selectedProduct.name}
                    </h3>
                  </div>

                  <span className="text-[10px] font-semibold tracking-wider uppercase text-[#176B96]">
                    {selectedProduct.category}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PRODUCT CATALOGUE
      ===================================================== */}

      <section
        id="product-catalogue"
        className="py-24 md:py-32 bg-white"
        style={{ backgroundColor: BRAND.white }}
      >

        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          {/* Section heading */}

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCE3E8]" style={{ borderColor: BRAND.border }}>

            <div className="space-y-4">

              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#176B96]">
                01 / Product Index
              </span>

              <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-[#142B40]">
                Our product range.
              </h2>

            </div>

            <p className="max-w-md text-sm text-[#64748B] leading-[1.9]">
              {company.supplier}
            </p>

          </div>


          {/* Product list */}

          <div className="mt-10">

            {portfolio.map((item, index) => {

              const product = products.find(
                (entry) => entry.id === item.productId
              );

              const isSelected =
                product?.id === selectedProductId;

              return (

                <div
                  key={item.name}
                  className={`group border-b border-[#E4E9ED] transition-all duration-300 ${
                    isSelected ? "bg-[#F5F8FA]" : "bg-white hover:bg-[#F8FAFB]"
                  }`}
                  style={{ backgroundColor: isSelected ? BRAND.background : BRAND.white, borderColor: BRAND.border }}
                >

                  {product ? (

                    <button
                      type="button"
                      onClick={() => selectProduct(product.id, true)}
                      aria-controls="technical-documentation"
                      aria-pressed={isSelected}
                      className={`w-full text-left px-4 md:px-7 py-7 md:py-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 transition-all duration-300 ${
                        isSelected
                          ? "border-l-[3px] border-[#176B96]"
                          : "border-l-[3px] border-transparent"
                      }`}
                    >

                      {/* Number and product */}

                      <div className="flex items-center gap-6 md:w-[38%]">

                        <span
                          className={`font-mono text-xs ${
                            isSelected
                              ? "text-[#176B96]"
                              : "text-[#A0AAB3]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {product.image && (

                          <div className="w-16 h-14 bg-white border border-[#E5EAEE] flex items-center justify-center p-2" style={{ backgroundColor: BRAND.white, borderColor: BRAND.border }}>

                            <img
                              src={product.image}
                              alt=""
                              loading="lazy"
                              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                            />

                          </div>

                        )}

                        <span
                          className={`text-base md:text-lg font-medium transition-colors ${
                            isSelected
                              ? "text-[#176B96]"
                              : "text-[#142B40] group-hover:text-[#176B96]"
                          }`}
                        >
                          {item.name}
                        </span>

                      </div>


                      {/* Description */}

                      <div className="md:flex-1 space-y-2 pl-8 md:pl-0">

                        <span className="block text-[10px] uppercase tracking-[0.17em] font-semibold text-[#929BA5]">
                          {product.category}
                        </span>

                        <p className="text-sm text-[#64748B] leading-relaxed line-clamp-2">
                          {product.shortDescription || product.description}
                        </p>

                      </div>


                      {/* Action */}

                      <div className="flex items-center justify-end">

                        <ArrowUpRight
                          size={20}
                          className={`transition-all duration-300 ${
                            isSelected
                              ? "text-[#176B96] rotate-45"
                              : "text-[#A0AAB3] group-hover:text-[#176B96] group-hover:translate-x-1 group-hover:-translate-y-1"
                          }`}
                        />

                      </div>

                    </button>

                  ) : (

                    <Link
                      to="/contact"
                      aria-label={`Enquire about ${item.name}`}
                      className="w-full px-4 md:px-7 py-7 md:py-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 group"
                    >

                      <div className="flex items-center gap-6 md:w-[38%]">

                        <span className="font-mono text-xs text-[#A0AAB3]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-base md:text-lg font-medium text-[#142B40] group-hover:text-[#176B96] transition-colors">
                          {item.name}
                        </span>

                      </div>

                      <div className="md:flex-1 pl-8 md:pl-0">

                        <span className="text-[10px] uppercase tracking-[0.17em] font-semibold text-[#929BA5]">
                          Listed Product Portfolio
                        </span>

                        <p className="text-sm text-[#64748B] mt-2">
                          Contact us for technical specifications and product information.
                        </p>

                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-[#929BA5] group-hover:text-[#176B96] transition-colors"
                      />

                    </Link>

                  )}

                </div>

              );

            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          TECHNICAL DOCUMENTATION
      ===================================================== */}

      <div className="bg-[#F5F8FA]" style={{ backgroundColor: BRAND.background }}>

        <TechnicalDocumentation
          products={products}
          selectedProductId={selectedProductId}
          onSelectProduct={(productId) => selectProduct(productId)}
          tungstenCarbideGrades={tungstenCarbideGrades}
        />

      </div>


      {/* =====================================================
          TECHNICAL ENQUIRY
      ===================================================== */}

      <section className="relative py-24 md:py-32 bg-white overflow-hidden" style={{ backgroundColor: BRAND.white }}>

        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

            {/* Left content */}

            <div className="lg:col-span-6 space-y-7">

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#176B96]">
                02 / Technical Enquiry
              </span>

              <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.1] text-[#142B40]">

                Discuss your

                <span className="block text-[#176B96] font-normal">
                  rolling requirements.
                </span>

              </h2>

              <p className="text-[#64748B] text-base md:text-lg leading-[1.9] max-w-lg">
                Every rolling mill has different operating conditions.
                Connect with our engineering team to discuss your
                application, material requirements and product specifications.
              </p>

              <Link
                to="/contact"
                className={buttonClass}
              >
                Start an enquiry
                <ArrowUpRight size={18} />
              </Link>

            </div>


            {/* Right contact information */}

            <div className="lg:col-span-6">

              <div className="border-t border-[#DCE3E8]" style={{ borderColor: BRAND.border }}>

                <div className="py-8 border-b border-[#DCE3E8] flex justify-between items-center gap-6" style={{ borderColor: BRAND.border }}>

                  <span className="text-xs uppercase tracking-[0.17em] text-[#929BA5]">
                    Email
                  </span>

                  <a
                    href={contact.emailLink}
                    className="text-sm md:text-base font-medium text-[#176B96] hover:text-[#0B3554] transition-colors text-right"
                  >
                    {contact.email}
                  </a>

                </div>


                <div className="py-8 border-b border-[#DCE3E8] flex justify-between items-center gap-6" style={{ borderColor: BRAND.border }}>

                  <span className="text-xs uppercase tracking-[0.17em] text-[#929BA5]">
                    Telephone
                  </span>

                  <a
                    href={contact.phoneLink}
                    className="text-sm md:text-base font-medium text-[#142B40] hover:text-[#176B96] transition-colors text-right"
                  >
                    {contact.phone}
                  </a>

                </div>


                <div className="py-8 border-b border-[#DCE3E8] flex justify-between items-center gap-6" style={{ borderColor: BRAND.border }}>

                  <span className="text-xs uppercase tracking-[0.17em] text-[#929BA5]">
                    Product range
                  </span>

                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#176B96] hover:text-[#0B3554] transition-colors"
                  >
                    Explore catalogue
                    <ArrowUpRight size={16} />
                  </Link>

                </div>

              </div>

            </div>

          </div>


          {/* Bottom brand line */}

          <div className="mt-24 pt-7 border-t border-[#DCE3E8] flex flex-col sm:flex-row justify-between gap-4" style={{ borderColor: BRAND.border }}>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#929BA5]">
              Precision Metallurgy
            </span>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#929BA5]">
              Precision Engineered for Modern Rolling Mills
            </span>

          </div>

        </div>

      </section>

    </div>
  );
}
