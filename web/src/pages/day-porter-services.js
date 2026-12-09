import React from "react";
import { graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

import Layout from "../components/Layout";
import SearchEngineOptimization from "../components/SEO";
import HeroStacked from "../components/Hero/HeroStacked";
import Testimonials from "../components/Repeating/Testimonials";
import About from "../components/Repeating/About";
import Clients from "../components/Repeating/Clients";
import WhyUs from "../components/Repeating/WhyUs";
import CallToAction from "../components/Repeating/CTA";
import FAQ, { buildFaqJsonLd } from "../components/Repeating/FAQ";
import ButtonSolid from "../components/Button/ButtonSolid";

const dayPorterFaqs = [
   {
      question: "What do day porter services include?",
      answer:
         "Day porter services cover daytime upkeep inside your building: restroom checks and restocking, lobby and entrance care, breakroom cleaning, quick spill response, trash and recycling removal, and supply refills. We build the exact checklist during a site walkthrough so it matches your building and foot traffic.",
   },
   {
      question: "How is a day porter different from an evening cleaning team?",
      answer:
         "A day porter works during business hours to keep the building clean and stocked while people use it. An evening cleaning team works after hours on full cleaning, such as vacuuming, mopping, deep restroom cleaning and floor care. Most clients use both so the building stays clean from open to close.",
   },
   {
      question: "Who needs day porter services in Long Beach?",
      answer:
         "Any business with steady foot traffic can benefit. We commonly serve property managers, medical and dental offices, car dealerships and HOAs, along with offices, schools, churches and gyms. If your restrooms, lobby or breakroom need attention between nightly cleanings, a day porter fits.",
   },
   {
      question: "How do you scope and price a day porter program?",
      answer:
         "We scope every program around your building size, hours, foot traffic and priorities, then recommend a plan with fair pricing and good value. You pay for the coverage your site needs, with no one-size-fits-all package. Schedule a 30 Minute Site Consultation and we will walk your building with you.",
   },
   {
      question: "Are your day porters licensed and insured?",
      answer:
         "Yes. Long Beach Janitorial is licensed and insured, and our day porters are fully trained before they work on site. We have served more than 100 businesses across Long Beach, Downey, Lakewood, Santa Fe Springs, Commerce and Vernon.",
   },
];

const dayPorterFaqJsonLd = buildFaqJsonLd(dayPorterFaqs);

const comparison = [
   ["When they work", "During business hours", "After hours, when the building is empty"],
   ["Main job", "Upkeep and quick response", "Full cleaning and reset"],
   [
      "Typical tasks",
      "Restroom checks, restocking, spills, lobby and breakroom touch-ups, trash runs",
      "Vacuuming, mopping, deep restroom cleaning, dusting, floor care",
   ],
   ["Interaction", "Visible and available to staff and guests", "Mostly unseen"],
   ["Best for", "Busy sites with steady foot traffic", "Every site, every night"],
];

const Page = ({ data }) => {
   return (
      <Layout navigationStyle="standard" headerLinkColor="" headerHasBorder={false}>
         <SearchEngineOptimization
            title="Day Porter Services Long Beach | Licensed & Insured | LBJ"
            description="Licensed and insured day porter services for Long Beach businesses. Daytime restroom, lobby and breakroom care. Schedule a 30 Minute Site Consultation."
            openGraphImage={data.openGraphImage.publicURL}
            twitterOpenGraphImage={data.twitterOpenGraphImage.publicURL}
            jsonLd={dayPorterFaqJsonLd}
         />

         <HeroStacked
            image={data.heroStacked.childImageSharp.gatsbyImageData}
            backgroundFixed={true}
            imageMaxHeight="max-h-[468px]"
            heading="Day Porter Services in Long Beach, CA"
            subtext="Daytime cleaning that keeps your building guest-ready from open to close."
            textMaxWidth="max-w-4xl"
         />

         <section className="py-16 md:py-32">
            <div className="container">
               <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 lg:gap-x-20 gap-y-12 items-center">
                  <div>
                     <h2>Day Porter Services You Can Rely On</h2>
                     <p className="mb-0">
                        {
                           "Long Beach Janitorial (formerly National Janitorial Services) provides day porter services for Long Beach businesses that need a clean, safe building while people are still in it. Our day porters work on site during business hours, so restrooms stay stocked, lobbies stay sharp and small messes never sit. We are licensed and insured, and we have served more than 100 businesses across Long Beach, Downey, Lakewood, Santa Fe Springs, Commerce and Vernon."
                        }
                     </p>
                  </div>
                  <div>
                     <GatsbyImage image={data.intro.childImageSharp.gatsbyImageData} alt="Day porter services in Long Beach" />
                  </div>
               </div>
            </div>
         </section>

         <section className="bg-gray-50 py-14 md:py-20">
            <div className="container">
               <div className="max-w-4xl">
                  <h2>What Is a Day Porter?</h2>
                  <p>
                     {
                        "A day porter is a trained cleaning professional who works inside your facility during business hours. Day porter cleaning is steady upkeep through the day: the front-line care that keeps tenants, patients, customers and visitors comfortable while your doors are open."
                     }
                  </p>
                  <p>
                     {
                        "Day porter services sit between your evening janitorial team and your own staff. Your people no longer stop work to refill a dispenser or wipe up a spill, and your first impression does not fade by mid-morning."
                     }
                  </p>
                  <p className="mb-0">
                     {
                        "A day porter does not replace your evening cleaning. Think of the role as the daytime layer that protects what the night crew delivered."
                     }
                  </p>
               </div>
            </div>
         </section>

         <section className="py-14 md:py-20">
            <div className="container">
               <div className="max-w-4xl">
                  <h2>Day Porter Cleaning Checklist: What We Do During Your Business Day</h2>
                  <p>
                     {"Every site is different, so we build the checklist during a walkthrough of your building. This is the core daytime routine."}
                  </p>
                  <ul className="styled-list">
                     <li>
                        <strong>Restrooms:</strong>
                        {
                           " Check on a set schedule, restock soap, paper towels and tissue, wipe sinks and counters, spot-clean floors and remove trash. We wipe and sanitize high-touch points with EPA-registered products, following CDC guidelines."
                        }
                     </li>
                     <li>
                        <strong>Lobbies and entrances:</strong>
                        {
                           " Keep floors, entry mats, glass doors and reception surfaces clean and clear, so the first thing a visitor sees is a well-kept building."
                        }
                     </li>
                     <li>
                        <strong>Breakrooms and kitchens:</strong>
                        {
                           " Wipe tables and counters, clean microwave and refrigerator exteriors, empty trash and recycling, and keep the sink area tidy."
                        }
                     </li>
                     <li>
                        <strong>Spill response:</strong>
                        {
                           " Respond to spills, tracked-in debris and weather messes quickly, with wet floor signage in place, so slips and stains do not spread."
                        }
                     </li>
                     <li>
                        <strong>Trash and recycling:</strong>
                        {" Empty bins throughout the day, replace liners and take waste to the dumpster area before it overflows."}
                     </li>
                     <li>
                        <strong>Supplies:</strong>
                        {" Monitor and refill paper products, soap and sanitizer so your staff and visitors never find an empty dispenser."}
                     </li>
                     <li>
                        <strong>Common areas:</strong>
                        {" Spot-clean elevators, stairwells, hallways and glass, and flag any maintenance issues you should know about."}
                     </li>
                  </ul>
                  <p className="mb-0">{"We add or remove tasks to match your building, your tenants and your foot traffic."}</p>
               </div>
            </div>
         </section>

         <section className="bg-gray-50 py-14 md:py-20">
            <div className="container">
               <div className="max-w-4xl">
                  <h2>Who Needs Day Porter Services in Long Beach?</h2>
                  <p>{"Any building where people come and go all day can use a day porter. These are the groups we serve most."}</p>
                  <ul className="styled-list">
                     <li>
                        <strong>Property managers:</strong>
                        {
                           " Tenants judge a property by its lobby, restrooms and common areas. A day porter keeps them presentable between nightly cleanings, which supports tenant satisfaction and retention. See our "
                        }
                        <a className="underline" href="/commercial-cleaning-services/">
                           commercial cleaning services
                        </a>
                        {" for the full picture."}
                     </li>
                     <li>
                        <strong>Medical and dental offices:</strong>
                        {
                           " Waiting rooms and restrooms need steady attention when patients are in the building. Our porters follow your site's protocols and work around appointments. Learn more about "
                        }
                        <a className="underline" href="/medical-dental-office-cleaning/">
                           medical and dental office cleaning
                        </a>
                        {"."}
                     </li>
                     <li>
                        <strong>Car dealerships:</strong>
                        {
                           " Showrooms, customer lounges and restrooms need to look sharp all day, not only at open. A day porter keeps floors and glass spotless between customers. Read about our "
                        }
                        <a className="underline" href="/car-dealership-cleaning/">
                           car dealership cleaning
                        </a>
                        {"."}
                     </li>
                     <li>
                        <strong>HOAs and residential communities:</strong>
                        {
                           " Clubhouses, fitness rooms, mail areas and restrooms see constant use. A day porter keeps shared spaces clean and safe for residents. See our "
                        }
                        <a className="underline" href="/hoa-cleaning-services/">
                           HOA cleaning services
                        </a>
                        {"."}
                     </li>
                  </ul>
                  <p className="mb-0">
                     {
                        "Offices, schools, churches, gyms and warehouses also use day porters. If your building stays busy from morning to close, we can design a program for it."
                     }
                  </p>
               </div>
            </div>
         </section>

         <section className="py-14 md:py-20">
            <div className="container">
               <div className="max-w-4xl">
                  <h2>How a Day Porter Differs From Your Evening Cleaning Team</h2>
                  <p>
                     {
                        "The two roles work together. The evening team resets the building after hours. The day porter keeps it that way while people use it."
                     }
                  </p>
                  <div className="mb-6 overflow-x-auto">
                     <table className="w-full border-collapse bg-white text-left">
                        <thead>
                           <tr>
                              <th className="border border-gray-200 p-4 font-bold"></th>
                              <th className="border border-gray-200 p-4 font-bold">Day porter</th>
                              <th className="border border-gray-200 p-4 font-bold">Evening cleaning team</th>
                           </tr>
                        </thead>
                        <tbody>
                           {comparison.map(([label, porter, evening]) => (
                              <tr key={label}>
                                 <th scope="row" className="border border-gray-200 p-4 align-top font-bold">
                                    {label}
                                 </th>
                                 <td className="border border-gray-200 p-4 align-top">{porter}</td>
                                 <td className="border border-gray-200 p-4 align-top">{evening}</td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
                  <p className="mb-0">
                     {
                        "Most clients pair both. The evening team does the heavy lifting, and the day porter protects that work all day. For a plain-language look at what each level of clean involves, read our guide to "
                     }
                     <a className="underline" href="/cleaning-vs-sanitizing-vs-disinfecting/">
                        cleaning vs. sanitizing vs. disinfecting
                     </a>
                     {"."}
                  </p>
               </div>
            </div>
         </section>

         <section className="bg-gray-50 py-14 md:py-18">
            <div className="container">
               <header className="md:text-center mb-6">
                  <h3>What We Clean</h3>
               </header>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12">
                  <div>
                     <ul className="styled-list">
                        <li>Carpet</li>
                        <li>Countertops</li>
                        <li>Degreasing (exhaust fans, filters, ducts)</li>
                        <li>Dumpster Area Cleaning</li>
                        <li>Elevators</li>
                        <li>Furniture</li>
                     </ul>
                  </div>
                  <div>
                     <ul className="styled-list">
                        <li>Glass Surfaces (partitions, doors, windows)</li>
                        <li>Kitchens & Break Rooms</li>
                        <li>Lobbies</li>
                        <li>Move-in/Move-out Cleaning</li>
                        <li>Post-construction Cleanup</li>
                        <li>Pressure Washing</li>
                     </ul>
                  </div>
                  <div>
                     <ul className="styled-list">
                        <li>Trash & Recycling Removal</li>
                        <li>Restrooms</li>
                        <li>Floor Care</li>
                        <li>Stairwells</li>
                        <li>Warehouses</li>
                        <li>... And more!</li>
                     </ul>
                  </div>
               </div>
            </div>
         </section>

         <section className="py-14 md:py-20">
            <div className="container">
               <div className="max-w-4xl">
                  <h2>Fair Pricing and Good Value, Built Around Your Building</h2>
                  <p>
                     {
                        "We do not sell day porter service as a line item. We design a program around your foot traffic, your hours and your priorities, so you pay for the coverage your building actually needs. That is how we deliver fair pricing and good value: the right porter, on the right schedule, doing the right tasks."
                     }
                  </p>
                  <p>
                     {
                        "A clean, stocked and safe building protects your reputation, supports your tenants and customers, and frees your staff to focus on their own work. Tell us about your site and we will recommend a program that fits."
                     }
                  </p>
                  <h3>Licensed and insured, with 100+ businesses served</h3>
                  <p>
                     {
                        "Long Beach Janitorial is licensed and insured, and our day porters are fully trained before they step on site. With more than 100 businesses served across healthcare, hospitality, education, corporate, retail, faith-based and construction settings, we know what each kind of building needs from a daytime team."
                     }
                  </p>
                  <ButtonSolid as="button" modal="modal-contact" text="Schedule a 30 Minute Site Consultation" />
               </div>
            </div>
         </section>

         <About className="pt-16 md:pt-32 mb-16 md:mb-32" headingLevel="h2" />

         <Clients className="pb-16 md:pb-32" headingLevel="h2" />

         <Testimonials headingLevel="h2" />

         <WhyUs className="py-16 md:py-32" headingLevel="h2" />

         <FAQ items={dayPorterFaqs} />

         <CallToAction headingLevel="h2" heading="Day Porter Services for Long Beach Businesses" />
      </Layout>
   );
};

export const query = graphql`
   {
      openGraphImage: file(relativePath: { eq: "open-graph/facebook/Porter Services_FB.jpg" }) {
         publicURL
      }
      twitterOpenGraphImage: file(relativePath: { eq: "open-graph/twitter/Porter Services_TW.jpg" }) {
         publicURL
      }
      heroStacked: file(relativePath: { eq: "services/porter-services/hero-desktop.jpg" }) {
         childImageSharp {
            gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, quality: 100)
         }
      }
      intro: file(relativePath: { eq: "services/porter-services/intro.jpg" }) {
         childImageSharp {
            gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, quality: 100)
         }
      }
   }
`;
export default Page;
