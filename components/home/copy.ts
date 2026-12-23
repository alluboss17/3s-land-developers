import { Landmark, Route, ShieldCheck, Trees } from 'lucide-react';

/**
 * Home page wording in English and Bengali.
 * Shared navigation, footer and page-level strings live in lib/translations.ts.
 */
export function getHomeCopy(isBn: boolean) {
  return {
    heroBadge: isBn
      ? 'অবকাশ লেক ভিউ সোসাইটি'
      : 'Abakash Lake View Society',

    heroPrimary: isBn
      ? 'প্রকল্পের বিস্তারিত জানুন'
      : 'Explore the project',

    heroSecondary: isBn
      ? 'প্রকল্পের ছবি দেখুন'
      : 'View project photos',

    heroLocation: isBn
      ? 'আটিবাজার, কেরানীগঞ্জ মডেল, ঢাকা-১৩১২'
      : 'Atibazar, Keraniganj Model, Dhaka-1312',

    heroAlt: isBn
      ? 'অবকাশ লেক ভিউ সোসাইটির প্রকল্প এলাকা'
      : 'Abakash Lake View Society project site',

    scrollLabel: isBn ? 'আরও জানুন' : 'Discover more',

    metrics: [
      {
        value: '20+',
        label: isBn ? 'বছরের অভিজ্ঞতা' : 'Years of experience',
      },
      {
        value: '100%',
        label: isBn ? 'আইনগত যাচাই' : 'Legal compliance',
      },
      {
        value: '99+',
        label: isBn ? 'একর উন্নয়নকৃত জমি' : 'Acres developed',
      },
      {
        value: '300+',
        label: isBn ? 'হস্তান্তরিত প্লট' : 'Plots handed over',
      },
    ],

    story: {
      eyebrow: isBn ? 'আমাদের অভিজ্ঞতা' : 'Experience you can build on',

      link: isBn
        ? '৩এস সম্পর্কে আরও জানুন'
        : 'Discover 3S Land Developers',

      imageAlt: isBn
        ? 'প্রকল্প এলাকায় ভূমি উন্নয়নের ছবি'
        : 'Land development at the project site',
    },

    plotSection: {
      title: isBn
        ? 'আপনার পরিকল্পনার জন্য সঠিক প্লট খুঁজুন'
        : 'Find a plot that fits your plans',

      subtitle: isBn
        ? 'প্লটের আয়তন, অবস্থান, রাস্তার সংযোগ ও অন্যান্য বৈশিষ্ট্যের ভিত্তিতে মূল্য ও প্রাপ্যতা ভিন্ন হতে পারে। বর্তমান তথ্য বিক্রয় দলের কাছ থেকে নিশ্চিত করুন।'
        : 'Price and availability can vary by plot size, location, road access, and other features. Contact the sales team for current information.',

      note: isBn
        ? 'নিচে দেখানো আয়তনগুলো সম্পর্কে অনুসন্ধান করতে পারেন। এগুলো বর্তমান প্রাপ্যতার নিশ্চয়তা নয়।'
        : 'You can inquire about the plot sizes below. Their display does not guarantee current availability.',

      inquire: isBn
        ? 'এই আয়তন সম্পর্কে জানুন'
        : 'Ask about this size',
    },

    planning: {
      eyebrow: isBn ? 'পরিকল্পিত কমিউনিটি' : 'Planned communities',

      title: isBn
        ? 'একটি পরিকল্পিত আবাসনের গুরুত্বপূর্ণ বিষয়'
        : 'The details that shape a planned community',

      subtitle: isBn
        ? 'রাস্তা, খোলা জায়গা ও কমিউনিটি সুবিধার চূড়ান্ত তথ্য অবকাশ লেক ভিউ সোসাইটির অফিসিয়াল নকশা থেকে নিশ্চিত করা হবে।'
        : 'The final roads, open spaces, and community facilities for Abakash Lake View Society must be confirmed against the official project layout.',

      cards: [
        {
          title: isBn ? 'রাস্তার নেটওয়ার্ক' : 'Road network',
          detail: isBn
            ? 'নকশা অনুযায়ী রাস্তা ও প্রবেশপথ।'
            : 'Roads and access according to the official layout.',
          Icon: Route,
        },
        {
          title: isBn ? 'খোলা জায়গা ও সবুজায়ন' : 'Open spaces and greenery',
          detail: isBn
            ? 'পরিকল্পনায় থাকলে পার্ক ও সবুজ এলাকা।'
            : 'Parks and green spaces where included in the plan.',
          Icon: Trees,
        },
        {
          title: isBn ? 'কমিউনিটি সুবিধা' : 'Community facilities',
          detail: isBn
            ? 'মসজিদ, স্কুল বা অন্যান্য সুবিধা—নকশা অনুযায়ী।'
            : 'Mosques, schools, and other facilities where confirmed by the plan.',
          Icon: Landmark,
        },
        {
          title: isBn ? 'নিরাপত্তা ও ব্যবস্থাপনা' : 'Security and management',
          detail: isBn
            ? 'প্রকল্পে প্রযোজ্য নিরাপত্তা ও ব্যবস্থাপনা।'
            : 'Security and management arrangements applicable to the project.',
          Icon: ShieldCheck,
        },
      ],
    },

    gallery: {
      label: isBn ? 'প্রকল্পের ছবি' : 'Project photo',

      imageAlt: (index: number) =>
        isBn
          ? `অবকাশ লেক ভিউ সোসাইটির ছবি ${index + 1}`
          : `Abakash Lake View Society photo ${index + 1}`,
    },

    calculator: {
      eyebrow: isBn
        ? 'বিনিয়োগের প্রাথমিক হিসাব'
        : 'Investment planning',

      title: isBn
        ? 'প্লটের মূল্য ও ডাউন পেমেন্ট হিসাব'
        : 'Plot price & down payment estimator',

      subtitle: isBn
        ? 'প্রদত্ত ২০–৬০ লাখ টাকার আনুমানিক মূল্যসীমার মধ্যে একটি মূল্য বেছে নিন। নির্দিষ্ট প্লটের চূড়ান্ত মূল্য বিক্রয় দলের কাছ থেকে নিশ্চিত করুন।'
        : 'Choose an indicative price within the reported BDT 20–60 lakh range. Confirm the final price of a specific plot with the sales team.',

      selectedPrice: isBn
        ? 'আনুমানিক প্লটের মূল্য'
        : 'Estimated plot price',

      downPayment: isBn
        ? '৩৩% ডাউন পেমেন্ট'
        : '33% down payment',

      remaining: isBn
        ? 'অবশিষ্ট মূল্য (৬৭%)'
        : 'Remaining balance (67%)',

      registration: isBn
        ? 'রেজিস্ট্রেশনের শর্ত'
        : 'Registration condition',

      registrationText: isBn
        ? 'ডাউন পেমেন্ট পরিকল্পনায় ৩–৬ মাসের মধ্যে রেজিস্ট্রেশন সম্পন্ন করতে হবে। সঠিক সময়সীমা ও চুক্তির শর্ত বিক্রয় দলের কাছ থেকে নিশ্চিত করুন।'
        : 'Under the down-payment plan, registration must be completed within 3–6 months. Confirm the exact deadline and contractual terms with the sales team.',

      note: isBn
        ? 'এটি একটি প্রাথমিক হিসাব, নির্দিষ্ট প্লটের অফার নয়। অবশিষ্ট অর্থ পরিশোধের সময়সূচি, ফি ও অন্যান্য শর্ত বিক্রয় দলের কাছ থেকে নিশ্চিত করুন।'
        : 'This is an illustrative estimate, not a plot-specific offer. Confirm the remaining payment schedule, fees, and other terms with the sales team.',

      minimum: isBn ? '২০ লাখ টাকা' : 'BDT 20 lakh',
      maximum: isBn ? '৬০ লাখ টাকা' : 'BDT 60 lakh',

      ask: isBn
        ? 'এই হিসাব সম্পর্কে জিজ্ঞাসা করুন'
        : 'Ask about this estimate',
    },

    modal: {
      title: isBn
        ? 'প্লট সম্পর্কে বিস্তারিত জানুন'
        : 'Request plot details',

      prompt: isBn
        ? 'আপনার তথ্য দিন। এরপর হোয়াটসঅ্যাপে বার্তা তৈরি হবে।'
        : 'Add your details. The next step will prepare a WhatsApp message.',

      topic: isBn ? 'আপনার আগ্রহের বিষয়' : 'Your inquiry',

      name: isBn ? 'পূর্ণ নাম' : 'Full name',

      namePlaceholder: isBn
        ? 'আপনার নাম লিখুন'
        : 'Enter your name',

      phone: isBn
        ? 'ফোন / হোয়াটসঅ্যাপ নম্বর'
        : 'Phone / WhatsApp number',

      phonePlaceholder: '+880 1XXXXXXXXX',

      submit: isBn
        ? 'হোয়াটসঅ্যাপে যোগাযোগ করুন'
        : 'Continue to WhatsApp',

      close: isBn ? 'বন্ধ করুন' : 'Close',
    },

    cta: {
      eyebrow: isBn ? 'পরবর্তী পদক্ষেপ' : 'Your next step',

      title: isBn
        ? 'অবকাশ লেক ভিউ সোসাইটি সম্পর্কে জানুন'
        : 'Take the next step with Abakash Lake View Society',

      description: isBn
        ? 'প্লটের প্রাপ্যতা, মূল্য, নকশা এবং সাইট পরিদর্শন সম্পর্কে জানতে আমাদের দলের সাথে যোগাযোগ করুন।'
        : 'Contact the team to ask about plot availability, pricing, the project layout, and arranging a site visit.',

      button: isBn
        ? 'প্রকল্প সম্পর্কে যোগাযোগ করুন'
        : 'Enquire about the project',
    },
  };
}

export type HomeCopy = ReturnType<typeof getHomeCopy>;
