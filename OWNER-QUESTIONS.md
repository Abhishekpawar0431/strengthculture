# Questions for the owner — The Strength Culture, Talab Tillo

About 10 minutes. Each answer either confirms a line already on the site, or tells us what to change or remove. "Where" shows which file to update afterwards.

## Memberships and prices (about 3 minutes)

1. Which plans do you sell: monthly, 3 months, 12 months, or others? *(site.ts → `plans`)*
2. What does each plan cost? Can we show prices on the website, or keep "Ask for current price"? *(site.ts → `price`)*
3. Does every plan include the whole gym floor? What else is included: lockers, showers, a diet plan, a trainer? *(site.ts → `includes`)*
4. Is the price per month lower on longer plans? The site says "Longer plans simply cost less per month". *(Membership.tsx, and the FAQ "Which membership should I choose?")*
5. Do all members use the same floor and equipment, whatever their plan? *(Membership.tsx: "Every plan gets you the same floor, the same equipment and the same coaches.")*
6. Can members pause a membership? If yes, how and for how long? *(content.ts → FAQ)*
7. Can someone visit or try a session before joining? Is a trial free or paid? *(content.ts → FAQ)*
8. Do you take online payments? If yes, we can add a Razorpay link to each plan. *(README → Razorpay)*

## Training and coaching (about 3 minutes)

9. Which of these do you offer: strength training, personal training, weight loss, muscle building, functional training, general fitness? *(content.ts → `programs`)*
10. Do you have sleds, battle ropes, kettlebells and lifting platforms? The Functional Training and gallery text mention them. *(content.ts, site.ts → gallery captions)*
11. Do you have a cardio area? A gallery caption says "Cardio deck". *(site.ts → gallery captions)*
12. Are coaches on the floor during all opening hours? Do they help beginners with a walkthrough on day one? *(Why choose us; the FAQ "I've never lifted before")*
13. What does personal training include? Assessment, a written program, every session coached? *(FAQ "What does personal training include?")*
14. Does every member get a program, or only personal-training clients? The site says "Every member trains to a program". *(content.ts → about principles)*
15. Would your coaches like to appear on the site? For each: name, role, 2 lines about them, and a photo. *(site.ts → `trainers`, hidden until added)*

## The gym itself (about 2 minutes)

16. Is it fair to describe the gym as having "professional equipment", "experienced trainers", "structured training", a "supportive community" and a "clean training environment"? Is there anything you'd rather say instead? *(content.ts → `whyUs`)*
17. What should someone bring to their first session? Do you require clean indoor shoes? *(FAQ)*
18. Are hours different on public holidays or festivals? *(FAQ "When is the gym open?")*
19. What year did the gym open? The logo says "ESTD 2023". Is that right, and may we show it on the site? *(site.ts → `established`, empty until confirmed)*
20. Do you have an email address, or Facebook and YouTube pages, to show? *(site.ts → `email`, `social`)*

## For launch (about 2 minutes)

21. Which WhatsApp number should enquiries go to? *(.env.local and Vercel → `NEXT_PUBLIC_WHATSAPP_NUMBER`)*
22. Can you send 15–20 photos of the gym: the floor, equipment, coaches training, members (with their permission)? *(README → "Photos the gym must supply")*
23. Do you have members happy to give a short quote, with their written permission? *(site.ts → `testimonials`, hidden until added)*
24. Who should receive website enquiries: a Google Sheet, an email alert, WhatsApp only? *(README → "Enquiries to a Google Sheet")*
25. Do you have a domain, or should we buy one (e.g. `.in`)? *(README → "Deploying to Vercel")*
26. Can you send the original logo file (vector or a large PNG), and give written permission to use it on the site? *(README → Handover checklist, "Logo")*
27. Do you like the tone ("Built by strength. Defined by discipline.") and the black-and-white look? *(content.ts → hero)*
