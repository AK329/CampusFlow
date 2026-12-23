import { createContext, useContext } from "react";
export const departments = [
  "BA",
  "CSE",
  "Economics",
  "EEE",
  "English",
  "IHC",
  "JCMS",
  "Law",
  "NFE",
  "Pharmacy",
  "PS",
  "Sociology",
];
export const Language = createContext(false);
const bn: Record<string, string> = {
  "No internet connection. You can still use this demo. Changes stay in this session only.":
    "ইন্টারনেট সংযোগ নেই। ডেমো ব্যবহার করতে পারবেন। পরিবর্তনগুলো শুধু এই সেশনে থাকবে।",
  "Could not load the photo.": "ছবি লোড করা যায়নি।",
  "Try again": "আবার চেষ্টা করুন",
  "No reports with this status.": "এই অবস্থায় কোনো রিপোর্ট নেই।",
  "Show all reports": "সব রিপোর্ট দেখুন",
  "No claims yet. Open a found item to submit a claim.":
    "এখনও কোনো দাবি নেই। দাবি করতে পাওয়া কোনো বস্তু বেছে নিন।",
  "No matching items. Try another search or filter.": "কিছু পাওয়া যায়নি। অন্য কিছু খুঁজুন বা ফিল্টার বদলান।",
  "Location permission denied. Allow location in site settings and switch sharing back on, or describe your location above.":
    "অবস্থানের অনুমতি নেই। সাইট সেটিংসে অনুমতি দিয়ে আবার শেয়ার করুন অথবা উপরে অবস্থান লিখুন।",
  "Location unavailable. Switch sharing back on to retry or describe your location above.":
    "অবস্থান পাওয়া যায়নি। আবার শেয়ার করুন অথবা উপরে অবস্থান লিখুন।",
  "Locating…": "অবস্থান খোঁজা হচ্ছে…",
  "Your claim is waiting for review.": "আপনার দাবি পর্যালোচনার অপেক্ষায় আছে।",
  "The lost property team is checking your proof of ownership.": "আপনার মালিকানার প্রমাণ যাচাই করা হচ্ছে।",
  "Bring your student or staff ID to the library service desk for collection.":
    "সংগ্রহের জন্য আপনার পরিচয়পত্র নিয়ে লাইব্রেরির সেবা ডেস্কে আসুন।",
  "The identifying details did not match the item.": "শনাক্তকরণের তথ্য মেলেনি।",
  "Could not open this photo. Choose a different image or continue without one.":
    "ছবি খোলা যায়নি। অন্য ছবি দিন অথবা ছবি ছাড়াই এগিয়ে যান।",
  Home: "হোম",
  "My Reports": "আমার রিপোর্ট",
  Notifications: "বিজ্ঞপ্তি",
  Profile: "প্রোফাইল",
  Language: "ভাষা",
  Department: "বিভাগ",
  "App sounds": "অ্যাপের শব্দ",
  "Log out": "লগ আউট",
  Login: "লগইন",
  Register: "নিবন্ধন",
  Name: "নাম",
  Role: "ভূমিকা",
  Student: "শিক্ষার্থী",
  Teacher: "শিক্ষক",
  Staff: "কর্মকর্তা ও কর্মচারী",
  "Campus email": "বিশ্ববিদ্যালয়ের ইমেইল",
  Password: "পাসওয়ার্ড",
  "Demo only. Use sample credentials.": "এটি একটি ডেমো। নমুনা তথ্য ব্যবহার করুন।",
  Hi: "স্বাগতম",
  "What would you like to report?": "কী বিষয়ে রিপোর্ট করতে চান?",
  Emergency: "জরুরি সহায়তা",
  "Press and hold for 2 seconds": "২ সেকেন্ড চেপে ধরুন",
  "Report an issue": "সমস্যা জানান",
  "Lost & Found": "হারানো ও প্রাপ্তি",
  "Lab Equipment": "ল্যাব সরঞ্জাম",
  Classroom: "শ্রেণিকক্ষ",
  Security: "নিরাপত্তা",
  "Campus announcements": "ক্যাম্পাসের ঘোষণা",
  "View all": "সব দেখুন",
  Announcement: "ঘোষণা",
  Report: "রিপোর্ট",
  "Report Details": "রিপোর্টের বিবরণ",
  "Report submitted": "রিপোর্ট জমা হয়েছে",
  "Report ID": "রিপোর্ট আইডি",
  "Your report is pending review.": "আপনার রিপোর্ট পর্যালোচনার অপেক্ষায় আছে।",
  "View report": "রিপোর্ট দেখুন",
  "Status timeline": "অগ্রগতির ধাপ",
  "All statuses": "সব অবস্থা",
  Pending: "অপেক্ষমাণ",
  Verified: "যাচাইকৃত",
  Assigned: "দায়িত্ব দেওয়া হয়েছে",
  "In Progress": "কাজ চলছে",
  Resolved: "সমাধান হয়েছে",
  Closed: "বন্ধ",
  Rejected: "প্রত্যাখ্যাত",
  Submitted: "জমা হয়েছে",
  "Under Review": "পর্যালোচনাধীন",
  Approved: "অনুমোদিত",
  Building: "ভবন",
  Room: "কক্ষ",
  Floor: "তলা",
  "Issue type": "সমস্যার ধরন",
  Description: "বিবরণ",
  Priority: "অগ্রাধিকার",
  Photo: "ছবি",
  optional: "ঐচ্ছিক",
  "Submit report": "রিপোর্ট জমা দিন",
  Normal: "সাধারণ",
  Low: "কম",
  High: "বেশি",
  Urgent: "জরুরি",
  Lab: "ল্যাব",
  Equipment: "সরঞ্জাম",
  Problem: "সমস্যা",
  "Asset tag": "সম্পদের ট্যাগ",
  Urgency: "জরুরিতার মাত্রা",
  Damaged: "ক্ষতিগ্রস্ত",
  "Not Working": "কাজ করছে না",
  Missing: "নিখোঁজ",
  "Needs Maintenance": "রক্ষণাবেক্ষণ প্রয়োজন",
  "Projector not working": "প্রজেক্টর কাজ করছে না",
  Lighting: "আলোকসজ্জা",
  Furniture: "আসবাবপত্র",
  "Air conditioning": "শীতাতপ নিয়ন্ত্রণ",
  Other: "অন্যান্য",
  "Concern type": "উদ্বেগের ধরন",
  Location: "অবস্থান",
  "Photo evidence": "ছবির প্রমাণ",
  "Suspicious activity": "সন্দেহজনক কার্যকলাপ",
  Theft: "চুরি",
  Harassment: "হয়রানি",
  "Unauthorized access": "অননুমোদিত প্রবেশ",
  Vandalism: "ভাঙচুর",
  "Emergency type": "জরুরি অবস্থার ধরন",
  Medical: "চিকিৎসা",
  Fire: "আগুন",
  "Threat to safety": "নিরাপত্তার হুমকি",
  Accident: "দুর্ঘটনা",
  "Share location": "অবস্থান শেয়ার করুন",
  "Send Alert": "সতর্কবার্তা পাঠান",
  "Call 999": "কল করুন 999",
  "Call 109": "কল করুন 109",
  "Campus Security": "ক্যাম্পাস নিরাপত্তা",
  "number to be added": "নম্বর যোগ করা হবে",
  "Demo alerts do not reach responders. For immediate help, call directly.":
    "এই ডেমো থেকে কোনো সতর্কবার্তা পাঠানো হয় না। জরুরি সহায়তার জন্য সরাসরি কল করুন।",
  "Confirm demo alert? No emergency services will be contacted.":
    "ডেমো সতর্কবার্তা নিশ্চিত করবেন? জরুরি সেবায় যোগাযোগ করা হবে না।",
  Lost: "হারানো",
  Found: "পাওয়া",
  "My claims": "আমার দাবি",
  "Claim item": "মালিকানা দাবি করুন",
  "Claim status": "দাবির অবস্থা",
  "View claim status": "দাবির অবস্থা দেখুন",
  "Report item": "বস্তুর তথ্য দিন",
  "Item details": "বস্তুর বিবরণ",
  "Report as": "রিপোর্টের ধরন",
  "Item name": "বস্তুর নাম",
  Category: "বিভাগ",
  Date: "তারিখ",
  "Post item": "প্রকাশ করুন",
  "Submit claim": "দাবি জমা দিন",
  "All categories": "সব বিভাগ",
  "All locations": "সব স্থান",
  "Search items or locations": "বস্তু বা স্থান খুঁজুন",
  "Lost items": "হারানো বস্তু",
  "Found items": "পাওয়া বস্তু",
  Electronics: "ইলেকট্রনিক্স",
  "Personal items": "ব্যক্তিগত জিনিস",
  Cards: "কার্ড",
  "Your listing": "আপনার পোস্ট",
  "When did you lose it?": "কবে হারিয়েছেন?",
  "Describe unique marks or other proof of ownership": "বিশেষ চিহ্ন বা মালিকানার অন্য প্রমাণ বর্ণনা করুন",
  "This field is required.": "এই ঘরটি পূরণ করুন।",
  "Enter a valid email address.": "সঠিক ইমেইল ঠিকানা দিন।",
  "Choose today or an earlier date.": "আজ বা আগের কোনো তারিখ বেছে নিন।",
};
export function useText() {
  const bangla = useContext(Language);
  return (text: string) => (bangla ? (bn[text] ?? text) : text);
}
export default function University({ logo = true }: { logo?: boolean }) {
  const bangla = useContext(Language);
  return (
    <div className="university">
      {logo && (
        <img
          className="vuLogo"
          src="/varendra.png"
          width={600}
          height={155}
          alt="Varendra University"
        />
      )}
      <strong>CampusFlow</strong>
      {!logo && (
        <small>{bangla ? "বরেন্দ্র বিশ্ববিদ্যালয়, রাজশাহী" : "Varendra University, Rajshahi"}</small>
      )}
    </div>
  );
}
