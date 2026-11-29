import { Plus } from "lucide-react";

export const faqs = [
  {
    question: "Do you offer tree removal in Springfield, MO?",
    answer:
      "Yes. Timbermen Tree Services is based in Springfield, Missouri and provides tree removal for residential and commercial properties here. Removal is planned to be safe and efficient, with minimal impact to the surrounding landscape, including hazardous trees in confined spaces. Our crew is licensed and insured, and we explain the plan and show photos before any cuts are made. Wood chipping, debris hauling, and stump grinding below grade are available so your property is left clean and level. Call (417) 840-7907 for a free, no-obligation quote.",
  },
  {
    question: "How do I choose the best tree service in Springfield, Missouri?",
    answer:
      "Start with licensing and insurance, then confirm the crew's safety certification and experience with the work you need. Ask whether they explain the plan and show photos before cutting, how they protect nearby homes and landscaping, and whether cleanup and debris hauling are included. Confirm the quote is free, transparent, and no-obligation, and read reviews from local homeowners. Timbermen Tree Services is a licensed, insured, family-owned Springfield company serving the area since 2021, with free quotes and complete cleanup on every job. Call (417) 840-7907.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-green-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Straight answers about tree removal and choosing a tree service in
            Springfield, Missouri.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-white rounded-lg border border-gray-100 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-bold">{faq.question}</h3>
                <Plus className="h-5 w-5 shrink-0 text-green-700 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
