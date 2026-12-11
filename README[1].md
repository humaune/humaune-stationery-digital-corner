# হুমায়ুন স্টেশনারি অ্যান্ড ডিজিটাল কর্নার

এটি একটি সম্পূর্ণ static website। কোনো build command বা package install প্রয়োজন নেই।

## লোকালি দেখুন
`index.html` ফাইলটি ব্রাউজারে খুলুন। চাইলে VS Code-এর Live Server ব্যবহার করুন।

## GitHub-এ প্রকাশ
1. GitHub-এ নতুন Public বা Private repository তৈরি করুন।
2. এই ফোল্ডারের সব ফাইল repository-তে upload/push করুন।
3. `index.html` repository-র root-এ আছে কি না নিশ্চিত করুন।

## Netlify-তে Deploy
1. Netlify-তে লগইন করে **Add new site → Import an existing project** নির্বাচন করুন।
2. GitHub account connect করে এই repository নির্বাচন করুন।
3. Build command ফাঁকা রাখুন।
4. Publish directory হিসেবে `.` দিন।
5. Deploy site চাপুন।

`netlify.toml`-এ publish directory আগে থেকেই সেট করা আছে। GitHub repository connect করলে পরবর্তী push-এ Netlify স্বয়ংক্রিয়ভাবে redeploy করবে।

## Contact form
HTML form-এ Netlify Forms attributes দেওয়া আছে। Netlify-তে প্রথম deploy-এর পর Site configuration / Forms-এ form detection ও form notifications পরীক্ষা করুন। Form submission সফলভাবে কাজ করছে কি না একটি test submission দিয়ে যাচাই করুন।

## প্রকাশের আগে যাচাই
- Netlify-র Site settings থেকে পছন্দের site name সেট করুন।
- নিজের custom domain থাকলে Domain management থেকে যুক্ত করুন।
- ফোন নম্বর, ঠিকানা এবং সব লিংক বাস্তবে পরীক্ষা করুন।
- Google Search Console-এ domain verify করে sitemap যোগ করতে পারেন। Custom domain স্থির হলে `sitemap.xml` তৈরি করুন।

## নোট
লোগো/ছবি দেওয়া ZIP-এ ছিল না, তাই সাইটে একটি নিজস্ব টাইপোগ্রাফিক ব্র্যান্ড মার্ক ও CSS illustration ব্যবহার করা হয়েছে। ব্যবসার সময়সূচি, মূল্যতালিকা বা অতিরিক্ত যোগাযোগের তথ্য দেওয়া হয়নি—তাই সেগুলো বানিয়ে যোগ করা হয়নি।
